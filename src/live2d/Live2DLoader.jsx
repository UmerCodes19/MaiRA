// src/live2d/Live2DLoader.js
import * as PIXI from 'pixi.js';
import { Live2DModelWebGL } from './Framework/live2dcubismframework';

export async function loadLive2DModel(canvas, modelJsonPath) {
  const app = new PIXI.Application({
    view: canvas,
    autoStart: true,
    resizeTo: window,
    transparent: true,
  });

  const model = await Live2DModelWebGL.from(modelJsonPath);
  model.x = 0;
  model.y = 0;
  model.scale.set(0.5);

  app.stage.addChild(model);
}
