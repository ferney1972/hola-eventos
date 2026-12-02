// components/Footer.tsx
import Link from "next/link";
import { empresa } from "@/lib/empresa";

const categorias = [
  { href: "/alquiler/alquiler-sillas-madrid", label: "Alquiler de sillas" },
  { href: "/alquiler/alquiler-mesas-madrid", label: "Alquiler de mesas" },
  { href: "/alquiler/alquiler-carpas-madrid", label: "Alquiler de carpas" },
  { href: "/alquiler/alquiler-barras-catering-madrid", label: "Barras y catering" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-hola-navy text-white/80 pt-12 pb-28 md:pb-12 text-sm">
      <div className="container mx-auto px-4 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-white">{empresa.marca}</p>
          <p className="mt-3 leading-relaxed">
            Alquiler de material y organización de eventos. Lo llevamos, lo
            montamos y lo recogemos.
          </p>
          <p className="mt-3">
            <span className="text-white font-semibold">Zona de servicio:</span>{" "}
            {empresa.zona}.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white">Contacto</p>
          <ul className="mt-3 space-y-2">
            <li>
              📞{" "}
              <a href={`tel:${empresa.telefonoIntl}`} className="hover:text-white">
                {empresa.telefono}
              </a>
            </li>
            <li>
              💬{" "}
              <a
                href={`https://wa.me/${empresa.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp
              </a>
            </li>
            <li>
              ✉️{" "}
              <a href={`mailto:${empresa.email}`} className="hover:text-white">
                {empresa.email}
              </a>
            </li>
            <li>📍 {empresa.base}</li>
            {empresa.horario && <li>🕘 {empresa.horario}</li>}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Alquiler en Madrid</p>
          <ul className="mt-3 space-y-2">
            {categorias.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="hover:text-white">
                  {c.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/hola-15" className="hover:text-white">
                Fiestas de 15 años
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Legal</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/aviso-legal" className="hover:text-white">Aviso legal</Link></li>
            <li><Link href="/privacidad" className="hover:text-white">Política de privacidad</Link></li>
            <li><Link href="/cookies" className="hover:text-white">Política de cookies</Link></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10 border-t border-white/10 pt-6 text-xs text-white/60">
        © {year} {empresa.marca}
        {empresa.titular ? ` · ${empresa.titular}` : ""}
        {empresa.nif ? ` · NIF ${empresa.nif}` : ""}
      </div>
    </footer>
  );
}
