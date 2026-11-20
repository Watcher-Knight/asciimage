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

const size = new Vector2(16, 16);
const renderer = new Renderer(sceneElement, size);
const scene = new Scene();
const obj = {
    position: new Vector2(0, 0),
    image: new GameImage('123\n456\n789', []),
} satisfies GameObject;
scene.addObject(obj);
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
