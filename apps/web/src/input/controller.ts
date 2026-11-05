import type { InputButton } from './button';
import type { InputEvent } from './event';
import { isInputButtonPressed, listenForInputs, removeListener } from './master';

export class Controller {
    private buttonPressMap = new Map<InputButton, (() => void)[]>();
    private buttonReleaseMap = new Map<InputButton, (() => void)[]>();
    private listenerId = listenForInputs(this.listener.bind(this));

    private listener(e: InputEvent): void {
        switch (e.type) {
            case 'press': {
                const listeners = this.buttonPressMap.get(e.button);
                if (!listeners) return;
                for (const listener of listeners) listener();
                return;
            }
            case 'release': {
                const listeners = this.buttonReleaseMap.get(e.button);
                if (!listeners) return;
                for (const listener of listeners) listener();
                return;
            }
            default:
                throw new Error(`Invalid button event type: ${String(e.type satisfies never)}`);
        }
    }

    onPress(button: InputButton, listener: () => void): void {
        let listeners = this.buttonPressMap.get(button);
        if (!listeners) this.buttonPressMap.set(button, (listeners = []));
        listeners.push(listener);
    }

    onRelease(button: InputButton, listener: () => void): void {
        let listeners = this.buttonReleaseMap.get(button);
        if (!listeners) this.buttonReleaseMap.set(button, (listeners = []));
        listeners.push(listener);
    }

    isPressed(button: InputButton): boolean {
        return isInputButtonPressed(button);
    }

    close(): void {
        this.buttonPressMap.clear();
        removeListener(this.listenerId);
    }
}
