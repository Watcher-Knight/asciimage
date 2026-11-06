export class Vector2 {
    constructor(
        readonly x: number = 0,
        readonly y: number = 0,
    ) {
        if (isNaN(x)) throw new Error('X cannot be NaN');
        if (isNaN(y)) throw new Error('y cannot be NaN');
    }

    static readonly zero = new Vector2(0, 0);
    static readonly up = new Vector2(0, 1);
    static readonly down = new Vector2(0, -1);
    static readonly right = new Vector2(1, 0);
    static readonly left = new Vector2(-1, 0);

    add(value: Vector2): Vector2 {
        const x = this.x + value.x;
        const y = this.y + value.y;
        return new Vector2(x, y);
    }

    subtract(value: Vector2): Vector2 {
        const x = this.x - value.x;
        const y = this.y - value.y;
        return new Vector2(x, y);
    }

    magnitude(): number {
        const sum = Math.pow(this.x, 2) * Math.pow(this.y, 2);
        return Math.sqrt(sum);
    }
}
