"use client";
// components/CookieConsent.tsx
// Banner de cookies: Google Analytics SOLO se carga si el usuario acepta.
import { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";

const KEY = "hola-cookie-consent"; // "accepted" | "rejected"
const GA_ID = "G-8PJEWQC26B";

function leer(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
const EVENTO = "hola-cookie-consent-change";
function guardar(v: string) {
  try { localStorage.setItem(KEY, v); } catch {}
  window.dispatchEvent(new Event(EVENTO));
}
function suscribir(cb: () => void) {
  window.addEventListener(EVENTO, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENTO, cb);
    window.removeEventListener("storage", cb);
  };
}
const SERVIDOR = "__ssr__";

export function CookieConsent() {
  const valor = useSyncExternalStore(suscribir, leer, () => SERVIDOR);
  const listo = valor !== SERVIDOR;
  const estado = listo ? valor : null;

  const decidir = (v: "accepted" | "rejected") => guardar(v);

  return (
    <>
      {estado === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      {listo && !estado && (
        <div role="dialog" aria-label="Aviso de cookies"
             className="fixed inset-x-0 bottom-0 z-[60] bg-white border-t border-gray-200 shadow-2xl">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-gray-700">
              Usamos cookies propias necesarias y, si lo aceptas, cookies de analítica
              (Google Analytics) para saber cómo se usa la web. Más info en nuestra{" "}
              <Link href="/cookies" className="underline text-hola-blue">política de cookies</Link>.
            </p>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => decidir("rejected")}
                className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100">
                Rechazar
              </button>
              <button onClick={() => decidir("accepted")}
                className="rounded-full bg-hola-navy px-5 py-2 text-sm font-semibold text-white hover:brightness-110">
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Botón para la página de cookies: borra la decisión y vuelve a preguntar
export function CambiarCookies() {
  return (
    <button
      onClick={() => {
        try { localStorage.removeItem(KEY); } catch {}
        window.location.reload();
      }}
      className="rounded-full bg-hola-navy px-5 py-2 text-sm font-semibold text-white hover:brightness-110"
    >
      Cambiar mis preferencias de cookies
    </button>
  );
}
