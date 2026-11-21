import { Vector2, type ReadonlyGrid } from 'util';
import type { ImagePointInfo } from './type';

const SPACE = '\u00A0';
const CLASS_BOLD = 'b';
const CLASS_ITALIC = 'i';
// const CLASS_UNDERLINE = 'u';

export class Renderer {
    private elements: HTMLSpanElement[][] = [];
    readonly size: Vector2;
    constructor(element: HTMLElement, size: Vector2) {
        this.size = new Vector2(Math.floor(size.x * 2) / 2, Math.floor(size.y));

        element.append(this.getEdge(), document.createElement('br'));
        for (let y = 0; y < this.size.y; y++) {
            this.elements.push([]);
            element.append('|');
            for (let x = 0; x < this.size.x * 2; x++) {
                const span = document.createElement('span');
                span.textContent = SPACE;
                this.elements[y].push(span);
                element.append(span);
            }
            element.append('|', document.createElement('br'));
        }
        element.append(this.getEdge());
    }

    draw(matrix: ReadonlyGrid<ImagePointInfo>): void {
        for (let y = 0; y < this.size.y; y++)
            for (let x = 0; x < this.size.x * 2; x++) {
                const info = matrix.get({ x, y });
                const mirroredY = this.size.y - y - 1;
                if (!info) this.resetPoint(x, mirroredY);
                else this.drawPoint(x, mirroredY, info);
            }
    }

    private drawPoint(x: number, y: number, info: ImagePointInfo): void {
        const element = this.elements[y][x];
        element.textContent = info.char;
        if (info.style.bold) element.classList.add(CLASS_BOLD);
        if (info.style.italic) element.classList.add(CLASS_ITALIC);
    }

    private resetPoint(x: number, y: number): void {
        const element = this.elements[y][x];
        element.textContent = SPACE;
        element.classList.remove(...element.classList);
    }

    private getEdge(): string {
        let result = 'O';
        for (let i = 0; i < this.size.x * 2; i++) result += '-';
        result += 'O';
        return result;
    }
}
