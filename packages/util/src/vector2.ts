export interface Vector2ToStringOptions {
    parenthesized?: boolean;
    spaced?: boolean;
    fixedPrecision?: boolean;
    decimalPrecision?: number;
}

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

    scale(scalar: number): Vector2 {
        if (isNaN(scalar)) throw new Error('Scalar cannot be NaN');
        return new Vector2(this.x * scalar, this.y * scalar);
    }

    round(): Vector2 {
        const x = Math.round(this.x);
        const y = Math.round(this.y);
        return new Vector2(x, y);
    }

    magnitude(): number {
        const sum = Math.pow(this.x, 2) * Math.pow(this.y, 2);
        return Math.sqrt(sum);
    }

    toString(options: Vector2ToStringOptions = {}): string {
        const parenthesized = options.parenthesized ?? true;
        const spaced = options.spaced ?? true;
        const fixedPrecision = options.fixedPrecision ?? true;
        const decimalPrecision = (options.decimalPrecision ?? fixedPrecision) ? 2 : 18;
        let result = '';
        if (parenthesized) result += '(';
        result += fixedPrecision
            ? this.x.toFixed(decimalPrecision)
            : parseFloat(this.x.toFixed(decimalPrecision));
        result += ',';
        if (spaced) result += ' ';
        result += fixedPrecision
            ? this.y.toFixed(decimalPrecision)
            : parseFloat(this.y.toFixed(decimalPrecision));
        if (parenthesized) result += ')';
        return result;
    }
}
