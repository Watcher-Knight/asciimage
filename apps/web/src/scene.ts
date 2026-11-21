import { Grid, type ReadonlyGrid, Rect, Vector2 } from 'util';
import type { GameObject } from './object/type';
import type { ImagePointInfo } from './render/type';

export class Scene {
    readonly objects = new Set<GameObject>();
    addObject(obj: GameObject): void {
        this.objects.add(obj);
    }
    removeObject(obj: GameObject): void {
        obj.destroy?.();
        this.objects.delete(obj);
    }

    step(delta: number): void {
        for (const obj of this.objects) obj.step?.(delta);
    }

    draw(area: Rect): ReadonlyGrid<ImagePointInfo> {
        area = new Rect(
            area.start.round(),
            new Vector2(Math.floor(area.size.x * 2) / 2, Math.floor(area.size.y)),
        );
        const matrix = new Grid<ImagePointInfo>();
        for (const obj of this.objects) {
            if (!inView(obj, area)) continue;
            for (const { value: info, point: index } of obj.image.matrix.vLoop()) {
                if (!info || info.char === ' ') continue;
                const v2 = new Vector2(index.x / 2, index.y);
                const roundedPosition = roundPointForView(obj.position);
                const scenePoint = v2.add(roundedPosition);
                if (!area.contains(scenePoint)) continue;
                const matrixPoint = {
                    x: (scenePoint.x - area.left) * 2,
                    y: scenePoint.y - area.bottom,
                };
                matrix.set(matrixPoint, info);
            }
        }
        return matrix;
    }
}

function inView(obj: GameObject, area: Rect): boolean {
    const viewRect = new Rect(obj.position.round(), obj.image.size());
    return area.overlaps(viewRect);
}

function roundPointForView(position: Vector2): Vector2 {
    const x = Math.round(position.x * 2) / 2;
    const y = Math.round(position.y);
    return new Vector2(x, y);
}
