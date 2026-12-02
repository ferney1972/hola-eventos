// app/aviso-legal/page.tsx
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { empresa as e } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Aviso legal | Hola Eventos",
  description: "Aviso legal e información del titular de holaeventos.es.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <LegalPage titulo="Aviso legal" actualizado={e.fechaLegal}>
      <h2>1. Datos del titular</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:
      </p>
      <ul>
        <li>Titular: {e.titular || e.marca}</li>
        {e.nif && <li>NIF/CIF: {e.nif}</li>}
        <li>Domicilio: {e.direccion ? `${e.direccion}, ` : ""}{e.localidad}</li>
        <li>Email: <a href={`mailto:${e.email}`}>{e.email}</a></li>
        <li>Teléfono: {e.telefono}</li>
        {e.registroMercantil && <li>{e.registroMercantil}</li>}
        <li>Nombre comercial: {e.marca}</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web informa sobre los servicios de alquiler de material para eventos
        (mobiliario, carpas, barras, menaje, sonido, iluminación y decoración) y de organización
        de eventos que presta {e.marca}, y permite solicitar presupuestos sin compromiso.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso a la web es gratuito y supone la aceptación de este aviso legal. El usuario se
        compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades
        ilícitas o contrarias a la buena fe.
      </p>

      <h2>4. Precios y presupuestos</h2>
      <p>
        La información de la web es orientativa. El precio final de cada servicio se indica en el
        presupuesto personalizado, según fecha, cantidades, ubicación y servicios de montaje y
        transporte. Ninguna solicitud de presupuesto supone una reserva hasta que {e.marca} la confirme.
      </p>

      <h2>5. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, fotografías, vídeos, logotipos y diseño de esta web pertenecen a {e.marca} o se
        usan con autorización. Queda prohibida su reproducción, distribución o transformación sin
        permiso expreso.
      </p>

      <h2>6. Responsabilidad</h2>
      <p>
        {e.marca} no se hace responsable de interrupciones del servicio, errores técnicos o
        contenidos de webs de terceros enlazadas desde este sitio.
      </p>

      <h2>7. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier controversia serán
        competentes los juzgados y tribunales que correspondan conforme a la normativa vigente,
        incluida la de protección de consumidores y usuarios.
      </p>
    </LegalPage>
  );
}
