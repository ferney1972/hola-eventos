// components/LegalPage.tsx
import Link from "next/link";

export function LegalPage({ titulo, actualizado, children }: {
  titulo: string; actualizado: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
      <article className="container mx-auto max-w-3xl px-4 py-14 text-gray-700 leading-relaxed
        [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-hola-navy
        [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-1 [&_a]:text-hola-blue [&_a]:underline">
        <p className="text-sm"><Link href="/" className="!no-underline">← Volver a Hola Eventos</Link></p>
        <h1 className="mt-4 text-3xl font-extrabold text-hola-navy">{titulo}</h1>
        <p className="mt-2 text-sm text-gray-500">Última actualización: {actualizado}</p>
        <div className="mt-8">{children}</div>
      </article>
    </div>
  );
}
