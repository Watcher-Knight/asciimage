import { Scene } from './scene';
import { Rect, Vector2 } from 'util';
import './style.css';
import { Renderer } from './render/renderer';
import type { GameObject } from './object/type';
import { GameImage } from './render/image';
import { Controller } from './input/controller';

const appElement = document.querySelector('#app');
const sceneElement = document.createElement('div');
sceneElement.id = 'scene';
appElement?.appendChild(sceneElement);

const size = new Vector2(16.5, 16);
const renderer = new Renderer(sceneElement, size);
const scene = new Scene();
const obj = {
    position: new Vector2(0.5, 0),
    image: new GameImage('1234\n5678', []),
} satisfies GameObject;
const obj2 = {
    position: new Vector2(10, 10),
    image: new GameImage('0000\n0  0\n0000', []),
} satisfies GameObject;
scene.addObject(obj);
scene.addObject(obj2);
const matrix = scene.draw(new Rect(Vector2.zero, size));
renderer.draw(matrix);

const controller = new Controller();
controller.onPress('w', () => {
    obj.position = obj.position.add(Vector2.up);
    const matrix = scene.draw(new Rect(Vector2.zero, size));
    renderer.draw(matrix);
});
controller.onPress('a', () => {
    obj.position = obj.position.add(Vector2.left);
    const matrix = scene.draw(new Rect(Vector2.zero, size));
    renderer.draw(matrix);
});
controller.onPress('s', () => {
    obj.position = obj.position.add(Vector2.down);
    const matrix = scene.draw(new Rect(Vector2.zero, size));
    renderer.draw(matrix);
});
controller.onPress('d', () => {
    obj.position = obj.position.add(Vector2.right);
    const matrix = scene.draw(new Rect(Vector2.zero, size));
    renderer.draw(matrix);
});
