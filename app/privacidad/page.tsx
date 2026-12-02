// app/privacidad/page.tsx
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { empresa as e } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Política de privacidad | Hola Eventos",
  description: "Cómo trata Hola Eventos tus datos personales.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <LegalPage titulo="Política de privacidad" actualizado={e.fechaLegal}>
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: {e.titular || e.marca}{e.nif ? ` (NIF ${e.nif})` : ""}</li>
        <li>Domicilio: {e.direccion ? `${e.direccion}, ` : ""}{e.localidad}</li>
        <li>Email de contacto: <a href={`mailto:${e.email}`}>{e.email}</a></li>
      </ul>

      <h2>2. Qué datos tratamos</h2>
      <p>
        Los que nos facilitas al pedir un presupuesto o contactar por WhatsApp, teléfono, email o el
        carrito de presupuesto: nombre, teléfono, email, fecha y lugar del evento y los detalles del
        material que necesitas. Si aceptas las cookies de analítica, también datos de navegación
        anónimos (ver la política de cookies).
      </p>

      <h2>3. Para qué los usamos y base legal</h2>
      <ul>
        <li>Responder a tu consulta y preparar tu presupuesto (medidas precontractuales a petición tuya).</li>
        <li>Gestionar la reserva, entrega, montaje, recogida y facturación (ejecución del contrato y obligaciones legales).</li>
        <li>Medir el uso de la web, solo si aceptas las cookies de analítica (consentimiento).</li>
      </ul>
      <p>No usamos tus datos para enviarte publicidad sin tu consentimiento ni tomamos decisiones automatizadas.</p>

      <h2>4. Cuánto tiempo los guardamos</h2>
      <p>
        Los datos de presupuestos no aceptados, hasta 1 año. Los de clientes, el tiempo necesario
        para prestar el servicio y, después, los plazos que exigen las leyes fiscales y mercantiles.
      </p>

      <h2>5. Con quién los compartimos</h2>
      <p>
        No vendemos ni cedemos tus datos. Pueden acceder a ellos proveedores que nos prestan servicios
        (alojamiento web, correo electrónico, WhatsApp/Meta, Google Analytics), con las garantías que
        exige el RGPD. Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico
        Europeo al amparo de las cláusulas contractuales tipo o del Marco de Privacidad de Datos UE-EE. UU.
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos
        escribiendo a <a href={`mailto:${e.email}`}>{e.email}</a>. También puedes retirar tu consentimiento
        en cualquier momento. Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia
        Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).
      </p>
    </LegalPage>
  );
}
