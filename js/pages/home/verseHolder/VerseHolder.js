


export class VerseHolder {
    constructor(config) {
        this.config = config;
        this.active = false;
    };

    reset(ctx) {
        this.x = this.config.x();
        this.speed = this.config.speed();
        this.font = this.config.font();
        const { width, height } = this.config.metrics(this, ctx);
        this.width = width;
        this.height = height;
    };

    update(deltaTime, max) {
        this.x += deltaTime * this.speed;
        if (this.x - this.width > max) {
            this.deactivate();
        }
        return this.active;
    };

    draw(ctx) {
        ctx.font = this.font;
        ctx.fillText(this.verse, this.x, this.y);
    };

    activate() {
        this.active = true;
    };
    
    deactivate() {
        this.active = false;
    };
};