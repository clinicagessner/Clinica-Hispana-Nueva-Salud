"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Navigation, Phone } from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Accesos rápidos a llamar, WhatsApp y cómo llegar.
 *
 * - Móvil: barra fija abajo, con texto. Los tres círculos tapaban texto y
 *   botones al deslizar; la barra reserva su propio espacio al final.
 * - md+: las pastillas flotantes de siempre, a la derecha.
 *
 * Si la página ya enseña esos botones en la cabecera (`data-hero-cta`), la
 * barra espera a que salgan de pantalla para no repetirlos.
 */
export function FloatingButtons() {
  const pathname = usePathname();
  const t = useTranslations("Floating");
  const tc = useTranslations("Common");
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  // Se guarda con la ruta: al navegar, el valor de la página anterior no cuenta.
  const [heroCta, setHeroCta] = useState({ path: "", inView: false });
  const heroCtaInView = heroCta.path === pathname && heroCta.inView;

  // WhatsApp usa su número dedicado (exclusivo para chat), nunca el principal:
  // ese lo reescribe CallRail swap.js en el DOM y sí recibe llamadas. Por lo
  // mismo el botón no muestra el número como texto visible — solo el label.
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(tc("whatsappMessage"))}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Los botones de acción aparecen al llegar a la sección que sigue al hero.
  // En páginas sin hero (services, blog…) se muestran desde el inicio.
  useEffect(() => {
    const update = (heroVisible: boolean) => setPastHero(!heroVisible);
    const hero = document.getElementById("hero");
    if (!hero) {
      update(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      update(entry.isIntersecting),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const el = document.querySelector("[data-hero-cta]");
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setHeroCta({ path: pathname, inView: entry.isIntersecting }),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  const barVisible = scrolled && !heroCtaInView;
  const barAction =
    "flex h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-heading text-sm font-semibold transition-colors max-[359px]:gap-1 max-[359px]:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-primary focus-visible:ring-offset-2";

  return (
    <>
      {/* Reserva el alto de la barra para que no tape el final del footer */}
      <div
        aria-hidden="true"
        className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-blue-deep md:hidden"
      />

      {/* Móvil: barra fija de contacto */}
      <nav
        aria-label={t("quickActions")}
        inert={!barVisible}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-blue-light bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_24px_-14px] shadow-blue-deep/40 transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden",
          barVisible ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className={cn(barAction, "bg-red-accent text-white active:bg-red-dark")}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t("call")}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              barAction,
              "bg-whatsapp text-whatsapp-foreground active:bg-whatsapp-dark",
            )}
          >
            <WhatsappLogoIcon className="h-4 w-4 shrink-0" weight="fill" aria-hidden="true" />
            {t("whatsapp")}
          </a>
          <a
            href={CONTACT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(barAction, "bg-blue-dark text-white active:bg-blue-deep")}
          >
            <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t("directions")}
          </a>
        </div>
      </nav>

      {/* Volver arriba — lado izquierdo, solo md+: en móvil tapaba el texto */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t("backToTop")}
        className={cn(
          "fixed bottom-5 left-4 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-blue-light bg-white text-blue-dark shadow-md transition-all duration-300 hover:bg-sky-bg sm:bottom-6 sm:left-6 md:flex",
          scrolled
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Acciones — lado derecho, solo md+, visibles a partir de la sección tras el hero */}
      <div
        className={cn(
          "pointer-events-none fixed bottom-5 right-4 z-40 hidden flex-col items-end gap-3 transition-all duration-300 sm:bottom-6 sm:right-6 md:flex",
          pastHero ? "visible opacity-100" : "invisible translate-y-3 opacity-0",
        )}
      >
        {/* Cómo llegar — círculo en móvil, pastilla con texto en escritorio */}
        <a
          href={CONTACT_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("directions")}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-dark font-heading text-sm font-semibold text-white shadow-lg shadow-blue-primary/25 transition-transform hover:scale-[1.03] sm:h-12 sm:w-auto sm:gap-2 sm:px-5"
        >
          <Navigation className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">{t("directions")}</span>
        </a>

        {/* Llamar — círculo en móvil, pastilla con teléfono en escritorio */}
        <a
          href={`tel:${CONTACT_INFO.phone}`}
          aria-label={t("call")}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-accent font-heading text-sm font-semibold text-white shadow-lg shadow-red-accent/30 transition-transform hover:scale-[1.03] sm:h-12 sm:w-auto sm:gap-2 sm:px-5"
        >
          <Phone className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">{CONTACT_INFO.phoneDisplay}</span>
        </a>

        {/* WhatsApp — círculo en móvil, pastilla con texto en escritorio */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("whatsapp")}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp font-heading text-sm font-semibold text-whatsapp-foreground shadow-lg shadow-whatsapp/30 transition-all hover:scale-[1.03] hover:bg-whatsapp-dark sm:h-12 sm:w-auto sm:gap-2 sm:px-5"
        >
          <WhatsappLogoIcon className="h-5 w-5 shrink-0" weight="fill" />
          <span className="hidden sm:inline">{t("whatsapp")}</span>
        </a>
      </div>
    </>
  );
}
