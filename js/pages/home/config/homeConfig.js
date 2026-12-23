
const FONTS = [
    "'Segoe UI', Tahoma, Arial, sans-serif",
    "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif",
    "system-ui, -apple-system, sans-serif",
    "'Dubai', 'Segoe UI', Tahoma, sans-serif",
    "'Traditional Arabic', 'Times New Roman', serif",
    "'Microsoft Uighur', 'Traditional Arabic', serif",
    "'Sakkal Majalla', 'Times New Roman', serif",
    "'Simplified Arabic', 'Times New Roman', serif"
];

export const makeVerseHolderConfig = () => ({
    x: () => 0,
    minY: 50,
    maxY: () => window.innerHeight - 50,
    padding: 12,
    speed: () => Math.random() * 0.05 + 0.03,
    font: () => `${Math.floor(Math.random() * 12) + 16}px ${FONTS[(Math.floor(Math.random() * FONTS.length))]}`,
    metrics: (verseHolder, ctx) => {
        ctx.save();
        ctx.font = verseHolder.font;
        const metrics = ctx.measureText(verseHolder.verse);
        const width = metrics.width;
        const height = metrics.actualBoundingBoxDescent + metrics.actualBoundingBoxAscent;
        ctx.restore();
        return { width, height };
    },
    spawnCooldown: 3_000,
});