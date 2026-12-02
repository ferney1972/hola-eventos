// components/Opiniones.tsx
// Solo se muestra si hay opiniones reales en lib/empresa.ts
import { opiniones, urlResenasGoogle } from "@/lib/empresa";

export function Opiniones() {
  if (opiniones.length === 0) return null;
  return (
    <section id="opiniones" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-hola-navy">
          Lo que dicen nuestros clientes
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {opiniones.map((o, i) => (
            <figure key={i} className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
              <div className="text-hola-yellow text-lg" aria-label={`${o.estrellas} de 5 estrellas`}>
                {"★".repeat(o.estrellas)}
                <span className="text-gray-300">{"★".repeat(5 - o.estrellas)}</span>
              </div>
              <blockquote className="mt-3 text-gray-700 leading-relaxed">“{o.texto}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-hola-navy">{o.nombre}</span>
                {o.evento && <span className="text-gray-500"> · {o.evento}</span>}
                {o.fuente && <span className="text-gray-400"> · {o.fuente}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        {urlResenasGoogle && (
          <p className="mt-8 text-center">
            <a href={urlResenasGoogle} target="_blank" rel="noopener noreferrer"
               className="font-semibold text-hola-blue hover:underline">
              Ver todas las opiniones en Google →
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
