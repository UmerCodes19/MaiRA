// utils/live2dLipSync.js
export function triggerLipSync(model) {
  if (!model) return;
  let frame = 0;

  const interval = setInterval(() => {
    // oscillate mouth open/close
    const value = (Math.sin(frame / 2) + 1) / 2 * 0.6; 
    model.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", value);
    frame++;
  }, 50);

  // stop after a short time
  setTimeout(() => {
    clearInterval(interval);
    model.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", 0);
  }, 250);
}
