import type { InputButton } from './button';

export type InputEventListener = (event: InputEvent) => void;
export type InputEvent = ButtonEvent;

export interface ButtonEvent {
    type: 'press' | 'release';
    button: InputButton;
}
