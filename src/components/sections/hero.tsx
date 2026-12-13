import { preload } from "react-dom";
import {
  ArrowRight,
  Check,
  Clock,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { getTranslations } from "next-intl/server";
import { CONTACT_INFO } from "@/lib/constants";
import { getGooglePlaceData } from "@/lib/google-places";
import { StarRating } from "@/components/shared/star-rating";

const HERO_SRC = "/images/hero-fachada-v3.webp";
const HERO_SRCSET = "/images/sm/hero-fachada-v3.webp 828w, /images/hero-fachada-v3.webp 1508w";

export async function Hero() {
  // Precarga con el mismo srcSet que el <img>: el navegador elige la variante
  // antes de parsear el cuerpo y el LCP no espera a descubrir la imagen.
  preload(HERO_SRC, {
    as: "image",
    imageSrcSet: HERO_SRCSET,
    imageSizes: "100vw",
    fetchPriority: "high",
  });

  const [t, tc, place] = await Promise.all([
    getTranslations("Hero"),
    getTranslations("Common"),
    getGooglePlaceData(),
  ]);

  // WhatsApp usa su número dedicado (exclusivo para chat), nunca el principal:
  // ese lo reescribe CallRail swap.js en el DOM y sí recibe llamadas. Por lo
  // mismo el botón no muestra el número como texto visible — solo el label.
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(tc("whatsappMessage"))}`;

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[660px] items-end overflow-hidden sm:min-h-[90vh]"
    >
      {/* Fachada real del local — protagonista, a pantalla completa */}
      {/* <img> nativo con srcSet: con `images.unoptimized` (cuota 402 de Vercel)
          next/image sirve siempre el original de 1508 px, también en móvil.
          La variante de 828 px la genera scripts/build-image-variants.mjs. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_SRC}
        srcSet={HERO_SRCSET}
        sizes="100vw"
        alt="Fachada y letrero de Clínica Hispana Nueva Salud en 7640 Bellfort Ave, Houston, TX"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_40%]"
      />
      {/* Oscurecido principal abajo: arriba la foto clara, abajo texto legible.
          Base sólida en el pie para máximo contraste de título y botones. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to top, var(--color-blue-deep) 0%, color-mix(in oklab, var(--color-blue-deep) 82%, transparent) 30%, color-mix(in oklab, var(--color-blue-deep) 45%, transparent) 55%, transparent 80%)",
        }}
      />
      {/* Móvil: el titular sube hasta el cielo claro de la foto; este velo lo
          oscurece detrás del texto sin tapar la fachada */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-blue-deep/35 via-blue-deep/45 via-40% to-transparent to-75% sm:hidden"
      />
      {/* Scrim lateral en desktop: ancla el bloque de texto (alineado a la izq.)
          sin tapar el letrero ni la palmera del lado derecho */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-r from-blue-deep/70 from-0% via-blue-deep/25 via-45% to-transparent to-70% sm:block"
      />
      {/* Velo superior para que la píldora de rating contraste sobre el cielo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-blue-deep/65 to-transparent"
      />
      {/* Vignette ligero para enfocar el contenido (radial vía style: fiable en TW v4) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 95% at 50% 58%, transparent 50%, rgba(10,39,64,0.42) 100%)",
        }}
      />

      {/* Píldora flotante de rating (cristal) sobre la zona clara de la foto */}
      <div className="absolute right-5 top-6 flex items-center gap-2.5 rounded-3xl border border-white/25 bg-blue-deep/50 px-4 py-2.5 shadow-lg shadow-blue-deep/20 backdrop-blur-md lg:right-10">
        <StarRating rating={place.averageRating} starClassName="h-4 w-4" />
        <span className="text-sm font-semibold text-white">
          {place.averageRating.toFixed(1)}
          <span className="ml-1 hidden font-normal text-sky-bg/80 sm:inline">
            ({tc("ratingSummary", { count: place.totalReviews })})
          </span>
        </span>
      </div>

      {/* Contenido anclado abajo */}
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-40">
        <div className="max-w-2xl text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
            {t("openToday")} · {CONTACT_INFO.city}, TX
          </span>

          <h1 className="mt-5 font-heading text-[2.7rem] font-extrabold leading-[1.04] tracking-tight text-white [text-shadow:0_2px_18px_rgba(7,22,40,0.6)] sm:text-7xl">
            <span className="block">{t("titleLead")}</span>
            <span className="relative mt-1 inline-block">
              {/* Sin text-shadow: con texto transparente la sombra se pinta
                  encima del degradado y lo apaga. El drop-shadow va por detrás. */}
              <span className="bg-linear-to-r from-teal-light via-white to-teal-light bg-clip-text text-transparent [text-shadow:none] [filter:drop-shadow(0_2px_8px_rgba(7,22,40,0.6))]">
                {t("titleHighlight")}
              </span>
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-red-accent"
              >
                <path
                  d="M2 8c40-6 156-6 196 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="mt-4 block text-lg font-semibold text-white sm:text-3xl">
              {t("titleTail")}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-white/95 [text-shadow:0_1px_10px_rgba(7,22,40,0.7)] sm:text-lg">
            {t("subtitle")}
          </p>
          {/* Consulta inicial gratis (confirmado por el usuario, 2026-10-13) */}
          <p className="mt-5 flex justify-center sm:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 shadow-md md:text-base">
              <Check className="h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
              {t("freeConsultation")}
            </span>
          </p>

          {/* CTAs píldora */}
          <div data-hero-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-red-accent px-7 font-heading text-base font-semibold text-white shadow-lg shadow-red-accent/40 transition-all duration-200 hover:bg-red-dark hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
              <span className="whitespace-nowrap">
                {t("callShort")} · {CONTACT_INFO.phoneDisplay}
              </span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tc("whatsapp")}
              className="group inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 font-heading text-base font-semibold text-whatsapp-foreground shadow-xl shadow-whatsapp/30 ring-1 ring-white/10 transition-all duration-200 hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              <WhatsappLogoIcon
                className="size-5 shrink-0 transition-transform group-hover:scale-110"
                weight="fill"
              />
              {t("ctaWhatsapp")}
            </a>
            <a
              href={CONTACT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/50 bg-white/15 px-7 font-heading text-base font-semibold text-white backdrop-blur transition-all duration-200 hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Navigation className="h-5 w-5 shrink-0" />
              {t("ctaDirections")}
            </a>
          </div>

          {/* Enlace secundario al formulario de contacto */}
          <p className="mt-4 text-sm font-medium text-white/90 [text-shadow:0_1px_8px_rgba(7,22,40,0.7)]">
            {t("contactPrompt")}{" "}
            <a
              href="#contacto"
              className="group inline-flex min-h-11 items-center gap-1 font-semibold text-teal-light underline decoration-teal-light/60 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t("contactLink")}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </a>
          </p>

          {/* Trust en línea */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-white [text-shadow:0_1px_8px_rgba(7,22,40,0.7)] sm:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-teal-light" />
              {t("trustWalkIn")}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-teal-light" />
              {t("trustInsurance")}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-teal-light" />
              {t("hoursLine")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
