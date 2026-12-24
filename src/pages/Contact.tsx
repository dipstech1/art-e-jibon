import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSeo } from "../lib/seo";
import { services } from "../data/services";
import { siteConfig } from "../config/site";
import { hasWhatsApp, waLink } from "../lib/whatsapp";
import { WhatsAppIcon, YouTubeIcon, InstagramIcon, FacebookIcon } from "../components/SocialIcons";
type Errors = Partial<Record<"name" | "phone" | "service" | "message", string>>;
export default function Contact() {
  useSeo("Contact & Booking | Art-e-jibon, Andul, Howrah", "Enquire or request a booking with Art-e-jibon in Andul, Howrah via WhatsApp.", "/contact");
  const [params] = useSearchParams();
  const [v, setV] = useState({ name: "", phone: "", service: params.get("service") && services.some((s) => s.id === params.get("service")) ? params.get("service")! : "", message: "" });
  const [errors, setErrors] = useState<Errors>({}); const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const wa = () => { const s = services.find((x) => x.id === v.service); return waLink(`${s?.message ?? "Hello Art-e-jibon!"}\n\nName: ${v.name}\nPhone: ${v.phone}\n${v.message}`); };
  const validate = () => { const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^\+?[\d\s-]{8,15}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number (8–15 digits).";
    if (!v.service) e.service = "Please choose a service.";
    if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    setErrors(e); return Object.keys(e).length === 0; };
  const submit = async (ev: FormEvent) => { ev.preventDefault(); if (!validate() || !siteConfig.formEndpoint) return;
    setStatus("sending");
    try { const r = await fetch(siteConfig.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) }); setStatus(r.ok ? "sent" : "failed"); } catch { setStatus("failed"); } };
  const f = "w-full border border-terracotta/60 bg-white/60 px-4 py-3 focus:border-burgundy";
  const valid = Object.keys(errors).length === 0;
  const link = wa();
  return (<section className="relative overflow-hidden bg-[linear-gradient(135deg,#394C3D_0%,#667A55_100%)] text-ivory">
    <div className="absolute -right-20 -bottom-24 h-64 w-64 rounded-full bg-[#F2C14E]/15" aria-hidden="true" />
    <div className="section relative grid md:grid-cols-12 gap-12">
    <div className="md:col-span-5"><p className="eyebrow !text-[#FFD98A]">Contact & Booking</p><h1 className="text-5xl mt-2 !text-ivory">Let’s talk about your idea</h1>
      <p className="mt-4 text-ivory/85">Location: {siteConfig.location}. Opening hours, prices and a street address will be added once confirmed.</p>
      <div className="mt-6">
        <p className="text-sm font-medium">Follow Art-e-jibon</p>
        <div className="mt-3 flex flex-wrap gap-3 [&_a]:border-ivory [&_a]:text-ivory [&_a]:hover:border-[#FFD98A] [&_a]:hover:bg-[#FFD98A] [&_a]:hover:text-burgundy">
          <a className="btn btn-ghost inline-flex items-center gap-2" href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer"><YouTubeIcon className="h-5 w-5" />YouTube</a>
          <a className="btn btn-ghost inline-flex items-center gap-2" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon className="h-5 w-5" />Instagram</a>
          <a className="btn btn-ghost inline-flex items-center gap-2" href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon className="h-5 w-5" />Facebook</a>
        </div>
      </div>
      {!hasWhatsApp() && <p id="whatsapp-setup" role="note" className="mt-6 border border-terracotta p-4 text-sm bg-white/50">WhatsApp is not set up yet. The studio phone number has not been added, so WhatsApp buttons cannot open a chat for now.</p>}</div>
    <form noValidate onSubmit={submit} className="md:col-span-7 space-y-5 rounded-[2rem] border border-ivory/30 bg-ivory p-6 text-charcoal md:p-8" aria-describedby="form-note">
      {([["name", "Name", "text"], ["phone", "Phone", "tel"]] as const).map(([k, l, t]) => (<div key={k}><label htmlFor={k} className="text-sm font-medium">{l}</label>
        <input id={k} type={t} className={f} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={!!errors[k]} />{errors[k] && <p className="text-sm text-burgundy mt-1" role="alert">{errors[k]}</p>}</div>))}
      <div><label htmlFor="service" className="text-sm font-medium">Service</label>
        <select id="service" className={f} value={v.service} onChange={(e) => setV({ ...v, service: e.target.value })} aria-invalid={!!errors.service}><option value="">Select a service</option>{services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select>
        {errors.service && <p className="text-sm text-burgundy mt-1" role="alert">{errors.service}</p>}</div>
      <div><label htmlFor="message" className="text-sm font-medium">Message</label><textarea id="message" rows={5} className={f} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} aria-invalid={!!errors.message} />
        {errors.message && <p className="text-sm text-burgundy mt-1" role="alert">{errors.message}</p>}</div>
      <p id="form-note" className="text-sm text-charcoal/75">{siteConfig.formEndpoint ? "Your details are sent to the studio when you submit." : "This form is not connected to a server yet, so it will not send your details. Use “Continue on WhatsApp” to send your enquiry."}</p>
      <div className="flex flex-wrap gap-3">
        {siteConfig.formEndpoint && <button className="btn btn-primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>}
        {hasWhatsApp() ? <a className={`btn inline-flex items-center gap-2 ${siteConfig.formEndpoint ? "btn-ghost" : "btn-primary"}`} href={link ?? "#"} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (!validate()) e.preventDefault(); }}><WhatsAppIcon />Continue on WhatsApp</a>
          : <button type="button" className="btn btn-primary" onClick={validate}>Check my details</button>}</div>
      {!siteConfig.formEndpoint && !hasWhatsApp() && valid && Object.keys(errors).length === 0 && v.name && <p role="status" className="text-sm">Your details look valid, but nothing has been sent: no form backend or WhatsApp number is configured yet.</p>}
      {status === "sent" && <p role="status" className="border border-sage p-4 text-sage">Thank you. Your enquiry has been sent.</p>}
      {status === "failed" && <p role="alert" className="border border-burgundy p-4 text-burgundy">Sorry, something went wrong and your enquiry was not sent. Please try again or use WhatsApp.</p>}
    </form></div></section>);
}
