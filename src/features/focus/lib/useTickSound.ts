import { useCallback, useEffect, useRef, useState } from "react";

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function createTickBuffer(context: AudioContext) {
  const length = Math.floor(context.sampleRate);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);

  for (let index = 0; index < length; index += 1) {
    const time = index / context.sampleRate;
    const envelope = Math.exp(-time * 120);

    data[index] = Math.sin(2 * Math.PI * 880 * time) * envelope * 0.045;
  }

  return buffer;
}

export function useTickSound() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const ensureContext = useCallback(async () => {
    if (!contextRef.current) {
      const audioWindow = window as AudioWindow;
      const AudioContextConstructor =
        window.AudioContext ?? audioWindow.webkitAudioContext;

      if (!AudioContextConstructor) {
        return null;
      }

      contextRef.current = new AudioContextConstructor();
      bufferRef.current = createTickBuffer(contextRef.current);
    }

    if (contextRef.current.state === "suspended") {
      await contextRef.current.resume();
    }

    return contextRef.current;
  }, []);

  const toggle = useCallback(async () => {
    if (enabled) {
      setEnabled(false);
      return;
    }

    const context = await ensureContext();

    if (context) {
      setEnabled(true);
    }
  }, [enabled, ensureContext]);

  const setActive = useCallback(
    (active: boolean, delaySeconds = 0, durationSeconds = 0) => {
      const existingSource = sourceRef.current;

      if (!active) {
        if (existingSource) {
          try {
            existingSource.stop();
          } catch {
            // Already stopped by its scheduled end time.
          }
          existingSource.disconnect();
          sourceRef.current = null;
        }
        return;
      }

      const context = contextRef.current;
      const buffer = bufferRef.current;

      if (!context || !buffer || existingSource) {
        return;
      }

      const source = context.createBufferSource();
      const startAt = context.currentTime + Math.max(0, delaySeconds);

      source.buffer = buffer;
      source.loop = true;
      source.connect(context.destination);
      source.onended = () => {
        if (sourceRef.current === source) {
          sourceRef.current = null;
        }
      };
      source.start(startAt);

      if (durationSeconds > 0) {
        source.stop(startAt + durationSeconds);
      }

      sourceRef.current = source;
    },
    [],
  );

  useEffect(
    () => () => {
      const source = sourceRef.current;

      if (source) {
        try {
          source.stop();
        } catch {
          // Already stopped.
        }
      }

      void contextRef.current?.close();
    },
    [],
  );

  return { enabled, toggle, setActive };
}
