import type { Vector2 } from 'util';
import type { GameImage } from '../render/image';

export interface GameObject {
    image: GameImage;
    position: Vector2;

    start?(): void;
    step?(delta: number): void;
    destroy?(): void;
}
