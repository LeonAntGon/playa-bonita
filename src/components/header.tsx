"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { Close, Menu } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header${solid || open ? " is-solid" : ""}`}>
      <div className="wrap header-in">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Playa Bonita, departamentos costeros. Inicio">
          <Image src="/img/isotipo.png" alt="" width={44} height={30} priority />
          <span translate="no"><b>Playa Bonita</b><i>Las Grutas</i></span>
        </Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen((v) => !v)}>
          {open ? <Close /> : <Menu />}
        </button>
        <nav id="menu" className={`nav${open ? " is-open" : ""}`} aria-label="Principal">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <Link className="btn btn-primary" href="/#reservar" onClick={() => setOpen(false)}>Consultar fechas</Link>
        </nav>
      </div>
    </header>
  );
}
