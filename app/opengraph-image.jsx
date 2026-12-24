import { socialImage } from "./components/SocialImage";
import { site } from "../lib/site.mjs";

export const alt = "Wessel Peckelsen";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

export default function Image() {
  return socialImage(site.name);
}
