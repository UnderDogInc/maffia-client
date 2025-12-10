import CityImage from "@/app/assets/images/roles/city.png";
import DetectiveImage from "@/app/assets/images/roles/detective.png";
import DocImage from "@/app/assets/images/roles/doc.png";
import MaffiaImage from "@/app/assets/images/roles/maffia.png";

export const ROLE_IMAGES: Record<string, string> = {
  city: CityImage,
  detective: DetectiveImage,
  doc: DocImage,
  maffia: MaffiaImage,
};

export const ROLE_MAPPING: Record<string, { min: number; max: number }> = {
  maffia: { min: 1, max: 5 },
  detective: { min: 0, max: 1 },
  doc: { min: 0, max: 1 },
  city: { min: 0, max: 12 },
};

