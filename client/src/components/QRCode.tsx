import React from 'react';

// Placeholder visual only: a deterministic pattern derived from the token.
// It is NOT a scannable QR code. Swap for a real encoder (e.g. `qrcode`) once
// the backend issues signed tokens.
const QRPlaceholder: React.FC<{ value: string; size?: number }> = ({ value, size = 160 }) => {
    const N = 21;
    let seed = 0;
    for (const c of value) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
    const next = () => (seed = (seed * 1664525 + 1013904223) >>> 0);
    const finder = (x: number, y: number) =>
        [[0, 0], [N - 7, 0], [0, N - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
    const finderOn = (x: number, y: number) => {
        const [fx, fy] = [[0, 0], [N - 7, 0], [0, N - 7]].find(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7)!;
        const dx = x - fx, dy = y - fy;
        return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
    };
    const cells: React.ReactNode[] = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const on = finder(x, y) ? finderOn(x, y) : next() % 2 === 0;
        if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
    return (
        <svg width={size} height={size} viewBox={`-1 -1 ${N + 2} ${N + 2}`} role="img" aria-label="Ticket QR code placeholder" className="bg-white rounded-md p-1">
            <g fill="#0a0a0a">{cells}</g>
        </svg>
    );
};

export default QRPlaceholder;
