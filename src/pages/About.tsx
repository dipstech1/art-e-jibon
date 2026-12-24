import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";
import { siteConfig } from "../config/site";
export default function About() {
  useSeo("About Art-e-jibon | Art Studio in Andul, Howrah", "Learn about Art-e-jibon, a creative art studio in Andul, Howrah, West Bengal.", "/about");
  return (<section className="relative overflow-hidden">
    <div className="absolute right-0 top-0 h-48 w-48 rounded-bl-[100px] bg-[#F2C14E]/20" aria-hidden="true" />
    <div className="section relative grid md:grid-cols-12 gap-10">
    <div className="md:col-span-7"><p className="eyebrow">Our story</p><h1 className="text-5xl md:text-6xl mt-2">Where art meets life</h1>
      <p className="mt-6 text-lg text-charcoal/80">Art-e-jibon is an art studio based in Andul, Howrah, West Bengal. We make original paintings, hand-painted fabric and kurta designs, mehendi, wedding artwork and handmade products, and we teach art.</p>
      <Link to="/contact" className="btn btn-primary mt-8">Contact & Booking</Link></div>
    <aside className="md:col-span-5 rounded-[2rem] border border-[#E7A94B]/50 p-8 bg-[#FFF7E8] self-start shadow-sm"><img src={siteConfig.logo} alt="Art-e-jibon logo" width={96} height={96} className="h-24 w-24 object-contain mix-blend-multiply" /><p className="mt-4 font-medium">{siteConfig.location}</p><p className="mt-2 text-sm text-charcoal/70">Creative work made with care, imagination and a personal touch.</p></aside></div>
  </section>);
}
