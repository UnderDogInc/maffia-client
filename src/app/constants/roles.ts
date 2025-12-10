import { IRole } from "@/shared/components/RoleCard/interfaces";
import CityImage from "@/app/assets/images/roles/city.png";
import DetectiveImage from "@/app/assets/images/roles/detective.png";
import DocImage from "@/app/assets/images/roles/doc.png";
import MaffiaImage from "@/app/assets/images/roles/maffia.png";

export const rolesCards: IRole[] = [
  {
    image: CityImage,
    slug: "city",
    label: "Мирный",
  },
  {
    image: DetectiveImage,
    slug: "detective",
    label: "Детектив",
  },
  {
    image: DocImage,
    slug: "doc",
    label: "Доктор",
  },
  {
    image: MaffiaImage,
    slug: "maffia",
    label: "Мафия",
  },
];
