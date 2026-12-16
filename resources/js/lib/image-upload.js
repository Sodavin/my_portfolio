const RASTER_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_DIMENSION = 1440;
const SKIP_BELOW_BYTES = 300 * 1024;

/**
 * Resize and compress oversized raster images client-side before upload
 * so serverless payloads stay compact and fast without hurting quality.
 */
export async function optimizeImageForUpload(file) {
    if (
        !file ||
        typeof window === 'undefined' ||
        !RASTER_TYPES.has(file.type)
    ) {
        return file;
    }

    if (file.size <= SKIP_BELOW_BYTES) {
        return file;
    }

    try {
        const bitmapUrl = URL.createObjectURL(file);
        const img = await new Promise((resolve, reject) => {
            const el = new Image();
            el.onload = () => resolve(el);
            el.onerror = reject;
            el.src = bitmapUrl;
        });
        URL.revokeObjectURL(bitmapUrl);

        const { naturalWidth: w, naturalHeight: h } = img;
        if (!w || !h) {
            return file;
        }

        const scale = Math.min(1, MAX_DIMENSION / Math.max(w, h));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            return file;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const targetMime =
            file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
        const ext = targetMime === 'image/webp' ? '.webp' : '.jpg';

        const blob = await new Promise((resolve) =>
            canvas.toBlob(resolve, targetMime, 0.84),
        );

        if (!blob || blob.size >= file.size) {
            return file;
        }

        const baseName = file.name.replace(/\.[^.]+$/, '');
        return new File([blob], `${baseName}${ext}`, {
            type: targetMime,
            lastModified: Date.now(),
        });
    } catch {
        return file;
    }
}
