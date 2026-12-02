import { Grid, type ReadonlyGrid, Vector2 } from 'util';
import type { ImageAttribute, ImagePointInfo, ImageStyle } from './type';

export class GameImage {
    readonly matrix: ReadonlyGrid<ImagePointInfo>;

    size(): Vector2 {
        return new Vector2(this.matrix.width / 2, this.matrix.height);
    }

    constructor(text: string, attributes: ImageAttribute[] = []) {
        let y = 0;
        let x = 0;

        const matrix = new Grid<ImagePointInfo>();

        const lines = text.split('\n').reverse();
        for (const line of lines) {
            for (const char of line) {
                const writeableChar = toWriteableChar(char);
                if (!writeableChar) continue;
                const style = getStyle(new Vector2(x, y), attributes);
                const info = { char: writeableChar, style: style ?? {} };
                matrix.set({ x, y }, info);
                x++;
            }
            y++;
            x = 0;
        }

        this.matrix = matrix;
    }

    static readonly default = new GameImage('?', []);
}

function getStyle(point: Vector2, attributes: ImageAttribute[]): ImageStyle | null {
    for (let a = attributes.length - 1; a >= 0; a--) {
        const attr = attributes[a];
        for (let p = attr.places.length - 1; p >= 0; p--)
            if (attr.places[p].contains(point)) return attr.style;
    }
    return null;
}

function toWriteableChar(char: string): string {
    const code = char.charCodeAt(0);
    if (code < 0x20) return '';
    if (code < 0x7d) return String.fromCharCode(code);
    switch (code) {
        case 0x200b:
        case 0x200c:
        case 0x200d:
        case 0x2060:
        case 0xfeff:
            return '';
        default:
            return '?';
    }
}
