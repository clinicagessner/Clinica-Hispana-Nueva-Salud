import Image from "next/image";
import { thumb } from "@/lib/image-thumb";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ServiceIcon } from "@/components/shared/service-icon";
import { cn } from "@/lib/utils";
import type { ServiceCardData } from "@/types";

export function ServiceCard({
  service,
  className,
  eager = false,
}: {
  service: ServiceCardData;
  className?: string;
  /** Solo para la tarjeta que se ve sin bajar: carga su foto cuanto antes. */
  eager?: boolean;
}) {
  const t = useTranslations("Common");

  // Variante con foto de fondo + degradado verde + texto abajo.
  if (service.image) {
    return (
      <Link
        href={`/services/${service.slug}`}
        className={cn(
          "group relative flex aspect-4/5 flex-col justify-end overflow-hidden rounded-3xl border border-blue-light shadow-sm shadow-blue-deep/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-primary/15",
          className,
        )}
      >
        <Image
          src={thumb(service.image)}
          alt={service.title}
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-blue-deep via-blue-deep/75 to-blue-deep/10"
        />

        <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
          <ServiceIcon name={service.icon} />
        </span>

        <div className="relative p-6 text-white">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-light">
            {service.categoryLabel}
          </span>
          <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug">
            {service.title}
          </h3>
          <p className="mt-2 text-sm sm:line-clamp-2 leading-relaxed text-sky-bg/85">
            {service.shortDescription}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-light">
            {t("learnMore")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    );
  }

  // Variante con icono (fallback mientras no haya foto).
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-blue-light bg-white p-7 shadow-sm shadow-blue-deep/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-xl hover:shadow-teal/10",
        className,
      )}
    >
      <span className="absolute right-0 top-0 h-12 w-12 rounded-bl-3xl bg-linear-to-br from-teal/20 to-transparent transition-colors group-hover:from-teal/40" />

      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-bg text-teal-deep transition-colors group-hover:bg-teal group-hover:text-white">
        <ServiceIcon name={service.icon} />
      </span>

      <span className="mt-4 text-xs font-semibold uppercase tracking-widest text-teal-deep">
        {service.categoryLabel}
      </span>
      <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-slate-dark">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-muted">
        {service.shortDescription}
      </p>

      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-primary">
        {t("learnMore")}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
