import type { Rect, Color } from 'util';

export interface ImageStyle {
    color?: Color;
    bold?: boolean;
    italic?: boolean;
}

export interface ImageAttribute {
    readonly style: ImageStyle;
    readonly places: readonly Rect[];
}

export interface ImagePointInfo {
    readonly style: ImageStyle;
    readonly char: string;
}
