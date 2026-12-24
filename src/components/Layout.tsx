import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { siteConfig } from "../config/site";
import WhatsAppButton from "./WhatsAppButton";
import { YouTubeIcon, InstagramIcon, FacebookIcon } from "./SocialIcons";
const links = [["/", "Home"], ["/gallery", "Art Gallery"], ["/art-classes", "Art Classes"], ["/fabric-art", "Fabric Art"], ["/mehendi-wedding-art", "Mehendi & Wedding"], ["/about", "About"], ["/contact", "Contact & Booking"]];
export default function Layout() {
  const [open, setOpen] = useState(false); const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  const nl = ({ isActive }: { isActive: boolean }) => `text-sm tracking-wide py-1 border-b ${isActive ? "border-terracotta text-burgundy" : "border-transparent hover:text-burgundy"}`;
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-ivory">Skip to content</a>
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur border-b border-terracotta/30">
      <div className="mx-auto max-w-6xl px-5 h-24 flex items-center justify-between">
        <Link to="/" aria-label="Art-e-jibon home">
          <img
            src={siteConfig.logo}
            alt="Art-e-jibon logo"
            width={160}
            height={96}
            className="h-24 w-40 object-contain mix-blend-multiply"
          />
        </Link>
        <nav className="hidden lg:flex gap-6" aria-label="Main">{links.map(([to, t]) => <NavLink key={to} to={to} end={to === "/"} className={nl}>{t}</NavLink>)}</nav>
        <button className="lg:hidden btn btn-ghost !py-2" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      {open && <nav id="mnav" className="lg:hidden px-5 pb-5 flex flex-col gap-3 border-t border-terracotta/30 pt-4" aria-label="Mobile">
        {links.map(([to, t]) => <NavLink key={to} to={to} end={to === "/"} className={nl}>{t}</NavLink>)}</nav>}
    </header>
    <main id="main"><Outlet /></main>
    <footer className="bg-sage text-ivory">
      <div className="mx-auto max-w-6xl px-5 py-14 grid gap-10 md:grid-cols-3">
        <div><img src={siteConfig.logo} alt="Art-e-jibon logo" width={64} height={64} className="h-14 w-14 object-contain rounded bg-ivory p-1" />
          <p className="font-display text-2xl mt-4 italic">{siteConfig.tagline}</p><p className="text-sm opacity-80 mt-2">Art studio serving Andul and Howrah, West Bengal.</p></div>
        <div><h3 className="!text-terracotta text-xl mb-3">Explore</h3><ul className="space-y-1 text-sm">{links.map(([to, t]) => <li key={to}><Link className="hover:text-terracotta" to={to}>{t}</Link></li>)}</ul></div>
        <div><h3 className="!text-terracotta text-xl mb-3">Enquire</h3><p className="text-sm opacity-80 mb-4">{siteConfig.location}</p>
          <div className="[&_a]:bg-ivory [&_a]:text-sage [&_a]:border-ivory"><WhatsAppButton /></div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <a className="inline-flex items-center gap-1.5 hover:text-terracotta" href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer"><YouTubeIcon className="h-4 w-4" />YouTube</a>
            <a className="inline-flex items-center gap-1.5 hover:text-terracotta" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon className="h-4 w-4" />Instagram</a>
            <a className="inline-flex items-center gap-1.5 hover:text-terracotta" href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon className="h-4 w-4" />Facebook</a>
          </div></div>
      </div>
      <p className="text-center text-xs opacity-70 pb-6">© {new Date().getFullYear()} Art-e-jibon. All artwork is original unless labelled otherwise.</p>
    </footer>
  </>);
}
