import './style.css';

import { SceneGraph } from './render/scene-graph';
import { Rect, Vector2 } from 'util';
import { Renderer } from './render/renderer';
import { ImageBody } from './render/body';
import { GameImage } from './render/image';
import { Controller } from './input/controller';
import { Timer } from './time/timer';

const appElement = document.querySelector('#app');
const sceneElement = document.createElement('div');
sceneElement.id = 'scene';
appElement?.appendChild(sceneElement);

const size = new Vector2(16.5, 16);
const renderer = new Renderer(sceneElement, size);
const scene = new SceneGraph();
const imageBody = new ImageBody(new GameImage('1234\n5678\nabcd\nefgh', []));
imageBody.snap(new Vector2(0.5, 0));
const imageBody2 = new ImageBody(new GameImage('00000000\n0      0\n0      0\n00000000', []));
imageBody2.snap(new Vector2(10, 10));
scene.addImageBody(imageBody);
scene.addImageBody(imageBody2);

let moveDirection = Vector2.zero;
const timer = new Timer(
    30,
    (delta) => imageBody.move(imageBody.position.add(moveDirection.scale(delta))),
    (alpha) => {
        const matrix = scene.draw(new Rect(Vector2.zero, size), alpha);
        renderer.draw(matrix);
    },
);

timer.run();

const controller = new Controller();
controller.onPress('w', () => {
    moveDirection = Vector2.up;
});
controller.onPress('a', () => {
    moveDirection = Vector2.left;
});
controller.onPress('s', () => {
    moveDirection = Vector2.down;
});
controller.onPress('d', () => {
    moveDirection = Vector2.right;
});
