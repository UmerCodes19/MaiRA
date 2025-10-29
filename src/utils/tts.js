export function speakWithLipSync(text, onWord, onStart, onEnd) {
  if (!window.puter || !puter.ai?.txt2speech) {
    console.warn("Puter.js not loaded");
    onEnd?.();
    return;
  }

  const options = {
    voice: "Ivy",
    engine: "neural",
    language: "en-US",
    rate: 1.5, // 1.0 = normal, higher = faster
  };

  let words = text.split(/\s+/);
  let currentWordIndex = 0;

  puter.ai.txt2speech(text, options)
    .then(async (audio) => {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.createMediaElementSource(audio);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      // Connect for volume analysis
      source.connect(analyser);
      analyser.connect(audioContext.destination);

      onStart?.();

      // ✅ SAFELY handle autoplay restrictions
      try {
        await audio.play();
      } catch (err) {
        console.warn("Autoplay blocked. Waiting for user interaction...");
        document.addEventListener(
          "click",
          () => {
            audio.play().catch(e => console.error("Play failed again:", e));
          },
          { once: true }
        );
        return; // stop execution until user clicks
      }

      const tick = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = dataArray.reduce((a, b) => a + b, 0);
        let volume = sum / bufferLength;

        // Lipsync (volume-driven)
        if (window.mairaModel) {
          const mouthValue = Math.min(volume / 100, 0.6);
          window.mairaModel.internalModel.coreModel.setParameterValueById(
            "ParamMouthOpenY",
            mouthValue
          );
        }

        // Word reveal (time-based)
        let progress = audio.currentTime / audio.duration;
        let targetIndex = Math.floor(progress * words.length);
        if (targetIndex !== currentWordIndex && targetIndex < words.length) {
          currentWordIndex = targetIndex;
          onWord?.(words[currentWordIndex]);
        }

        if (!audio.paused && !audio.ended) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);

      audio.onended = () => {
        if (window.mairaModel) {
          window.mairaModel.internalModel.coreModel.setParameterValueById(
            "ParamMouthOpenY",
            0
          );
        }
        onEnd?.();
      };
    })
    .catch((err) => {
      console.error("TTS error:", err);
      onEnd?.();
    });
}
