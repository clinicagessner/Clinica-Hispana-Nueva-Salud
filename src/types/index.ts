import type { Locale } from "@/i18n/config";

export type { Locale };

export type ServiceCategory =
  | "medicina-general"
  | "salud-mujer"
  | "examenes"
  | "laboratorio"
  | "tratamientos";

/**
 * Servicio médico. Campos bilingües: el español es la base y cada campo
 * tiene su variante `*En`. La localización se resuelve con
 * `getLocalizedService` (fallback a español si falta el inglés).
 */
export interface Service {
  slug: string;
  order: number;
  category: ServiceCategory;
  /** Nombre de icono de lucide-react (PascalCase). */
  icon: string;
  highlighted?: boolean;

  // Español (base)
  title: string;
  /** Título SEO corto para <title> (≤60 chars, con Houston + marca). Si falta, se usa `title`. */
  metaTitle?: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  longDescription: string;

  // Inglés
  titleEn: string;
  metaTitleEn?: string;
  shortDescriptionEn: string;
  descriptionEn: string;
  keywordsEn: string[];
  featuresEn: string[];
  longDescriptionEn: string;
}

/** Servicio ya resuelto a un locale concreto. */
export interface LocalizedService {
  slug: string;
  order: number;
  category: ServiceCategory;
  icon: string;
  highlighted: boolean;
  title: string;
  metaTitle: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  longDescription: string;
}

/** DTO ligero para tarjetas (sin longDescription, seguro de serializar al cliente). */
export interface ServiceCardData {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  category: ServiceCategory;
  categoryLabel: string;
  /** Path de la foto de fondo (solo si el servicio ya tiene imagen). */
  image?: string;
}

/**
 * Promoción de la clínica. El precio vive en el flyer (imagen); en texto se
 * usa solo como dato. Campos bilingües: el español es la base y cada campo
 * tiene su variante `*En`. Se resuelve con `getLocalizedPromotion`.
 */
export interface Promotion {
  /** Descriptivo; coincide con el nombre del .webp y el ancla del deep-link. */
  slug: string;
  order: number;
  /** Precio mostrado en el flyer, p.ej. "$69". null si el flyer no lo muestra. */
  price: string | null;

  // Español (base)
  title: string;
  blurb: string;
  includes: string[];
  alt: string;

  // Inglés
  titleEn: string;
  blurbEn: string;
  includesEn: string[];
  altEn: string;
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Botón de WhatsApp del diálogo: número E.164 sin "+", texto prellenado y etiqueta del botón. */
  whatsapp?: { number: string; text: string; label: string; labelEn: string };
}

/** Promoción ya resuelta a un locale concreto. */
export interface LocalizedPromotion {
  slug: string;
  order: number;
  price: string | null;
  title: string;
  blurb: string;
  includes: string[];
  alt: string;
  /** Path del flyer en /images/promotions/<slug>.webp */
  image: string;
  /** Botón de WhatsApp del diálogo (null si la promo no lo lleva). */
  whatsapp: { url: string; label: string } | null;
}

export interface ServiceFaq {
  question: string;
  answer: string;
  questionEn: string;
  answerEn: string;
}

export interface LocalizedFaq {
  question: string;
  answer: string;
}

export interface BlogFrontmatter {
  title: string;
  /** Título del <title> si el del artículo pasa de 60 caracteres. */
  metaTitle?: string;
  description: string;
  date: string;
  /** Fecha (YYYY-MM-DD) de la última actualización sustantiva del contenido.
   *  Solo se rellena cuando cambia el fondo del artículo, no por retoques. */
  updated?: string;
  author: string;
  category: string;
  cover: string;
  coverAlt: string;
  keywords?: string[];
  /** Servicios que trata el post (slugs), además de los que enlaza en el cuerpo. */
  services?: string[];
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string;
  readingMinutes: number;
  /** true si ya existe la imagen de portada en /images/blog/<slug>.webp */
  hasCover: boolean;
}

export interface NavLink {
  key: string;
  href: string;
}
