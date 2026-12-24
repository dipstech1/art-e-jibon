import { Link } from "react-router-dom";
import { waLink } from "../lib/whatsapp";
import { generalMessage } from "../data/services";
import { WhatsAppIcon } from "./SocialIcons";
export default function WhatsAppButton({ message = generalMessage, service = "general", label = "Enquire on WhatsApp", variant = "primary" }:
  { message?: string; service?: string; label?: string; variant?: "primary" | "ghost" }) {
  const cls = `btn ${variant === "primary" ? "btn-primary" : "btn-ghost"}`;
  const href = waLink(message);
  return href
    ? <a className={`${cls} inline-flex items-center gap-2`} href={href} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{label}</a>
    : <Link className={`${cls} inline-flex items-center gap-2`} to={`/contact?service=${service}`} title="WhatsApp number is not configured yet"><WhatsAppIcon />{label}</Link>;
}
