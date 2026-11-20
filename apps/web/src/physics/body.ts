import { Vector2 } from 'util';

export class PhysicsBody {
    velocity: Vector2 = Vector2.zero;
    force: Vector2 = Vector2.zero;
    size: Vector2 = new Vector2(1, 1);

    step(_delta: number): void {
        // const deltaScaledForce = this.force.scale(delta);
        this.velocity = this.velocity.add(this.force);
    }
}
