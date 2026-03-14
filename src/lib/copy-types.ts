export type BusinessType = "salon" | "cafe" | "clinic" | "coaching" | "agency" | "freelancer" | "restaurant" | "gym" | "other";

export type ToneType = "friendly" | "professional" | "confident";

export interface BusinessInput {
  businessName: string;
  businessType: BusinessType;
  location: string;
  targetCustomers: string;
  keyServices: string;
  uniqueSellingPoints: string;
  tone: ToneType;
}

export interface GeneratedCopy {
  headline: string;
  subheadline: string;
  introParagraph: string;
  trustElements: string;
  services: ServiceCopy[];
  ctas: string[];
}

export interface ServiceCopy {
  title: string;
  description: string;
  benefits: string;
  whyChoose: string;
}

export interface CopyProject {
  id: string;
  input: BusinessInput;
  copy: GeneratedCopy | null;
  status: "draft" | "generating" | "complete";
  createdAt: string;
  updatedAt: string;
}

export const BUSINESS_TYPES: { value: BusinessType; label: string; tone: ToneType }[] = [
  { value: "salon", label: "Salon / Spa", tone: "friendly" },
  { value: "cafe", label: "Cafe / Restaurant", tone: "friendly" },
  { value: "clinic", label: "Clinic / Hospital", tone: "professional" },
  { value: "coaching", label: "Coaching Center", tone: "professional" },
  { value: "agency", label: "Agency", tone: "professional" },
  { value: "freelancer", label: "Freelancer", tone: "confident" },
  { value: "restaurant", label: "Restaurant / Bar", tone: "friendly" },
  { value: "gym", label: "Gym / Fitness", tone: "confident" },
  { value: "other", label: "Other", tone: "confident" },
];

export function getToneForType(type: BusinessType): ToneType {
  return BUSINESS_TYPES.find((t) => t.value === type)?.tone ?? "confident";
}
