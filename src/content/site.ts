import travelPhoto from "@/assets/photo-travel.jpg.asset.json";
import logisticsPhoto from "@/assets/photo-logistics.jpg.asset.json";
import financePhoto from "@/assets/photo-finance.jpg.asset.json";
import telecomPhoto from "@/assets/photo-telecom.jpg.asset.json";
import recruitmentPhoto from "@/assets/photo-recruitment.jpg.asset.json";
import travelArt from "@/assets/art-travel.jpg.asset.json";
import logisticsArt from "@/assets/art-logistics.jpg.asset.json";
import financeArt from "@/assets/art-finance.jpg.asset.json";
import telecomArt from "@/assets/art-telecom.jpg.asset.json";
import recruitmentArt from "@/assets/art-recruitment.jpg.asset.json";

export type Lang = "en" | "fr";
export type ServiceKey = "travel" | "logistics" | "finance" | "telecom" | "recruitment";

export const SERVICE_KEYS = ["travel", "logistics", "finance", "telecom", "recruitment"] as const;

export interface ServiceMeta {
  key: ServiceKey;
  slug: string;
  no: string;
  color: string;
  /** SINAPI's own photo. */
  photo: string;
  /** Illustrative still life in the route colour. */
  art: string;
}

export const SERVICES: readonly ServiceMeta[] = [
  { key: "travel", slug: "tours-travel", no: "01", color: "var(--route-travel)", photo: travelPhoto.url, art: travelArt.url },
  { key: "logistics", slug: "logistics", no: "02", color: "var(--route-logistics)", photo: logisticsPhoto.url, art: logisticsArt.url },
  { key: "finance", slug: "financial-services", no: "03", color: "var(--route-finance)", photo: financePhoto.url, art: financeArt.url },
  { key: "telecom", slug: "telecommunications", no: "04", color: "var(--route-telecom)", photo: telecomPhoto.url, art: telecomArt.url },
  { key: "recruitment", slug: "recruitment", no: "05", color: "var(--route-recruitment)", photo: recruitmentPhoto.url, art: recruitmentArt.url },
];

export function serviceBySlug(slug: string): ServiceMeta | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
export function serviceByKey(key: ServiceKey): ServiceMeta {
  const found = SERVICES.find((s) => s.key === key);
  if (!found) throw new Error(`Unknown service ${key}`);
  return found;
}
export function isServiceKey(value: unknown): value is ServiceKey {
  return typeof value === "string" && (SERVICE_KEYS as readonly string[]).includes(value);
}

/** Contact details verified on sinapi.global (Nov 2025 artwork and footer). */
export const CONTACT = {
  phone: "+257 62 010 000",
  tel: "tel:+25762010000",
  whatsapp: "https://wa.me/25762010000",
  email: "info@sinapi.global",
  mailto: "mailto:info@sinapi.global",
  address: ["Chaussée du Prince Louis Rwagasore N°38", "En face de NDAMAMA HOUSE"],
  maps: "https://maps.app.goo.gl/MwpmmkPJB3cphrD68",
  instagram: "https://www.instagram.com/sinapicompany/",
  facebook: "https://www.facebook.com/sinapicompany/",
} as const;

/** Names displayed in the partner strip of the current website. Text only: no logos without permission. */
export const PARTNER_NAMES = [
  "IATA",
  "RwandAir",
  "Kenya Airways",
  "Brussels Airlines",
  "Ethiopian Airlines",
  "Air Tanzania",
] as const;
