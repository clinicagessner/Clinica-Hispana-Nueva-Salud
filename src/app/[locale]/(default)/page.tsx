import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { AboutClinic } from "@/components/sections/about-clinic";
import { Gynecology } from "@/components/sections/gynecology";
import { MensHealth } from "@/components/sections/mens-health";
import { Promotions } from "@/components/sections/promotions";
import { Testimonials } from "@/components/sections/testimonials";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Faq } from "@/components/sections/faq";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { JsonLdMedicalClinic } from "@/components/seo/json-ld";
import { buildAlternates } from "@/lib/seo";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    // Título <= 60 chars con marca + "clínica hispana" + Houston + ganchos;
    // la description lleva dirección/ZIP y horario para el snippet local.
    title: isEn
      ? "Clínica Hispana Nueva Salud Houston | Walk-In, No Insurance"
      : "Clínica Hispana Nueva Salud Houston | Sin Cita, Sin Seguro",
    description: isEn
      ? "Hispanic clinic in Houston, TX (7640 Bellfort Ave, 77061): care 100% in Spanish, walk-ins welcome, no insurance needed, affordable prices. Open daily 9 AM-9 PM."
      : "Clínica hispana en Houston: sin cita, sin seguro y 100% en español. Abierto todos los días de 9 AM a 9 PM en 7640 Bellfort Ave. Precios accesibles.",
    alternates: buildAlternates("/", locale as Locale),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <>
      {/* Nodo completo de la clínica: solo aquí (B0.14). */}
      <JsonLdMedicalClinic locale={locale as Locale} />
      <Hero />
      <Promotions />
      {/* Reseñas justo tras las promociones: en móvil quedaban a ~9.100 px. */}
      <Testimonials />
      <Services />
      <AboutClinic />
      <Gynecology />
      <MensHealth />
      <BlogPreview />
      <Faq />
      <Location />
      <Contact />
    </>
  );
}
