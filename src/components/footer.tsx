import Image from "next/image";
import Link from "next/link";
import { contactHref, site } from "@/data/site";
import { units } from "@/data/units";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-brand">
          <Image src="/img/logo-light.png" alt="Playa Bonita, departamentos costeros" width={220} height={190} />
          <p>Alquiler temporario con esencia costera. Te alojamos, te inspiramos, te guiamos.</p>
        </div>
        <div>
          <h2>Alojamientos</h2>
          <ul>
            {units.map((u) => <li key={u.slug}><Link href={`/alojamientos/${u.slug}`}>{u.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2>Contacto</h2>
          <address>
            <ul>
              <li><a href={contactHref("Hola Ana! Quiero consultar tarifas y disponibilidad.")} target="_blank" rel="noopener">WhatsApp {site.whatsappLabel}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.mapsHref} target="_blank" rel="noopener">{site.address}</a></li>
            </ul>
          </address>
        </div>
      </div>
      <p className="wrap footer-end">© Playa Bonita · Las Grutas, Río Negro</p>
    </footer>
  );
}
