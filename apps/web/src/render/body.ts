import { Vector2 } from 'util';
import { GameImage } from './image';

export class ImageBody {
    visible = true;
    position: Vector2 = Vector2.zero;
    lastPosition = Vector2.zero;

    constructor(readonly image = GameImage.default) {}

    move(position: Vector2): void {
        this.lastPosition = this.position;
        this.position = position;
    }

    snap(position: Vector2): void {
        this.lastPosition = this.position = position;
    }

    hide(): void {
        this.visible = false;
    }

    show(): void {
        this.visible = true;
    }

    visualPosition(alpha: number): Vector2 {
        const difference = this.position.subtract(this.lastPosition);
        const interpolation = difference.scale(alpha);
        return this.lastPosition.add(interpolation);
    }
}
