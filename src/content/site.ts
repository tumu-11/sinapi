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
import logo0 from "@/assets/partner-iata.png.asset.json";
import logo1 from "@/assets/partner-rwandair.png.asset.json";
import logo2 from "@/assets/partner-kenya-airways.png.asset.json";
import logo3 from "@/assets/partner-brussels-airlines.png.asset.json";
import logo4 from "@/assets/partner-ethiopian-airlines.png.asset.json";
import logo5 from "@/assets/partner-air-tanzania.png.asset.json";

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

/** Travel partners with the logos shown on SINAPI's current website (logos displayed at SINAPI's request). */
export const PARTNERS = [
  { name: "IATA", logo: logo0.url, width: 234, height: 137 },
  { name: "RwandAir", logo: logo1.url, width: 440, height: 114 },
  { name: "Kenya Airways", logo: logo2.url, width: 418, height: 120 },
  { name: "Brussels Airlines", logo: logo3.url, width: 301, height: 167 },
  { name: "Ethiopian Airlines", logo: logo4.url, width: 347, height: 145 },
  { name: "Air Tanzania", logo: logo5.url, width: 390, height: 120 },
] as const;

/** Banks and mobile-money services SINAPI serves as an agent (supplied by SINAPI, Dec 2026). */
export const BANKS = [
  "EcoCash",
  "IBB Mobile+",
  "BCB",
  "Bancobu eNoti",
  "Lumicash",
  "Helá Credit Union",
  "Xpress Point",
  "FinBank",
  "CRDB Bank",
  "KCB",
  "Ni Akaravyo",
] as const;
