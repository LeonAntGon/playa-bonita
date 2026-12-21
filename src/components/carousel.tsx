"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/data/photos";
import { ArrowLeft, ArrowRight, Close, Expand } from "./icons";

/**
 * Carrusel de un alojamiento: desliza con el dedo (scroll-snap), flechas, teclado,
 * miniaturas sincronizadas y visor a pantalla completa con gestos.
 */
export function Carousel({ photos, label }: { photos: Photo[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const thumbs = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [big, setBig] = useState<number | null>(null);
  const count = photos.length;

  const goTo = useCallback((i: number, smooth = true) => {
    const el = track.current;
    if (!el) return;
    const next = (i + count) % count;
    el.scrollTo({ left: next * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  }, [count]);

  // El índice sale del scroll real: así el dedo, las flechas y las miniaturas siempre coinciden.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setIndex(Math.round(el.scrollLeft / el.clientWidth)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const t = thumbs.current?.children[index] as HTMLElement | undefined;
    const box = thumbs.current;
    if (!t || !box) return;
    box.scrollTo({ left: t.offsetLeft - (box.clientWidth - t.clientWidth) / 2, behavior: "smooth" });
  }, [index]);

  const openBig = (i: number) => { setBig(i); dialog.current?.showModal(); };
  const moveBig = (step: number) => setBig((b) => ((b ?? 0) + step + count) % count);
  const closeBig = () => dialog.current?.close();

  const touch = useRef(0);
  const current = big === null ? null : photos[big];

  return (
    <div className="carousel">
      <div
        className="stage"
        role="group"
        aria-roledescription="carrusel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
        }}
      >
        <ul className="track" ref={track}>
          {photos.map((p, i) => (
            <li key={p.src} className="slide" role="group" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${count}`}>
              <button type="button" onClick={() => openBig(i)} aria-label={`Ampliar: ${p.alt}`} tabIndex={-1}>
                <Image src={p.src} alt={p.alt} fill priority={i === 0} loading={i < 2 ? "eager" : "lazy"} quality={75} sizes="(min-width: 1200px) 1100px, 100vw" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="car-btn car-prev" onClick={() => goTo(index - 1)} aria-label="Foto anterior"><ArrowLeft /></button>
        <button type="button" className="car-btn car-next" onClick={() => goTo(index + 1)} aria-label="Foto siguiente"><ArrowRight /></button>
        <p className="car-count" aria-live="polite">{index + 1} / {count}</p>
        <button type="button" className="car-expand" onClick={() => openBig(index)}><Expand width={18} height={18} /> Ver en grande</button>
        <p className="car-caption" aria-hidden="true">{photos[index]?.alt}</p>
      </div>

      <ul className="thumbs" ref={thumbs} aria-label="Miniaturas">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" className={i === index ? "is-on" : ""} onClick={() => goTo(i)} aria-label={`Ir a la foto ${i + 1}`} aria-current={i === index}>
              <Image src={p.src} alt="" fill quality={65} sizes="120px" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`${label}, pantalla completa`}
        onClose={() => { if (big !== null) goTo(big, false); setBig(null); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") moveBig(-1);
          if (e.key === "ArrowRight") moveBig(1);
        }}
        onClick={(e) => e.target === e.currentTarget && closeBig()}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) moveBig(dx < 0 ? 1 : -1);
        }}
      >
        {current && (
          <figure>
            <Image key={current.src} src={current.src} alt={current.alt} width={current.w} height={current.h} quality={75} sizes="100vw" />
            <figcaption aria-live="polite">{current.alt} <span>({(big ?? 0) + 1} de {count})</span></figcaption>
          </figure>
        )}
        <button type="button" className="viewer-btn viewer-close" onClick={closeBig} aria-label="Cerrar"><Close /></button>
        <button type="button" className="viewer-btn viewer-prev" onClick={() => moveBig(-1)} aria-label="Foto anterior"><ArrowLeft /></button>
        <button type="button" className="viewer-btn viewer-next" onClick={() => moveBig(1)} aria-label="Foto siguiente"><ArrowRight /></button>
      </dialog>
    </div>
  );
}
