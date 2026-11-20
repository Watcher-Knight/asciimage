export interface GridPoint {
    readonly x: number;
    readonly y: number;
}

export interface ReadonlyGrid<T> {
    readonly width: number;
    readonly height: number;
    get(point: GridPoint): T | undefined;
    hLoop(): IterableIterator<{ value?: T; point: GridPoint }>;
    vLoop(): IterableIterator<{ value?: T; point: GridPoint }>;
    toArray(): T[][];
}

export class Grid<T> implements ReadonlyGrid<T> {
    private map = new Map<bigint, T>();

    private readonly rows: number[] = [];
    get height(): number {
        return this.rows.length;
    }
    private readonly columns: number[] = [];
    get width(): number {
        return this.columns.length;
    }

    private addInfo(point: GridPoint): void {
        while (this.columns.length <= point.x) this.columns.push(0);
        this.columns[point.x] += 1;
        while (this.rows.length <= point.y) this.rows.push(0);
        this.rows[point.y] += 1;
    }

    private removeInfo(point: GridPoint): void {
        this.columns[point.x] -= 1;
        this.rows[point.y] -= 1;
    }

    private pruneInfo(): void {
        for (let y = this.rows.length - 1; y >= 0; y--) {
            if (this.rows[y] > 0) break;
            this.rows.pop();
        }
        for (let x = this.columns.length - 1; x >= 0; x--) {
            if (this.columns[x] > 0) break;
            this.columns.pop();
        }
    }

    constructor(array: T[][] = []) {
        for (let y = 0; y < array.length; y++) {
            if (!Array.isArray(array[y])) continue;
            for (let x = 0; x < array[y].length; x++) {
                const item = array[y][x];
                if (item === undefined) continue;
                const point = { x, y };
                const hash = pair(point);
                this.map.set(hash, item);
                this.addInfo(point);
            }
        }
    }

    get(point: GridPoint): T | undefined {
        if (!Number.isInteger(point.x)) throw new Error('X coordinate must be an integer.');
        if (point.x < 0) throw new Error('X coordinate cannot be negative.');
        if (!Number.isInteger(point.y)) throw new Error('Y coordinate must be an integer.');
        if (point.y < 0) throw new Error('Y coordinate cannot be negative.');

        const hash = pair(point);
        return this.map.get(hash);
    }

    set(point: GridPoint, value: T): Grid<T> {
        if (!Number.isInteger(point.x)) throw new Error('X coordinate must be an integer.');
        if (point.x < 0) throw new Error('X coordinate cannot be negative.');
        if (!Number.isInteger(point.y)) throw new Error('Y coordinate must be an integer.');
        if (point.y < 0) throw new Error('Y coordinate cannot be negative.');

        const hash = pair(point);
        if (value === undefined) {
            if (this.map.delete(hash)) {
                this.removeInfo(point);
                this.pruneInfo();
            }
        } else {
            if (!this.map.has(hash)) this.addInfo(point);
            this.map.set(hash, value);
        }
        return this;
    }

    delete(point: GridPoint): boolean {
        if (!Number.isInteger(point.x)) throw new Error('X coordinate must be an integer.');
        if (point.x < 0) throw new Error('X coordinate cannot be negative.');
        if (!Number.isInteger(point.y)) throw new Error('Y coordinate must be an integer.');
        if (point.y < 0) throw new Error('Y coordinate cannot be negative.');

        const hash = pair(point);
        const deleted = this.map.delete(hash);
        if (deleted) {
            this.removeInfo(point);
            this.pruneInfo();
        }
        return deleted;
    }

    *hLoop(): IterableIterator<{ value?: T; point: GridPoint }> {
        for (let y = 0; y < this.height; y++)
            for (let x = 0; x < this.width; x++) {
                const point = { x, y };
                const hash = pair(point);
                const value = this.map.get(hash);

                if (value !== undefined) yield { value, point };
                else yield { point };
            }
    }

    *vLoop(): IterableIterator<{ value?: T; point: GridPoint }> {
        for (let x = 0; x < this.width; x++)
            for (let y = 0; y < this.height; y++) {
                const point = { x, y };
                const hash = pair(point);
                const value = this.map.get(hash);

                if (value !== undefined) yield { value, point };
                else yield { point };
            }
    }

    toArray(): T[][] {
        const result: T[][] = [];
        for (let y = 0; y < this.height; y++) {
            result.push([]);
            for (let x = 0; x < this.width; x++) {
                const item = this.get({ x, y });
                if (!item) continue;
                result[y][x] = item;
            }
        }
        return result;
    }
}

function pair(point: GridPoint): bigint {
    const { x, y } = point;
    const bigX = BigInt(x);
    const bigY = BigInt(y);
    if (x >= y) return bigX ** 2n + bigX + bigY;
    else return bigY ** 2n + bigX;
}

// function uniquePointList(points: readonly GridPoint[]): readonly GridPoint[] {
//     const result: GridPoint[] = [];
//     const hashes = new Set<bigint>();

//     for (const point of points) {
//         const hash = pair(point);
//         if (hashes.has(hash)) continue;
//         result.push(point);
//         hashes.add(hash);
//     }

//     return result;
// }
