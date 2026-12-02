import './style.css';

import { SceneGraph } from './render/scene-graph';
import { Rect, Vector2 } from 'util';
import { Renderer } from './render/renderer';
import { ImageBody } from './render/body';
import { GameImage } from './render/image';
import { Controller } from './input/controller';
import { Timer } from './time/timer';
import { Player } from './player';
import { Debug } from './debug';

const appElement = document.querySelector('#app');
const sceneElement = document.createElement('div');
sceneElement.id = 'scene';
appElement?.appendChild(sceneElement);

const size = new Vector2(64.5, 36);
const renderer = new Renderer(sceneElement, size);
const scene = new SceneGraph();
const player = new Player();
const staticImage = new ImageBody(new GameImage('00000000\n0      0\n0      0\n00000000', []));
staticImage.snap(new Vector2(10, 10));
scene.addImageBody(staticImage);
scene.addImageBody(player.imageBody);

const timer = new Timer(
    30,
    (delta) => {
        player.step(delta);
    },
    (alpha) => {
        Debug.draw();
        const matrix = scene.draw(new Rect(Vector2.zero, size), alpha);
        renderer.draw(matrix);
    },
);

timer.run();

const controller = new Controller();
const acceleration = 10;
controller.onPress('w', () => {
    if (controller.isPressed('s')) player.setAccelerationY(0);
    else player.setAccelerationY(acceleration);
});
controller.onRelease('w', () => {
    if (controller.isPressed('s')) player.setAccelerationY(-acceleration);
    else player.setAccelerationY(0);
});
controller.onPress('s', () => {
    if (controller.isPressed('w')) player.setAccelerationY(0);
    else player.setAccelerationY(-acceleration);
});
controller.onRelease('s', () => {
    if (controller.isPressed('w')) player.setAccelerationY(acceleration);
    else player.setAccelerationY(0);
});

controller.onPress('d', () => {
    if (controller.isPressed('a')) player.setAccelerationX(0);
    else player.setAccelerationX(acceleration);
});
controller.onRelease('d', () => {
    if (controller.isPressed('a')) player.setAccelerationX(-acceleration);
    else player.setAccelerationX(0);
});
controller.onPress('a', () => {
    if (controller.isPressed('d')) player.setAccelerationX(0);
    else player.setAccelerationX(-acceleration);
});
controller.onRelease('a', () => {
    if (controller.isPressed('d')) player.setAccelerationX(acceleration);
    else player.setAccelerationX(0);
});
