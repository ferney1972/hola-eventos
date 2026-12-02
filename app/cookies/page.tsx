// app/cookies/page.tsx
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { CambiarCookies } from "@/components/CookieConsent";
import { empresa as e } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Política de cookies | Hola Eventos",
  description: "Qué cookies usa holaeventos.es y cómo gestionarlas.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <LegalPage titulo="Política de cookies" actualizado={e.fechaLegal}>
      <h2>1. Qué son las cookies</h2>
      <p>
        Son pequeños archivos que la web guarda en tu navegador para funcionar o para obtener
        información sobre cómo se usa.
      </p>

      <h2>2. Cookies que usamos</h2>
      <ul>
        <li>
          <strong>Técnicas (necesarias):</strong> guardan tu carrito de presupuesto y tu decisión sobre
          las cookies. No requieren consentimiento.
        </li>
        <li>
          <strong>Analíticas (Google Analytics 4, de Google Ireland Ltd.):</strong> cookies <code>_ga</code> y
          <code> _ga_*</code>, con una duración de hasta 2 años. Nos dicen cuántas personas visitan la web y qué
          páginas ven. <strong>Solo se activan si pulsas “Aceptar”.</strong>
        </li>
      </ul>
      <p>
        Al pulsar los botones de WhatsApp sales a un servicio de Meta, que aplica su propia política de cookies.
      </p>

      <h2>3. Cómo gestionarlas</h2>
      <p>Puedes cambiar tu decisión cuando quieras:</p>
      <div className="mb-6"><CambiarCookies /></div>
      <p>
        También puedes borrar o bloquear las cookies desde la configuración de tu navegador (Chrome, Safari,
        Firefox, Edge). Si las bloqueas todas, partes de la web, como el carrito, pueden dejar de funcionar.
      </p>

      <h2>4. Contacto</h2>
      <p>
        Para cualquier duda: <a href={`mailto:${e.email}`}>{e.email}</a>.
      </p>
    </LegalPage>
  );
}
