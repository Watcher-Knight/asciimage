export class Timer {
    #active: boolean = false;
    public get active(): boolean {
        return this.#active;
    }
    private set active(value: boolean) {
        this.#active = value;
    }

    constructor(
        readonly stepRate: number,
        readonly step: (delta: number) => void,
        readonly draw: () => void,
    ) {}

    run(): void {
        this.active = true;

        while (this.active) {}
    }

    stop(): void {
        this.active = false;
    }
}
