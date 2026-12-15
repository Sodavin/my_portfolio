import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient
                    id="sodavin-logo-bg"
                    x1="0"
                    y1="0"
                    x2="64"
                    y2="64"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop offset="0%" stopColor="#0D1520" />
                    <stop offset="100%" stopColor="#070B11" />
                </linearGradient>
                <linearGradient
                    id="sodavin-logo-accent"
                    x1="12"
                    y1="12"
                    x2="52"
                    y2="52"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="52%" stopColor="#0EA5E9" />
                    <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
            </defs>
            <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="0"
                fill="url(#sodavin-logo-bg)"
                stroke="#0EA5E9"
                strokeOpacity="0.45"
                strokeWidth="2"
            />
            <path
                d="M21 22L13 32L21 42"
                stroke="url(#sodavin-logo-accent)"
                strokeWidth="4.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
            />
            <path
                d="M43 22L51 32L43 42"
                stroke="url(#sodavin-logo-accent)"
                strokeWidth="4.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
            />
            <path
                d="M37 20.5H25.5V30.1H38.5V39.7H27"
                stroke="#F8FAFC"
                strokeWidth="4.4"
                strokeLinecap="square"
                strokeLinejoin="miter"
            />
            <rect x="45" y="14" width="6" height="6" fill="#10B981" />
        </svg>
    );
}
