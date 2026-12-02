const MAX_VALUES = 5;

export const Debug = {
    print: addValue,
    draw: printValues,
} as const;

const ELEMENT = document.querySelector('#debug') ?? document.createElement('div');
const MAP = new Map<string, string>();

function addValue(name: string, value: unknown): void {
    MAP.set(name, stringify(value));
    while (MAP.size > MAX_VALUES) {
        const key = MAP.keys().next().value ?? '';
        MAP.delete(key);
    }
}

function printValues(): void {
    ELEMENT.innerHTML = '';
    let i = 0;
    for (const [name, value] of MAP) {
        ELEMENT.append(`${name}: ${value}`);
        if (++i < MAP.size) ELEMENT.append(document.createElement('br'));
    }
}

function stringify(value: unknown): string {
    switch (typeof value) {
        case 'object':
            if (value === null) return 'null';
            return value.constructor.name;
        case 'undefined':
            return 'undefined';
        case 'function':
            return value.name;
        case 'string':
        case 'number':
        case 'boolean':
        case 'bigint':
        case 'symbol':
            return value.toString();
    }
}
