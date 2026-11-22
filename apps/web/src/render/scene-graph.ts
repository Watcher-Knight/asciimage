import { Grid, type ReadonlyGrid, Rect, Vector2 } from 'util';
import type { ImageBody } from './body';
import type { ImagePointInfo } from './type';

export class SceneGraph {
    private readonly imageBodies = new Set<ImageBody>();
    addImageBody(body: ImageBody): void {
        this.imageBodies.add(body);
    }
    removeImageBody(body: ImageBody): void {
        this.imageBodies.delete(body);
    }

    draw(area: Rect, alpha: number): ReadonlyGrid<ImagePointInfo> {
        area = new Rect(
            area.start.round(),
            new Vector2(Math.floor(area.size.x * 2) / 2, Math.floor(area.size.y)),
        );
        const matrix = new Grid<ImagePointInfo>();
        for (const body of this.imageBodies) {
            if (!inView(body, area, alpha)) continue;
            for (const { value: info, point: index } of body.image.matrix.vLoop()) {
                if (!info || info.char === ' ') continue;
                const v2 = new Vector2(index.x / 2, index.y);
                const roundedPosition = roundPointForView(body.visualPosition(alpha));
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

function inView(body: ImageBody, area: Rect, alpha: number): boolean {
    const viewRect = new Rect(body.visualPosition(alpha).round(), body.image.size());
    return area.overlaps(viewRect);
}

function roundPointForView(position: Vector2): Vector2 {
    const x = Math.round(position.x * 2) / 2;
    const y = Math.round(position.y);
    return new Vector2(x, y);
}
