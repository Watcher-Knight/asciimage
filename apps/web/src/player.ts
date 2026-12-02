import { Vector2 } from 'util';
import { PhysicsBody } from './physics/body';
import { ImageBody } from './render/body';
import { GameImage } from './render/image';

const image = new GameImage('@');

export class Player {
    readonly physicsBody = new PhysicsBody();
    readonly imageBody = new ImageBody(image);

    step(delta: number): void {
        this.physicsBody.step(delta);
        this.imageBody.move(this.physicsBody.position);
    }

    setAccelerationX(value: number): void {
        this.physicsBody.acceleration = new Vector2(value, this.physicsBody.acceleration.y);
    }

    setAccelerationY(value: number): void {
        this.physicsBody.acceleration = new Vector2(this.physicsBody.acceleration.x, value);
    }
}
