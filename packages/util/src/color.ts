export class Color {
    private readonly array: Uint8Array;
    get r(): number {
        return this.array[0];
    }
    get g(): number {
        return this.array[1];
    }
    get b(): number {
        return this.array[2];
    }

    constructor(r: number, g: number, b: number) {
        this.array = new Uint8Array([r, g, b]);
    }

    toHex(): string {
        return `#${this.r.toString(16).padStart(2, '0')}${this.g.toString(16).padStart(2, '0')}${this.b.toString(16).padStart(2, '0')}`;
    }

    static fromHex(hex: string): Color {
        return new Color(
            parseInt(hex.substring(1, 3), 16),
            parseInt(hex.substring(3, 5), 16),
            parseInt(hex.substring(5, 7), 16),
        );
    }

    static readonly white = new Color(255, 255, 255);
    static readonly black = new Color(0, 0, 0);
    static readonly red = new Color(204, 0, 0);
    static readonly orange = new Color(255, 128, 0);
    static readonly yellow = new Color(255, 255, 0);
    static readonly green = new Color(0, 153, 0);
    static readonly blue = new Color(0, 0, 255);
    static readonly cyan = new Color(50, 150, 255);
    static readonly purple = new Color(128, 0, 255);
    static readonly pink = new Color(255, 0, 255);
    static readonly gray = new Color(128, 128, 128);
    static readonly brown = new Color(128, 64, 0);
}
