import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/animations/reveal";
import { BlogCard } from "@/components/blog/blog-card";
import { FaqSection } from "@/components/sections/faq-section";
import {
  JsonLdBreadcrumb,
  JsonLdClinicRef,
  JsonLdCollectionPage,
} from "@/components/seo/json-ld";
import { HOME_FAQS } from "@/lib/home-faqs";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl, buildAlternates } from "@/lib/seo";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types";

import { metaUnica } from "@/lib/meta-unica";
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

async function metadataBase({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BlogPage" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: buildAlternates("/blog", locale as Locale),
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = (await getLocale()) as Locale;
  const t = await getTranslations("BlogPage");
  const posts = getAllPosts(loc);

  return (
    <>
      {/* Referencia a la clínica; el nodo completo vive en la home (B0.14). */}
      <JsonLdClinicRef locale={locale as Locale} />
      <JsonLdBreadcrumb
        items={[
          { name: "Home", url: absoluteUrl("/", loc) },
          { name: t("title"), url: absoluteUrl("/blog", loc) },
        ]}
      />
      <JsonLdCollectionPage
        name={t("title")}
        description={t("subtitle")}
        url={absoluteUrl("/blog", loc)}
        items={posts.map((p) => ({
          name: p.title,
          url: absoluteUrl(`/blog/${p.slug}`, loc),
        }))}
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-cloud to-sky-bg py-8 sm:py-16 lg:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-16 h-80 w-80 rounded-full bg-radial from-blue-soft/15 to-transparent to-70%"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Sin <Reveal>: es lo primero que se ve y la animación lo dejaba
              invisible hasta hidratar, retrasando el LCP. */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-deep">
              Clínica Hispana Nueva Salud
            </p>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-dark sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-primary">
              {t("subtitle")}
            </p>
            <div className="mt-5 h-0.5 w-24 rounded-full bg-gradient-to-r from-blue-primary to-teal" />
          </div>
        </div>
      </section>

      <section className="bg-cloud pt-8 pb-14 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* h2 solo para lectores de pantalla: las tarjetas usan h3 y sin él
              la jerarquía saltaba de h1 a h3. */}
          <h2 className="sr-only">
            {locale === "en" ? "All articles" : "Todos los artículos"}
          </h2>
          {posts.length === 0 ? (
            <p className="text-center text-slate-muted">{t("empty")}</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* La primera tarjeta se ve sin bajar: sin animación */}
              {posts.map((post, i) =>
                i === 0 ? (
                  <div key={post.slug}>
                    <BlogCard post={post} className="h-full" eager />
                  </div>
                ) : (
                  <Reveal key={post.slug} delay={(i % 3) * 70}>
                    <BlogCard post={post} className="h-full" />
                  </Reveal>
                ),
              )}
            </div>
          )}
        </div>
      </section>

      <FaqSection items={HOME_FAQS} withSchema={false} className="bg-sky-bg" />
    </>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale } = await props.params;
  return metaUnica(await metadataBase(props), "pagina", locale, "blog");
}
