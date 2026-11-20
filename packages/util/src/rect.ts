import type { Vector2 } from './vector2.ts';

export class Rect {
    constructor(
        readonly start: Vector2,
        readonly size: Vector2,
    ) {
        if (size.x < 0) throw new Error('Size.x cannot be negative');
        if (size.y < 0) throw new Error('Size.y cannot be negative');
    }

    get end(): Vector2 {
        return this.start.add(this.size);
    }

    get bottom(): number {
        return this.start.y;
    }

    get top(): number {
        return this.start.y + this.size.y;
    }

    get left(): number {
        return this.start.x;
    }

    get right(): number {
        return this.start.x + this.size.x;
    }

    overlaps(other: Rect): boolean {
        return (
            this.top > other.bottom &&
            this.bottom < other.top &&
            this.left < other.right &&
            this.right > other.left
        );
    }

    contains(point: Vector2): boolean {
        return (
            this.top >= point.y &&
            this.bottom <= point.y &&
            this.right >= point.x &&
            this.left <= point.x
        );
    }
}
