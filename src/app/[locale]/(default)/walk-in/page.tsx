import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Clock,
  DoorOpen,
  HeartHandshake,
  Phone,
  Navigation,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import {
  JsonLdBreadcrumb,
  JsonLdClinicRef,
  JsonLdFaqPage,
} from "@/components/seo/json-ld";
import { CONTACT_INFO } from "@/lib/constants";
import { absoluteUrl, buildAlternates } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

import { metaUnica } from "@/lib/meta-unica";
// COPY local bilingüe (sin message keys), propio de esta landing.
const COPY = {
  "es": {
    "metaTitle": "Clínica Hispana Sin Cita en Houston - Walk-in en Español",
    "metaDescription": "Clínica hispana sin cita previa en Houston: atención en español, precios accesibles y sin necesidad de seguro. Abierto de lunes a domingo de 9 AM a 9 PM.",
    "eyebrow": "Bellfort Ave · atención inmediata",
    "title": "Clínica en Bellfort que te recibe sin cita y sin seguro",
    "subtitle": "A Clínica Hispana Nueva Salud se viene directo. Estamos de lunes a domingo de 9 AM a 9 PM y la consulta es en español, con el precio aclarado desde el principio.",
    "call": "Llamar ahora",
    "directions": "Cómo llegar",
    "benefitsTitle": "Razones para pasar hoy",
    "benefits": [
      {
        "title": "Sin apartar hora",
        "body": "Ven directo desde el trabajo o la casa."
      },
      {
        "title": "Seguro opcional",
        "body": "La falta de seguro no te deja fuera."
      },
      {
        "title": "Explicaciones claras",
        "body": "En español y sin tecnicismos."
      },
      {
        "title": "Abierto a diario",
        "body": "Lunes a domingo de 9 AM a 9 PM."
      }
    ],
    "stepsTitle": "De la entrada a la salida",
    "steps": [
      {
        "n": "1",
        "title": "Llegas",
        "body": "Cuéntale a recepción el motivo de tu visita."
      },
      {
        "n": "2",
        "title": "Te revisan",
        "body": "El equipo médico te examina y decide si necesitas pruebas."
      },
      {
        "n": "3",
        "title": "Te orientan",
        "body": "Recibes tratamiento e instrucciones para seguir en casa."
      }
    ],
    "faqTitle": "Preguntas frecuentes",
    "faqs": [
      {
        "question": "¿Es obligatorio pedir cita?",
        "answer": "No lo es. Puedes presentarte de lunes a domingo de 9 AM a 9 PM."
      },
      {
        "question": "¿Reciben a personas sin seguro?",
        "answer": "Sí, a diario. Solo cubres el costo de tu consulta."
      },
      {
        "question": "¿Qué puedo resolver en una visita sin cita?",
        "answer": "Consulta general, pruebas de laboratorio, infecciones, alergias, control de enfermedades crónicas y más."
      }
    ],
    "finalTitle": "Pasa por Bellfort cuando te haga falta.",
    "finalBody": "7640 Bellfort Ave Ste A, Houston, TX 77061"
  },
  "en": {
    "metaTitle": "Hispanic Walk-in Clinic in Houston - No Appointment",
    "metaDescription": "Walk-in care at a Hispanic clinic in Houston, in Spanish, with affordable pricing, no insurance required. Open Monday to Sunday, 9 AM to 9 PM.",
    "eyebrow": "Bellfort Ave · immediate care",
    "title": "A Bellfort clinic that takes you without appointment or insurance",
    "subtitle": "You come straight to Clínica Hispana Nueva Salud. We're here Monday to Sunday from 9 AM to 9 PM and the visit is in Spanish, with the price made clear from the start.",
    "call": "Call now",
    "directions": "Get directions",
    "benefitsTitle": "Reasons to stop by today",
    "benefits": [
      {
        "title": "No time slot",
        "body": "Come straight from work or home."
      },
      {
        "title": "Insurance optional",
        "body": "Lacking insurance doesn't leave you out."
      },
      {
        "title": "Clear explanations",
        "body": "In Spanish and without jargon."
      },
      {
        "title": "Open daily",
        "body": "Monday to Sunday from 9 AM to 9 PM."
      }
    ],
    "stepsTitle": "From entrance to exit",
    "steps": [
      {
        "n": "1",
        "title": "You arrive",
        "body": "Tell the front desk why you came."
      },
      {
        "n": "2",
        "title": "You're examined",
        "body": "The medical team checks you and decides whether tests are needed."
      },
      {
        "n": "3",
        "title": "You get guidance",
        "body": "You receive treatment and instructions to follow at home."
      }
    ],
    "faqTitle": "Frequently asked questions",
    "faqs": [
      {
        "question": "Is an appointment mandatory?",
        "answer": "It isn't. You may come in Monday to Sunday from 9 AM to 9 PM."
      },
      {
        "question": "Do you take people without insurance?",
        "answer": "Yes, daily. You only cover the cost of your visit."
      },
      {
        "question": "What can I get done in a walk-in visit?",
        "answer": "General visits, lab tests, infections, allergies, chronic condition follow-up and more."
      }
    ],
    "finalTitle": "Stop by Bellfort whenever you need it.",
    "finalBody": "7640 Bellfort Ave Ste A, Houston, TX 77061"
  }
} as const;

const BENEFIT_ICONS = [DoorOpen, Wallet, HeartHandshake, Clock];

async function metadataBase({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "es"];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates("/walk-in", locale as Locale),
  };
}

export default async function WalkInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = locale as Locale;
  const c = COPY[loc === "en" ? "en" : "es"];

  return (
    <>
      {/* Referencia a la clínica; el nodo completo vive en la home (B0.14). */}
      <JsonLdClinicRef locale={locale as Locale} />
      <JsonLdBreadcrumb
        items={[
          { name: "Home", url: absoluteUrl("/", loc) },
          { name: c.eyebrow, url: absoluteUrl("/walk-in", loc) },
        ]}
      />
      <JsonLdFaqPage
        faqs={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-blue-primary via-blue-dark to-blue-deep py-10 text-sky-bg sm:py-20 lg:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-16 h-96 w-96 rounded-full bg-radial from-teal/15 to-transparent to-70%"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          {/* Sin <Reveal>: es lo primero que se ve y la animación lo dejaba
              invisible hasta hidratar, retrasando el LCP. */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-light">
              {c.eyebrow}
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sky-bg/85">
              {c.subtitle}
            </p>
            <div
              data-hero-cta
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "gold", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {/* En escritorio no se puede tocar para llamar: se ve el número. */}
                <span className="sm:hidden">{c.call}</span>
                <span className="hidden sm:inline">
                  {c.call} · {CONTACT_INFO.phoneDisplay}
                </span>
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaButton({ variant: "white", size: "lg" }))}
              >
                <Navigation className="h-5 w-5" />
                {c.directions}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-linear-to-b from-cloud to-sky-bg pt-12 pb-20 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.benefitsTitle}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="h-full rounded-3xl border border-blue-light bg-white p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-bg text-blue-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-slate-dark">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-linear-to-b from-sky-bg to-cloud py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.stepsTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative h-full rounded-3xl border border-blue-light bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-primary font-heading text-lg font-extrabold text-white">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-dark">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-linear-to-b from-cloud to-sky-bg py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.faqTitle}
          </h2>
          <div className="mt-8 rounded-3xl border border-blue-light bg-white px-6 py-2 shadow-sm">
            <FaqAccordion
              items={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-linear-to-b from-sky-bg to-blue-deep py-16 text-center">
        <div className="mx-auto max-w-3xl rounded-4xl bg-linear-to-br from-blue-deep via-blue-dark to-blue-deep px-6 py-12 text-sky-bg shadow-2xl shadow-blue-deep/20 sm:px-10">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
            {c.finalTitle}
          </h2>
          <p className="mt-3 text-sky-bg/80">{c.finalBody}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className={cn(ctaButton({ variant: "gold", size: "lg" }))}
            >
              <Phone className="h-5 w-5" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <Link
              href="/services"
              className={cn(ctaButton({ variant: "white", size: "lg" }))}
            >
              {loc === "en" ? "View services" : "Ver servicios"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale } = await props.params;
  return metaUnica(await metadataBase(props), "pagina", locale, "walk-in");
}
