import { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';
import { Live2DModel } from 'pixi-live2d-display/cubism4';

export default function MairaLive2D() {
  const modelRef = useRef(null);

  useEffect(() => {
    window.PIXI = PIXI;

    const app = new PIXI.Application({
      view: document.getElementById('maira-canvas'),
      autoStart: true,
      backgroundAlpha: 0,
      resizeTo: window,
    });

    (async () => {
      const model = await Live2DModel.from('/models/HoshinoAi/Hoshino_Ai.model3.json');
       model.scale.set(0.1);
      model.anchor.set(0.5, 0.5); // anchor bottom center
      model.x = window.innerWidth / 2; // horizontally centered
      model.y = window.innerHeight ; // bottom of screen

      modelRef.current = model;
window.mairaModel = model; // so ChatContainer can control lipsync

      // Simple idle interaction
      model.on('hit', (areas) => {
        if (areas.includes('body')) {
          model.motion('tap_body');
        }
      });

      app.stage.addChild(model);
    })();
  }, []);

  return (
    <canvas
      id="maira-canvas"
      style={{
         position: 'fixed',
        bottom: '-20%',
        left: '50%',
        transform: 'translateX(-50%)',

      
        pointerEvents: 'none',
      
        zIndex: '1001', /* above model */

        
      }}
    />
  );
}