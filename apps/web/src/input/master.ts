import { getInputButtonByKeyCode, type InputButton } from './button';
import type { InputEvent, InputEventListener } from './event';

let CURRENT_ID = 1;
const EVENT_LISTENERS = new Map<number, InputEventListener>();
const PRESSED_BUTTONS = new Set<InputButton>();

export function listenForInputs(listener: InputEventListener): number {
    EVENT_LISTENERS.set(CURRENT_ID, listener);
    return CURRENT_ID++;
}
export function removeListener(id: number): void {
    EVENT_LISTENERS.delete(id);
}

export function isInputButtonPressed(button: InputButton): boolean {
    return PRESSED_BUTTONS.has(button);
}

window.addEventListener('keydown', (e) => {
    const button = getInputButtonByKeyCode(e.code);
    if (!button) return;

    if (PRESSED_BUTTONS.has(button)) return;
    else PRESSED_BUTTONS.add(button);

    const event = {
        type: 'press',
        button: button,
    } satisfies InputEvent;
    for (const listener of EVENT_LISTENERS.values()) listener(event);
});

window.addEventListener('keyup', (e) => {
    const button = getInputButtonByKeyCode(e.code);
    if (!button) return;

    PRESSED_BUTTONS.delete(button);

    const event = {
        type: 'release',
        button: button,
    } satisfies InputEvent;
    for (const listener of EVENT_LISTENERS.values()) listener(event);
});
