import { useRef, useEffect } from 'react';

export default function VantaFogBackground() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<any>(null);

  useEffect(() => {
    // Dynamically import THREE and Vanta inside useEffect so they
    // never execute during SSR (localStorage is not available server-side).
    let cancelled = false;
    // Respect "reduce motion": skip the WebGL animation and leave the static gradient
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    void (async () => {
      const THREE = await import('three');
      const { default: FOG } = await import('vanta/dist/vanta.fog.min');

      if (cancelled || effectRef.current || !vantaRef.current) return;

      effectRef.current = FOG({
        el: vantaRef.current,
        THREE,
        // palette: rose highlight, violet midtone, deep violet low, ink base
        highlightColor: 0xf2a7c8,
        midtoneColor: 0xb7a4f2,
        lowlightColor: 0x55348f,
        baseColor: 0x10131b,
        blurFactor: 0.5,
        speed: 5,
        zoom: 1.5,
        scale: 1.2,
        scaleMobile: 0.8,
        minHeight: 200.0,
        minWidth: 200.0,
      });
    })();

    return () => {
      cancelled = true;
      effectRef.current?.destroy();
      effectRef.current = null;
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      className="absolute inset-0 w-screen h-screen pointer-events-none z-0"
    />
  );
}