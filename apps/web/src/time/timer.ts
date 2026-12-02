const MAX_STEPS_PER_FRAME = 8;
const MAX_FRAME_TIME = 0.25;

export class Timer {
    #active: boolean = false;
    public get active(): boolean {
        return this.#active;
    }
    private set active(value: boolean) {
        this.#active = value;
    }

    private readonly delta: number;
    private readonly step: (delta: number, time: number) => void;
    private readonly draw: (alpha: number) => void;

    private lastFrameTime = 0;
    private accumulator = 0;

    constructor(
        stepsPerSecond: number,
        step: (delta: number, time: number) => void,
        draw: (alpha: number) => void,
    ) {
        this.delta = 1 / stepsPerSecond;
        this.step = step;
        this.draw = draw;
    }

    run(): void {
        this.active = true;
        requestAnimationFrame(this.start.bind(this));
    }

    private start(mNow: number): void {
        this.lastFrameTime = mNow / 1000;
        this.draw(1);
        requestAnimationFrame(this.update.bind(this));
    }

    private update(mNow: number): void {
        if (!this.active) return;

        const now = mNow / 1000;
        this.updateTime(now);
        this.updateSteps(now);
        this.draw(this.accumulator / this.delta);
    }

    private updateTime(now: number): void {
        requestAnimationFrame(this.update.bind(this));
        const frameTime = Math.min(now - this.lastFrameTime, MAX_FRAME_TIME);
        this.accumulator += frameTime;
        this.lastFrameTime = now;
    }

    private updateSteps(now: number): void {
        let steps = 0;
        while (this.accumulator > this.delta) {
            this.step(this.delta, now);
            this.accumulator -= this.delta;
            if (++steps === MAX_STEPS_PER_FRAME) {
                this.accumulator = Math.min(this.accumulator, this.delta);
                return;
            }
        }
    }

    stop(): void {
        this.active = false;
    }
}
