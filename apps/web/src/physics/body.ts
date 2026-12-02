import { Vector2 } from 'util';

export class PhysicsBody {
    position = Vector2.zero;
    velocity = Vector2.zero;
    acceleration = Vector2.zero;

    step(delta: number): void {
        this.position = this.position.add(this.velocity.scale(delta));
        this.velocity = this.velocity.add(this.acceleration.scale(delta));
    }

    stop(): void {
        this.acceleration = Vector2.zero;
        this.velocity = Vector2.zero;
    }
}
