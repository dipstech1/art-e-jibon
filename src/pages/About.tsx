import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";
import { siteConfig } from "../config/site";
export default function About() {
  useSeo("About Art-e-jibon | Art Studio in Andul, Howrah", "Learn about Art-e-jibon, a creative art studio in Andul, Howrah, West Bengal.", "/about");
  return (<div className="section grid md:grid-cols-12 gap-10">
    <div className="md:col-span-7"><p className="eyebrow">About</p><h1 className="text-5xl md:text-6xl mt-2">Where Art Meets Life.</h1>
      <p className="mt-6 text-lg text-charcoal/80">Art-e-jibon is an art studio based in Andul, Howrah, West Bengal. We make original paintings, hand-painted fabric and kurta designs, mehendi, wedding artwork and handmade products, and we teach art.</p>
      <p className="mt-4 text-charcoal/80">Our founder’s story, background and studio photos will be added here. Until then, this page makes no claims about experience, awards or clients.</p>
      <Link to="/contact" className="btn btn-primary mt-8">Contact & Booking</Link></div>
    <aside className="md:col-span-5 border border-terracotta/50 p-8 bg-white/40 self-start"><img src={siteConfig.logo} alt="Art-e-jibon logo" width={96} height={96} className="h-24 w-24 object-contain mix-blend-multiply" /><p className="mt-4 text-sm">{siteConfig.location}</p></aside></div>);
}
