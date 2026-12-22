import travelPhoto from "@/assets/photo-travel.jpg";
import logisticsPhoto from "@/assets/photo-logistics.jpg";
import financePhoto from "@/assets/photo-finance.jpg";
import telecomPhoto from "@/assets/photo-telecom.jpg";
import recruitmentPhoto from "@/assets/photo-recruitment.jpg";
import travelArt from "@/assets/art-travel.jpg";
import logisticsArt from "@/assets/art-logistics.jpg";
import financeArt from "@/assets/art-finance.jpg";
import telecomArt from "@/assets/art-telecom.jpg";
import recruitmentArt from "@/assets/art-recruitment.jpg";
import logo0 from "@/assets/partner-iata.png";
import logo1 from "@/assets/partner-rwandair.png";
import logo2 from "@/assets/partner-kenya-airways.png";
import logo3 from "@/assets/partner-brussels-airlines.png";
import logo4 from "@/assets/partner-ethiopian-airlines.png";
import logo5 from "@/assets/partner-air-tanzania.png";
import ecoCashLogo from "@/assets/bank-ecocash.png";
import ibbLogo from "@/assets/bank-ibb-mobile-plus.png";
import bcbLogo from "@/assets/bank-bcb.png";
import bancobuLogo from "@/assets/bank-bancobu-enoti.png";
import helaLogo from "@/assets/bank-hela.png";
import xpressPointLogo from "@/assets/bank-xpress-point.png";
import finBankLogo from "@/assets/bank-finbank.png";
import crdbLogo from "@/assets/bank-crdb.svg";
import kcbLogo from "@/assets/bank-kcb.png";
import niAkaravyoLogo from "@/assets/bank-ni-akaravyo.jpg";
import bankEcocash from "@/assets/bank-ecocash.png";
import bankIbb from "@/assets/bank-ibb-mobile-plus.png";
import bankBcb from "@/assets/bank-bcb.png";
import bankEnoti from "@/assets/bank-bancobu-enoti.png";
import bankLumicash from "@/assets/bank-lumicash.png";
import bankHela from "@/assets/bank-hela.png";
import bankXpress from "@/assets/bank-xpress-point.png";
import bankFinbank from "@/assets/bank-finbank.png";
import bankCrdb from "@/assets/bank-crdb.svg";
import bankKcb from "@/assets/bank-kcb.png";
import bankAkaravyo from "@/assets/bank-ni-akaravyo.jpg";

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
  { key: "travel", slug: "tours-travel", no: "01", color: "var(--route-travel)", photo: travelPhoto, art: travelArt },
  { key: "logistics", slug: "logistics", no: "02", color: "var(--route-logistics)", photo: logisticsPhoto, art: logisticsArt },
  { key: "finance", slug: "financial-services", no: "03", color: "var(--route-finance)", photo: financePhoto, art: financeArt },
  { key: "telecom", slug: "telecommunications", no: "04", color: "var(--route-telecom)", photo: telecomPhoto, art: telecomArt },
  { key: "recruitment", slug: "recruitment", no: "05", color: "var(--route-recruitment)", photo: recruitmentPhoto, art: recruitmentArt },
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
  city: "Bujumbura, Burundi",
  maps: "https://maps.app.goo.gl/MwpmmkPJB3cphrD68",
  instagram: "https://www.instagram.com/sinapicompany/",
  facebook: "https://www.facebook.com/sinapicompany/",
} as const;

/** Travel partners with the logos shown on SINAPI's current website (logos displayed at SINAPI's request). */
export const PARTNERS = [
  { name: "IATA", logo: logo0, width: 234, height: 137 },
  { name: "RwandAir", logo: logo1, width: 440, height: 114 },
  { name: "Kenya Airways", logo: logo2, width: 418, height: 120 },
  { name: "Brussels Airlines", logo: logo3, width: 301, height: 167 },
  { name: "Ethiopian Airlines", logo: logo4, width: 347, height: 145 },
  { name: "Air Tanzania", logo: logo5, width: 390, height: 120 },
] as const;

/** Banks and mobile-money services SINAPI serves as an agent (list supplied by SINAPI, Dec 2026), with each one's own logo. */
export const BANKS = [
  { name: "EcoCash", logo: bankEcocash, width: 640, height: 183 },
  { name: "IBB Mobile+", logo: bankIbb, width: 304, height: 224 },
  { name: "BCB", logo: bankBcb, width: 360, height: 352 },
  { name: "Bancobu eNoti", logo: bankEnoti, width: 527, height: 215 },
  { name: "Lumicash", logo: bankLumicash, width: 512, height: 376 },
  { name: "Helá Credit Union", logo: bankHela, width: 640, height: 283 },
  { name: "Xpress Point", logo: bankXpress, width: 181, height: 105 },
  { name: "FinBank", logo: bankFinbank, width: 259, height: 150 },
  { name: "CRDB Bank", logo: bankCrdb, width: 341, height: 130 },
  { name: "KCB", logo: bankKcb, width: 406, height: 194 },
  { name: "Ni Akaravyo", logo: bankAkaravyo, width: 225, height: 101 },
] as const;
