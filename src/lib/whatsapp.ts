import { site } from "@/data/site";

export function waLink(message = "Hi Ritual Pilates! I'd like to book a class.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
