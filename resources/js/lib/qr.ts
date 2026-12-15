/**
 * Standalone ISO/IEC 18004 QR Code encoder (Byte mode, ECC Level L, Versions 1-6).
 * Generates a scannable boolean matrix without external dependencies.
 */

type VersionSpec = {
    version: number;
    dataCodewords: number;
    eccPerBlock: number;
    blocks: number;
};

const VERSION_SPECS: VersionSpec[] = [
    { version: 1, dataCodewords: 19, eccPerBlock: 7, blocks: 1 },
    { version: 2, dataCodewords: 34, eccPerBlock: 10, blocks: 1 },
    { version: 3, dataCodewords: 55, eccPerBlock: 15, blocks: 1 },
    { version: 4, dataCodewords: 80, eccPerBlock: 20, blocks: 1 },
    { version: 5, dataCodewords: 108, eccPerBlock: 26, blocks: 1 },
    { version: 6, dataCodewords: 136, eccPerBlock: 18, blocks: 2 },
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
    let val = 1;
    for (let i = 0; i < 255; i++) {
        GF_EXP[i] = val;
        GF_LOG[val] = i;
        val <<= 1;
        if (val & 0x100) {
            val ^= 0x11d;
        }
    }
    for (let i = 255; i < 512; i++) {
        GF_EXP[i] = GF_EXP[i - 255];
    }
})();

function gfMul(a: number, b: number): number {
    if (a === 0 || b === 0) {
        return 0;
    }
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function buildGeneratorPoly(degree: number): number[] {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
        const next = Array.from({ length: poly.length + 1 }, () => 0);
        const factor = GF_EXP[i];
        for (let j = 0; j < poly.length; j++) {
            next[j] ^= poly[j];
            next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
    }
    return poly;
}

function computeEcc(data: number[], eccCount: number): number[] {
    const gen = buildGeneratorPoly(eccCount);
    const buffer = [...data, ...Array.from({ length: eccCount }, () => 0)];

    for (let i = 0; i < data.length; i++) {
        const coeff = buffer[i];
        if (coeff !== 0) {
            for (let j = 0; j < gen.length; j++) {
                buffer[i + j] ^= gfMul(gen[j], coeff);
            }
        }
    }

    return buffer.slice(data.length);
}

function encodeDataCodewords(bytes: Uint8Array, spec: VersionSpec): number[] {
    const bits: number[] = [];
    const pushBits = (value: number, length: number) => {
        for (let i = length - 1; i >= 0; i--) {
            bits.push((value >>> i) & 1);
        }
    };

    // Byte mode indicator (0100) + 8-bit character count
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);

    for (const byte of bytes) {
        pushBits(byte, 8);
    }

    const totalBits = spec.dataCodewords * 8;
    const terminatorLength = Math.min(4, totalBits - bits.length);
    for (let i = 0; i < terminatorLength; i++) {
        bits.push(0);
    }

    while (bits.length % 8 !== 0) {
        bits.push(0);
    }

    const codewords: number[] = [];
    for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) {
            byte = (byte << 1) | bits[i + j];
        }
        codewords.push(byte);
    }

    const pads = [0xec, 0x11];
    let padIdx = 0;
    while (codewords.length < spec.dataCodewords) {
        codewords.push(pads[padIdx % 2]);
        padIdx++;
    }

    return codewords;
}

function placeFinder(
    grid: (boolean | null)[][],
    reserved: boolean[][],
    top: number,
    left: number,
) {
    const size = grid.length;
    for (let dy = -1; dy <= 7; dy++) {
        for (let dx = -1; dx <= 7; dx++) {
            const y = top + dy;
            const x = left + dx;
            if (y < 0 || y >= size || x < 0 || x >= size) {
                continue;
            }
            const inOuter = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6;
            const isBorder =
                inOuter && (dy === 0 || dy === 6 || dx === 0 || dx === 6);
            const isInner = dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4;
            grid[y][x] = isBorder || isInner;
            reserved[y][x] = true;
        }
    }
}

function placeAlignment(
    grid: (boolean | null)[][],
    reserved: boolean[][],
    centerY: number,
    centerX: number,
) {
    for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
            const isDark =
                Math.abs(dy) === 2 ||
                Math.abs(dx) === 2 ||
                (dy === 0 && dx === 0);
            grid[centerY + dy][centerX + dx] = isDark;
            reserved[centerY + dy][centerX + dx] = true;
        }
    }
}

function getFormatBits(maskPattern: number): number {
    // ECC Level L format indicator is 01
    const data = (0b01 << 3) | maskPattern;
    let rem = data << 10;
    const poly = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
        if ((rem >>> i) & 1) {
            rem ^= poly << (i - 10);
        }
    }
    return ((data << 10) | rem) ^ 0b101010000010010;
}

function applyMaskAndFormat(
    baseGrid: boolean[][],
    reserved: boolean[][],
    maskPattern: number,
): boolean[][] {
    const size = baseGrid.length;
    const grid = baseGrid.map((row) => [...row]);

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (reserved[y][x]) {
                continue;
            }
            const invert =
                maskPattern === 0
                    ? (y + x) % 2 === 0
                    : maskPattern === 1
                      ? y % 2 === 0
                      : maskPattern === 2
                        ? x % 3 === 0
                        : maskPattern === 3
                          ? (y + x) % 3 === 0
                          : maskPattern === 4
                            ? (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0
                            : maskPattern === 5
                              ? ((y * x) % 2) + ((y * x) % 3) === 0
                              : maskPattern === 6
                                ? (((y * x) % 2) + ((y * x) % 3)) % 2 === 0
                                : (((y + x) % 2) + ((y * x) % 3)) % 2 === 0;
            if (invert) {
                grid[y][x] = !grid[y][x];
            }
        }
    }

    const fmt = getFormatBits(maskPattern);
    for (let i = 0; i < 15; i++) {
        const bit = ((fmt >>> i) & 1) === 1;

        if (i < 6) {
            grid[i][8] = bit;
        } else if (i < 8) {
            grid[i + 1][8] = bit;
        } else {
            grid[size - 15 + i][8] = bit;
        }

        if (i < 8) {
            grid[8][size - 1 - i] = bit;
        } else if (i < 9) {
            grid[8][15 - i] = bit;
        } else {
            grid[8][14 - i] = bit;
        }
    }

    return grid;
}

function scoreMatrix(grid: boolean[][]): number {
    const size = grid.length;
    let penalty = 0;

    for (let y = 0; y < size; y++) {
        let run = 1;
        for (let x = 1; x < size; x++) {
            if (grid[y][x] === grid[y][x - 1]) {
                run++;
            } else {
                if (run >= 5) {
                    penalty += 3 + (run - 5);
                }
                run = 1;
            }
        }
        if (run >= 5) {
            penalty += 3 + (run - 5);
        }
    }

    for (let x = 0; x < size; x++) {
        let run = 1;
        for (let y = 1; y < size; y++) {
            if (grid[y][x] === grid[y - 1][x]) {
                run++;
            } else {
                if (run >= 5) {
                    penalty += 3 + (run - 5);
                }
                run = 1;
            }
        }
        if (run >= 5) {
            penalty += 3 + (run - 5);
        }
    }

    for (let y = 0; y < size - 1; y++) {
        for (let x = 0; x < size - 1; x++) {
            const c = grid[y][x];
            if (
                c === grid[y][x + 1] &&
                c === grid[y + 1][x] &&
                c === grid[y + 1][x + 1]
            ) {
                penalty += 3;
            }
        }
    }

    return penalty;
}

/**
 * Generate a boolean QR code matrix (true = dark module) for the provided string.
 */
export function generateQrMatrix(input: string): boolean[][] {
    const encoder = new TextEncoder();
    let bytes = encoder.encode(input);
    const maxBytes = VERSION_SPECS[VERSION_SPECS.length - 1].dataCodewords - 2;
    if (bytes.length > maxBytes) {
        bytes = bytes.slice(0, maxBytes);
    }

    const spec =
        VERSION_SPECS.find((s) => bytes.length + 2 <= s.dataCodewords) ??
        VERSION_SPECS[VERSION_SPECS.length - 1];

    const data = encodeDataCodewords(bytes, spec);
    const blockSize = spec.dataCodewords / spec.blocks;
    const dataBlocks: number[][] = [];
    const eccBlocks: number[][] = [];

    for (let b = 0; b < spec.blocks; b++) {
        const chunk = data.slice(b * blockSize, (b + 1) * blockSize);
        dataBlocks.push(chunk);
        eccBlocks.push(computeEcc(chunk, spec.eccPerBlock));
    }

    const interleaved: number[] = [];
    for (let i = 0; i < blockSize; i++) {
        for (let b = 0; b < spec.blocks; b++) {
            interleaved.push(dataBlocks[b][i]);
        }
    }
    for (let i = 0; i < spec.eccPerBlock; i++) {
        for (let b = 0; b < spec.blocks; b++) {
            interleaved.push(eccBlocks[b][i]);
        }
    }

    const bitStream: boolean[] = [];
    for (const cw of interleaved) {
        for (let bit = 7; bit >= 0; bit--) {
            bitStream.push(((cw >>> bit) & 1) === 1);
        }
    }

    const size = 17 + 4 * spec.version;
    const grid: (boolean | null)[][] = Array.from({ length: size }, () =>
        Array<boolean | null>(size).fill(null),
    );
    const reserved: boolean[][] = Array.from({ length: size }, () =>
        Array<boolean>(size).fill(false),
    );

    placeFinder(grid, reserved, 0, 0);
    placeFinder(grid, reserved, 0, size - 7);
    placeFinder(grid, reserved, size - 7, 0);

    if (spec.version >= 2) {
        placeAlignment(grid, reserved, size - 7, size - 7);
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
        const dark = i % 2 === 0;
        grid[6][i] = dark;
        reserved[6][i] = true;
        grid[i][6] = dark;
        reserved[i][6] = true;
    }

    // Dark module & reserve format strips
    grid[4 * spec.version + 9][8] = true;
    reserved[4 * spec.version + 9][8] = true;

    for (let i = 0; i < 9; i++) {
        reserved[8][i] = true;
        reserved[i][8] = true;
    }
    for (let i = size - 8; i < size; i++) {
        reserved[8][i] = true;
        reserved[i][8] = true;
    }

    // Zig-zag bit placement
    let bitIndex = 0;
    let upward = true;
    for (let right = size - 1; right > 0; right -= 2) {
        if (right === 6) {
            right--;
        }
        for (let step = 0; step < size; step++) {
            const y = upward ? size - 1 - step : step;
            for (const dx of [0, -1]) {
                const x = right + dx;
                if (!reserved[y][x]) {
                    grid[y][x] =
                        bitIndex < bitStream.length
                            ? bitStream[bitIndex++]
                            : false;
                }
            }
        }
        upward = !upward;
    }

    const resolvedBase = grid.map((row) => row.map((cell) => Boolean(cell)));

    let bestGrid = applyMaskAndFormat(resolvedBase, reserved, 0);
    let bestScore = scoreMatrix(bestGrid);

    for (let mask = 1; mask < 8; mask++) {
        const candidate = applyMaskAndFormat(resolvedBase, reserved, mask);
        const candidateScore = scoreMatrix(candidate);
        if (candidateScore < bestScore) {
            bestScore = candidateScore;
            bestGrid = candidate;
        }
    }

    return bestGrid;
}
