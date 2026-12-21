import Image from "next/image";
import Link from "next/link";
import { LazyBookingForm } from "@/components/lazy-booking-form";
import { ArrowRight, Bed, Compass, Key, Pin, Star, Users, Wave } from "@/components/icons";
import { Picture } from "@/components/picture";
import { Reveal } from "@/components/reveal";
import { atardecer, fachada, horno, sanAntonio } from "@/data/photos";
import { rating, reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { units } from "@/data/units";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}${units[3].photos[0].src}`,
  address: { "@type": "PostalAddress", streetAddress: "Colectora 330, Punta Bermeja 1325", addressLocality: "Las Grutas", addressRegion: "Río Negro", postalCode: "R8521", addressCountry: "AR" },
  hasMap: site.mapsHref,
  telephone: `+${site.whatsapp}`,
  email: site.email,
  petsAllowed: true,
  numberOfRooms: units.length,
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", bestRating: "5", reviewCount: "150" },
};

const pillars = [
  { icon: Key, title: "Te alojamos", text: "Departamentos y una casa equipados de verdad: cocina completa, ropa de cama, aire acondicionado y cochera." },
  { icon: Wave, title: "Te inspiramos", text: "A pasos del mar, con patio y parrilla propios para que cada día tenga su sobremesa al aire libre." },
  { icon: Compass, title: "Te guiamos", text: "Ana te recibe y te cuenta dónde ir, qué comer y qué playas elegir según la marea." },
];

const included = [
  ["Cocina equipada", "Anafe u horno, microondas, cafetera, tostadora, juguera y bazar completo."],
  ["Patio con parrilla", "Cada unidad tiene su patio, con mobiliario de exterior para comer afuera."],
  ["Aire y alarma", "Aire acondicionado en todas las unidades y alarma en los pisos."],
  ["Smart TV", "Netflix, HBO, Star+, Disney+ y tus apps habituales."],
  ["Cochera semicubierta", "Estacionamiento interno monitoreado las 24 hs."],
  ["Ropa de cama", "Incluida en los pisos costeros, lista para tu llegada."],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero" aria-labelledby="titulo">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow">Las Grutas · Río Negro</p>
            <h1 id="titulo">Alquiler temporario con <em>esencia costera</em></h1>
            <p className="lead">Pisos, un estudio y una casa playera a pocas cuadras del mar. Te alojamos, te inspiramos, te guiamos.</p>
            <div className="actions">
              <Link className="btn btn-primary btn-lg" href="#reservar">Consultar disponibilidad</Link>
              <Link className="btn btn-line btn-lg" href="#alojamientos">Ver alojamientos</Link>
            </div>
            <ul className="hero-stats">
              <li><strong>{rating.value}</strong><span>en Google</span></li>
              <li><strong>+150</strong><span>reseñas</span></li>
              <li><strong>4</strong><span>alojamientos</span></li>
            </ul>
          </div>
          <div className="hero-art" aria-hidden="false">
            <div className="hero-dome">
              <Image src={atardecer.src} alt={atardecer.alt} fill priority quality={75} sizes="(min-width: 900px) 30vw, 60vw" />
            </div>
            <div className="hero-card hero-card-a">
              <Image src={units[3].photos[0].src} alt={units[3].photos[0].alt} fill priority quality={75} sizes="(min-width: 900px) 24vw, 45vw" />
            </div>
            <div className="hero-card hero-card-b">
              <Image src={fachada.src} alt={fachada.alt} fill quality={75} sizes="(min-width: 900px) 18vw, 35vw" />
            </div>
            <span className="hero-seal">Pet friendly</span>
          </div>
        </div>
      </section>

      <section className="section wrap pillars-s" aria-label="Qué ofrecemos">
        <ul className="pillars">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 90}>
                <p.icon width={30} height={30} />
                <h2>{p.title}</h2>
                <p>{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="alojamientos" className="section wrap" aria-labelledby="alo-t">
        <div className="head">
          <p className="eyebrow">Alojamientos</p>
          <h2 id="alo-t">Cuatro formas de quedarte</h2>
          <p className="lead">Cada uno tiene su carrusel de fotos, su detalle y su consulta directa con Ana.</p>
        </div>
        <ul className="units-grid">
          {units.map((u, i) => (
            <li key={u.slug} className="unit-card">
              <Reveal delay={(i % 2) * 100}>
                <div className="unit-img">
                  <Picture src={u.photos[0].src} alt={u.photos[0].alt} sizes="(min-width: 900px) 560px, 100vw" />
                  <span className="unit-badge">{u.kicker}</span>
                </div>
                <div className="unit-body">
                  <h3><Link href={`/alojamientos/${u.slug}`}>{u.name}</Link></h3>
                  <p>{u.summary}</p>
                  <ul className="meta">
                    <li><Users width={18} height={18} /> {u.capacityLabel}</li>
                    <li><Bed width={18} height={18} /> {u.beds}</li>
                  </ul>
                  <span className="more">Ver fotos y detalle <ArrowRight width={18} height={18} /></span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="experiencia" className="section sand" aria-labelledby="exp-t">
        <div className="wrap split">
          <div>
            <p className="eyebrow">La experiencia</p>
            <h2 id="exp-t">Todo lo que necesitás, <em>ya resuelto</em></h2>
            <p className="lead">Llegás con la valija y las ganas. Lo demás está: un barrio tranquilo y seguro, con supermercado al lado y el mar a pie.</p>
            <ul className="included">
              {included.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
            </ul>
          </div>
          <div className="stack">
            <div className="stack-a"><Picture src={horno.src} alt={horno.alt} sizes="(min-width: 860px) 28vw, 60vw" /></div>
            <div className="stack-b"><Picture src={units[3].photos[1].src} alt={units[3].photos[1].alt} sizes="(min-width: 860px) 30vw, 70vw" /></div>
          </div>
        </div>
      </section>

      <section id="entorno" className="section dark" aria-labelledby="ent-t">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Las Grutas y alrededores</p>
            <h2 id="ent-t">El mar sube y baja. <em>Hay mucho para recorrer.</em></h2>
            <p className="lead">Las playas cambian con la marea, y a pocos kilómetros hay pueblos de pescadores, lobos marinos y un cementerio de barcos.</p>
          </div>
          <ul className="places">
            <li>
              <div className="place-img"><Picture src={sanAntonio.src} alt={sanAntonio.alt} sizes="(min-width: 860px) 36vw, 100vw" /></div>
              <h3>San Antonio Oeste</h3>
              <p>A 15 km de Las Grutas. Las playas Mar Grande y Punta Verde, el paseo gastronómico de empanadas y mariscos, el paseo ferroviario, el muelle pesquero y un impresionante cementerio de barcos.</p>
            </li>
            <li>
              <div className="place-img"><Picture src={atardecer.src} alt={atardecer.alt} sizes="(min-width: 860px) 24vw, 100vw" /></div>
              <h3>Atardeceres sobre el mar</h3>
              <p>Con la marea baja el mar se retira y el cielo se enciende. Y a 65 km por ruta 3, en Punta Villarino (Puerto San Antonio Este), hay un mirador con pérgola y una lobería permanente: respetá la distancia que indican los guardas ambientales.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="resenas" className="section wrap" aria-labelledby="res-t">
        <div className="reviews-head">
          <div>
            <p className="eyebrow">Reseñas de Google</p>
            <h2 id="res-t">Lo que cuentan los huéspedes</h2>
          </div>
          <p className="score">
            <strong>{rating.value}</strong>
            <span className="stars" role="img" aria-label="4,9 de 5 estrellas">{[0, 1, 2, 3, 4].map((k) => <Star key={k} width={20} height={20} fill="currentColor" />)}</span>
            <span>{rating.count}</span>
          </p>
        </div>
        <ul className="reviews">
          {reviews.map((r) => (
            <li key={r.author}>
              <blockquote>“{r.text}”</blockquote>
              <p><strong translate="no">{r.author}</strong> · <a href={site.mapsHref} target="_blank" rel="noopener">Google</a></p>
            </li>
          ))}
        </ul>
      </section>

      <section id="ubicacion" className="section sand" aria-labelledby="ubi-t">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Ubicación</p>
            <h2 id="ubi-t">Cerca de todo, <em>lejos del apuro</em></h2>
            <p className="addr"><Pin width={20} height={20} /> {site.address}</p>
            <ul className="near">
              <li>Supermercado y kiosco pegados al complejo</li>
              <li>Verdulería, rotisería y artículos de pesca en el barrio</li>
              <li>La Anónima a 5 minutos en auto</li>
              <li>Al mar, a pie</li>
            </ul>
            <p>Conviene llegar en auto: hay cochera interna semicubierta en todas las unidades.</p>
            <div className="actions" style={{ justifyContent: "flex-start" }}>
              <a className="btn btn-primary" href={site.mapsHref} target="_blank" rel="noopener">Abrir en Google Maps</a>
            </div>
          </div>
          <iframe className="map" title="Mapa de Playa Bonita en Las Grutas" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&z=15&hl=es&output=embed`} />
        </div>
      </section>

      <section id="reservar" className="section wrap" aria-labelledby="reserva-t">
        <div className="booking">
          <div className="booking-aside">
            <p className="eyebrow">Reservas</p>
            <h2 id="reserva-t">Consultá disponibilidad</h2>
            <p className="lead">Elegí alojamiento y fechas. Tu consulta llega a Ana por WhatsApp, con todo el detalle armado.</p>
            <div className="cover"><Picture src={fachada.src} alt={fachada.alt} sizes="(min-width: 900px) 40vw, 1px" /></div>
          </div>
          <div className="panel"><LazyBookingForm /></div>
        </div>
      </section>
    </>
  );
}
