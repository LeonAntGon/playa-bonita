import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Carousel } from "@/components/carousel";
import { ArrowLeft, ArrowRight, Bed, Check, Users } from "@/components/icons";
import { LazyBookingForm } from "@/components/lazy-booking-form";
import { site } from "@/data/site";
import { getUnit, units } from "@/data/units";

export const dynamicParams = false;
export const generateStaticParams = () => units.map((u) => ({ slug: u.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const unit = getUnit(slug);
  if (!unit) return {};
  const description = `${unit.name} en Playa Bonita, Las Grutas. ${unit.summary} ${unit.capacityLabel}.`;
  return {
    title: unit.name,
    description,
    alternates: { canonical: `/alojamientos/${slug}` },
    openGraph: { title: `${unit.name} | Playa Bonita`, description, images: [unit.photos[0].src] },
  };
}

export default async function UnitPage({ params }: Props) {
  const { slug } = await params;
  const unit = getUnit(slug);
  if (!unit) notFound();
  const others = units.filter((u) => u.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: `${unit.name} · Playa Bonita`,
    description: unit.summary,
    url: `${site.url}/alojamientos/${slug}`,
    image: unit.photos.slice(0, 5).map((p) => `${site.url}${p.src}`),
    address: { "@type": "PostalAddress", addressLocality: "Las Grutas", addressRegion: "Río Negro", addressCountry: "AR" },
    occupancy: { "@type": "QuantitativeValue", maxValue: unit.capacity },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="section wrap unit-top" aria-labelledby="nombre">
        <Link className="crumb" href="/#alojamientos"><ArrowLeft width={18} height={18} /> Todos los alojamientos</Link>
        <div className="unit-head">
          <div>
            <p className="eyebrow">{unit.kicker}</p>
            <h1 id="nombre">{unit.name}</h1>
            <p className="lead">{unit.summary}</p>
          </div>
          <a className="btn btn-primary btn-lg" href="#reservar">Consultar fechas</a>
        </div>
        <Carousel photos={unit.photos} label={`Fotos de ${unit.name}`} />
      </section>

      <section className="section wrap detail" aria-label="Detalle del alojamiento">
        <div className="detail-main">
          <ul className="chips-info">
            <li><Users width={20} height={20} /> {unit.capacityLabel}</li>
            <li><Bed width={20} height={20} /> {unit.beds}</li>
          </ul>
          <ul className="highlights">
            {unit.highlights.map((h) => <li key={h}><Check width={18} height={18} /> {h}</li>)}
          </ul>
          <div className="groups">
            {unit.groups.map((g) => (
              <section key={g.title}>
                <h2>{g.title}</h2>
                <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </section>
            ))}
          </div>
        </div>
        <aside className="detail-aside" aria-label="Datos útiles">
          <Image src="/img/isotipo.png" alt="" width={72} height={48} />
          <h2>Atiende Ana</h2>
          <p>La dueña recibe cada consulta y te responde con disponibilidad y tarifas.</p>
          <ul>
            <li>Barrio tranquilo y seguro</li>
            <li>Supermercado al lado, mar a pie</li>
            <li>Mascotas: consultanos</li>
          </ul>
        </aside>
      </section>

      <section id="reservar" className="section sand" aria-labelledby="reserva-t">
        <div className="wrap" style={{ maxWidth: 720 }}>
          <p className="eyebrow">Consulta directa</p>
          <h2 id="reserva-t" style={{ marginBottom: 24 }}>Consultá {unit.name}</h2>
          <div className="panel"><LazyBookingForm key={slug} initial={slug} fixed /></div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="otros-t">
        <h2 id="otros-t" style={{ fontSize: "1.8rem" }}>Otros alojamientos</h2>
        <ul className="others">
          {others.map((u) => (
            <li key={u.slug}>
              <Link href={`/alojamientos/${u.slug}`}>
                <span className="o-img"><Image src={u.photos[0].src} alt="" fill quality={65} sizes="120px" /></span>
                <span><strong>{u.name}</strong><small>{u.capacityLabel}</small></span>
                <ArrowRight width={18} height={18} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
