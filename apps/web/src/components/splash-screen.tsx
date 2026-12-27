import { useCallback, useEffect, useRef } from 'react';

const FALLBACK_DURATION_MS = 7000;

interface SplashScreenProps {
  onFinished: () => void;
}

export function SplashScreen({ onFinished }: SplashScreenProps) {
  const finishedRef = useRef(false);
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinishedRef.current();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    const timeoutId = window.setTimeout(finish, FALLBACK_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [finish]);

  return (
    <div
      role="status"
      aria-label="Cargando Dili"
      className="fixed inset-0 z-50 flex h-dvh w-full items-center justify-center overflow-hidden bg-dili-dark"
    >
      <video
        src="/uploading.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
        aria-hidden="true"
        className="h-full w-full object-cover md:object-contain"
      />
    </div>
  );
}
