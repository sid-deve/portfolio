import { Github, Instagram, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";

export const CONTACT_EMAIL = "sidkyad683@gmail.com";
export const CONTACT_PHONE = "+919129606388";
export const WHATSAPP_URL = "https://wa.me/918808841721";

export const PROFILE_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/siddhartha4126", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/sid-deve", icon: Github },
  { label: "Instagram", href: "https://instagram.com/next__gen_developer", icon: Instagram },
  { label: "WhatsApp", href: WHATSAPP_URL, icon: MessageCircle },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
  { label: "Call", href: `tel:${CONTACT_PHONE}`, icon: Phone },
] as const;
