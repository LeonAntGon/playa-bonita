"use client";

import { useId, useRef, useState } from "react";
import { contactHref, site } from "@/data/site";
import { units } from "@/data/units";
import { formatDate, nightsBetween, plural } from "@/lib/dates";
import { RangeCalendar } from "./calendar";
import { Minus, Plus, WhatsApp } from "./icons";
import { PhoneField } from "./phone-field";

/** Mismos campos y códigos que el formulario de La Norita / Zentt. */
const REASONS = [
  ["", "Elegí una opción"],
  ["vacaciones", "Vacaciones"],
  ["trabajo", "Trabajo"],
  ["escapada", "Escapada romántica"],
  ["familia", "Familia"],
  ["otro", "Otro"],
] as const;
const reasonLabel = (v: string) => REASONS.find(([k]) => k === v)?.[1] ?? v;

type Errors = Partial<Record<"fechas" | "nombre" | "telefono" | "email" | "personas", string>>;

function Counter({ label, hint, value, min, max, onChange }: {
  label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void;
}) {
  return (
    <div className="counter">
      <div>
        <p className="counter-l">{label}</p>
        <p className="counter-h">{hint}</p>
      </div>
      <div className="counter-c" role="group" aria-label={label}>
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Quitar ${label.toLowerCase()}`}><Minus width={16} height={16} /></button>
        <output aria-live="polite" aria-label={`${label}: ${value}`}>{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Sumar ${label.toLowerCase()}`}><Plus width={16} height={16} /></button>
      </div>
    </div>
  );
}

/**
 * Consulta de disponibilidad. Al enviar, abre WhatsApp con Ana y el mensaje armado
 * con el alojamiento elegido. Con `fixed` el alojamiento ya viene dado (página propia).
 */
export function BookingForm({ initial, fixed = false }: { initial?: string; fixed?: boolean }) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const formRef = useRef<HTMLFormElement>(null);

  const [slug, setSlug] = useState(initial ?? units[0].slug);
  const unit = units.find((u) => u.slug === slug) ?? units[0];
  const capacity = unit.capacity;

  const [range, setRange] = useState({ from: "", to: "" });
  const [adultos, setAdultos] = useState(2);
  const [ninos, setNinos] = useState(0);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [mascotas, setMascotas] = useState(false);
  const [mascotasDetalle, setMascotasDetalle] = useState("");
  const [motivo, setMotivo] = useState("");
  const [notas, setNotas] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState("");

  const nights = nightsBetween(range.from, range.to);
  const guests = adultos + ninos;
  const maxKids = Math.min(unit.maxKids, capacity - 1);

  const changeAdultos = (n: number) => {
    const a = Math.max(1, Math.min(n, capacity));
    setAdultos(a);
    if (a + ninos > capacity) setNinos(Math.max(0, capacity - a));
  };
  const changeNinos = (n: number) => {
    const k = Math.max(0, Math.min(n, maxKids));
    setNinos(k);
    if (adultos + k > capacity) setAdultos(Math.max(1, capacity - k));
  };
  const pickUnit = (next: string) => {
    const u = units.find((x) => x.slug === next) ?? units[0];
    setSlug(next);
    const a = Math.min(adultos, u.capacity);
    setAdultos(a);
    setNinos(Math.min(ninos, u.maxKids, u.capacity - a));
  };

  const buildMessage = () => {
    const lines = [
      `Hola Ana! Quiero consultar disponibilidad en ${site.name}.`,
      `Alojamiento: ${unit.name}`,
      `Llegada: ${formatDate(range.from)}`,
      `Salida: ${formatDate(range.to)} (${plural(nights, "noche", "noches")})`,
      `Personas: ${plural(adultos, "adulto", "adultos")}${ninos ? ` y ${plural(ninos, "niño", "niños")}` : ""}`,
      `Nombre: ${nombre.trim()}`,
      `WhatsApp: ${telefono}`,
      `Email: ${email.trim()}`,
    ];
    if (mascotas) lines.push(`Mascotas: sí${mascotasDetalle.trim() ? ` (${mascotasDetalle.trim()})` : ""}`);
    if (motivo) lines.push(`Motivo del viaje: ${reasonLabel(motivo)}`);
    if (notas.trim()) lines.push(`Notas: ${notas.trim()}`);
    return lines.join("\n");
  };

  const validate = () => {
    const next: Errors = {};
    if (!nombre.trim()) next.nombre = "Ingresá tu nombre y apellido.";
    if (!/^\+[1-9]\d{7,14}$/.test(telefono)) next.telefono = "Ingresá un WhatsApp válido.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Ingresá un email válido.";
    if (!range.from || !range.to) next.fechas = "Elegí las fechas de llegada y salida.";
    else if (nights < 1) next.fechas = "La estadía debe ser de al menos una noche.";
    if (guests > capacity) next.personas = `Entran hasta ${capacity} personas en total.`;
    setErrors(next);
    return next;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    const first = (["fechas", "nombre", "telefono", "email", "personas"] as const).find((k) => next[k]);
    if (first) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
      return;
    }
    const url = contactHref(buildMessage());
    setSent(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      {fixed ? (
        <p className="unit-pill"><span>Alojamiento</span> <strong>{unit.name}</strong></p>
      ) : (
        <fieldset className="units">
          <legend>Alojamiento</legend>
          <div className="units-row">
            {units.map((u) => (
              <label key={u.slug} className="chip">
                <input type="radio" name={`${uid}-unit`} checked={slug === u.slug} onChange={() => pickUnit(u.slug)} />
                <span>{u.name}</span>
              </label>
            ))}
          </div>
          <p className="hint">{unit.capacityLabel}. {unit.beds}.</p>
        </fieldset>
      )}

      <div className="cal-box">
        <RangeCalendar from={range.from} to={range.to} onChange={setRange} />
        {errors.fechas && <p className="err" data-field="fechas" tabIndex={-1}>{errors.fechas}</p>}
      </div>
      {nights > 0 && (
        <p className="note" role="status">
          {formatDate(range.from)} → {formatDate(range.to)} · {plural(nights, "noche", "noches")} · {plural(guests, "huésped", "huéspedes")}
        </p>
      )}

      <div className="counters">
        <Counter label="Adultos" hint="Mayores" value={adultos} min={1} max={capacity} onChange={changeAdultos} />
        <Counter label="Niños" hint="Menores" value={ninos} min={0} max={maxKids} onChange={changeNinos} />
      </div>
      <p className="note" data-field="personas" tabIndex={-1}>Máximo {capacity} personas en total para {unit.name}.</p>
      {errors.personas && <p className="err">{errors.personas}</p>}

      <div className="field">
        <label htmlFor={id("nombre")}>Nombre y apellido</label>
        <input id={id("nombre")} data-field="nombre" name="nombre" type="text" autoComplete="name" placeholder="Nombre y apellido" required value={nombre} onChange={(e) => setNombre(e.target.value)} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? id("e-nombre") : undefined} />
        {errors.nombre && <p className="err" id={id("e-nombre")}>{errors.nombre}</p>}
      </div>

      <div className="field">
        <label htmlFor={id("tel")}>WhatsApp</label>
        <PhoneField id={id("tel")} value={telefono} onChange={setTelefono} invalid={Boolean(errors.telefono)} describedBy={`${id("h-tel")}${errors.telefono ? ` ${id("e-tel")}` : ""}`} />
        <p className="hint" id={id("h-tel")}>Elegí el país y escribí el número. El código se agrega solo.</p>
        {errors.telefono && <p className="err" id={id("e-tel")}>{errors.telefono}</p>}
      </div>

      <div className="field">
        <label htmlFor={id("mail")}>Email</label>
        <input id={id("mail")} data-field="email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="tu@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? id("e-mail") : undefined} />
        {errors.email && <p className="err" id={id("e-mail")}>{errors.email}</p>}
      </div>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="mascotas" checked={mascotas} onChange={(e) => { setMascotas(e.target.checked); if (!e.target.checked) setMascotasDetalle(""); }} />
          <span>Viajamos con mascotas</span>
        </label>
        {mascotas && (
          <input name="mascotas_detalle" type="text" autoComplete="off" aria-label="Qué mascota llevás" placeholder="Contanos qué mascota llevás" maxLength={150} value={mascotasDetalle} onChange={(e) => setMascotasDetalle(e.target.value)} />
        )}
      </div>

      <div className="field">
        <label htmlFor={id("motivo")}>Motivo del viaje</label>
        <select id={id("motivo")} name="motivo" value={motivo} onChange={(e) => setMotivo(e.target.value)}>
          {REASONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>

      <div className="field">
        <label htmlFor={id("notas")}>Notas</label>
        <textarea id={id("notas")} name="notas" rows={3} autoComplete="off" placeholder="Contanos si necesitás algo especial." value={notas} onChange={(e) => setNotas(e.target.value)} />
      </div>

      <button type="submit" className="btn btn-wa btn-lg form-submit">
        <WhatsApp width={22} height={22} /> Consultar {fixed ? "este alojamiento " : ""}por WhatsApp
      </button>
      <p className="hint center">No se cobra nada ahora. Ana te responde con la disponibilidad y las tarifas.</p>
      <div role="status" aria-live="polite">
        {sent && <p className="note center">Se abrió WhatsApp con tu consulta. Si no se abrió, <a href={sent} target="_blank" rel="noopener">tocá acá</a>.</p>}
      </div>
    </form>
  );
}
