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
        const matrix = new Grid<ImagePointInfo>();
        for (const obj of this.objects) {
            const viewSize = new Vector2(obj.image.matrix.width, obj.image.matrix.height);
            const viewRect = new Rect(obj.position.round(), viewSize);
            if (!area.overlaps(viewRect)) continue;
            for (const { value: info, point: index } of obj.image.matrix.vLoop()) {
                if (!info || info.char === ' ') continue;
                const v2 = new Vector2(index.x, index.y);
                const scenePoint = v2.add(obj.position.round());
                if (!area.contains(scenePoint)) continue;
                matrix.set(scenePoint, info);
            }
        }
        return matrix;
    }
}
