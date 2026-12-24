import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";
import WhatsAppButton from "../components/WhatsAppButton";
import ImageOrPlaceholder from "../components/ImageOrPlaceholder";
import { featured, gallery } from "../data/gallery";
import { services, generalMessage } from "../data/services";
import { siteConfig } from "../config/site";
export default function Home() {
  useSeo("Art-e-jibon | Art Classes, Fabric & Mehendi Art in Andul, Howrah", "Art-e-jibon is an art studio in Andul, Howrah offering art classes, fabric painting, custom kurta painting, mehendi, wedding artwork and handmade products.", "/");
  const advertisements = gallery.filter((item) => item.category === "advertisements");
  const heroCategories = ["paintings", "art-class", "fabric-art", "mehendi", "wedding-art", "handmade-products"] as const;
  const heroItems = heroCategories
    .map((category) => gallery.find((item) => item.category === category && item.src))
    .filter((item): item is typeof gallery[number] => Boolean(item));
  const [advertisementPage, setAdvertisementPage] = useState(0);
  const [heroPage, setHeroPage] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const advertisementPageCount = Math.ceil(advertisements.length / 3);
  const heroPageCount = heroItems.length;
  useEffect(() => {
    if (advertisementPageCount <= 1) return;
    const timer = window.setInterval(() => {
      setAdvertisementPage((current) => (current + 1) % advertisementPageCount);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [advertisementPageCount]);
  useEffect(() => {
    if (heroPageCount <= 1 || heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroPage((current) => (current + 1) % heroPageCount);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [heroPageCount, heroPaused]);
  useEffect(() => {
    heroItems.forEach((item) => {
      if (item.src) {
        const image = new Image();
        image.src = item.src;
      }
    });
  }, []);
  const visibleAdvertisements = Array.from(
    { length: Math.min(3, advertisements.length) },
    (_, index) => advertisements[(advertisementPage * 3 + index) % advertisements.length],
  );
  const showPreviousAdvertisements = () => {
    setAdvertisementPage((current) => (current - 1 + advertisementPageCount) % advertisementPageCount);
  };
  const showNextAdvertisements = () => {
    setAdvertisementPage((current) => (current + 1) % advertisementPageCount);
  };
  return (<>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#773E43_0%,#A45A63_48%,#C68D69_100%)] text-ivory">
      <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border-[32px] border-ivory/10" aria-hidden="true" />
      <div className="absolute -bottom-28 right-[-3rem] h-72 w-72 rounded-full bg-[#F2C14E]/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:grid md:grid-cols-12 md:items-center md:gap-10 md:py-24">
        <div className="md:col-span-7">
          <p className="eyebrow !text-[#FFD98A]">Art studio · Andul, Howrah</p>
          <h1 className="text-6xl md:text-8xl mt-4 italic !text-ivory">{siteConfig.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg text-ivory/90">Original artwork and creative experiences, from joyful art classes and hand-painted fabric to mehendi, wedding art and handmade products.</p>
          <div className="mt-8 flex flex-wrap gap-3 [&_a]:bg-ivory [&_a]:text-burgundy [&_a]:border-ivory"><Link to="/gallery" className="btn btn-primary">Explore Our Art</Link><WhatsAppButton variant="ghost" message={generalMessage} /></div>
        </div>
        {heroItems.length > 0 && <div
          className="md:col-span-5 mt-10 md:mt-0"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onFocus={() => setHeroPaused(true)}
          onBlur={() => setHeroPaused(false)}
        >
          <div className="relative mx-auto max-w-[390px] rotate-2 border-8 border-ivory/95 bg-ivory p-2 shadow-2xl">
            <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
              {heroItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    index === heroPage
                      ? "scale-100 opacity-100 blur-0"
                      : "pointer-events-none scale-105 opacity-0 blur-sm"
                  }`}
                  aria-hidden={index !== heroPage}
                >
                  <ImageOrPlaceholder large item={item} />
                </div>
              ))}
              <div
                key={`progress-${heroPage}`}
                className="absolute bottom-0 left-0 h-1 bg-[#FFD98A] animate-hero-progress"
                aria-hidden="true"
              />
            </div>
          </div>
          {heroPageCount > 1 && <div className="mt-7 flex justify-center gap-2" role="tablist" aria-label="Featured artwork">
            {heroItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-label={`Show ${item.title}`}
                aria-selected={index === heroPage}
                onClick={() => setHeroPage(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === heroPage ? "w-8 bg-[#FFD98A]" : "w-2.5 bg-ivory/60 hover:bg-ivory"
                }`}
              />
            ))}
          </div>}
        </div>}
      </div>
    </section>
    <section className="section"><p className="eyebrow">Featured original artwork</p><h2 className="text-4xl md:text-5xl mt-2">From the studio</h2>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">{featured.map((f, index) => <figure key={f.id} className={`overflow-hidden rounded-2xl border border-terracotta/30 ${index % 2 ? "rotate-1" : "-rotate-1"}`}><div style={{ aspectRatio: f.ratio }}><ImageOrPlaceholder item={f} /></div></figure>)}</div>
      <Link to="/gallery" className="btn btn-ghost mt-8">View full gallery</Link></section>
    <section className="section bg-[#FFF7E8]"><p className="eyebrow">What we offer</p><h2 className="text-4xl md:text-5xl mt-2">Creative services</h2>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, index) => <Link key={s.id} to={s.to} className={`rounded-[2rem] border p-7 transition-transform hover:-translate-y-1 ${index % 2 === 0 ? "border-[#E7A94B]/50 bg-[#FFF7E8]" : "border-[#7E9A68]/50 bg-[#EDF3E7]"}`}><span className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm ${index % 2 === 0 ? "bg-[#F2C14E] text-burgundy" : "bg-sage text-ivory"}`}>{String(index + 1).padStart(2, "0")}</span><h3 className="text-2xl mt-5">{s.title}</h3><p className="text-sm text-charcoal/75 mt-2">{s.blurb}</p><span className="text-sm text-terracotta mt-4 inline-block">Learn more →</span></Link>)}</div></section>
    <section className="bg-burgundy text-ivory"><div className="section grid md:grid-cols-2 gap-10 items-center">
      <div><p className="eyebrow">About Art-e-jibon</p><h2 className="!text-ivory text-4xl md:text-5xl mt-2">Art woven into everyday life</h2></div>
      <div><p className="opacity-90">Art-e-jibon is a creative studio in Andul, Howrah, where each piece is made by hand and every project begins with a conversation.</p><Link to="/about" className="btn mt-6 border-ivory text-ivory hover:bg-ivory hover:text-burgundy">Our story</Link></div></div></section>
    <section className="bg-burgundy text-ivory"><div className="section"><p className="eyebrow !text-[#FFD98A]">Art Class Highlights</p><h2 className="text-4xl md:text-5xl mt-2 !text-ivory">Opportunities for every young artist</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-5">
        <div className="rounded-[2rem] border border-ivory/30 bg-[#F2C14E] p-7 text-charcoal md:p-9"><p className="text-sm font-bold uppercase tracking-[0.15em] text-burgundy">01 · Professional Art Examination</p><p className="mt-4 text-charcoal/85">Students can take professional art examinations, with all arrangements handled by us. Every winner receives a medal.</p></div>
        <div className="rounded-[2rem] border border-ivory/30 bg-[#7E9A68] p-7 md:p-9"><p className="text-sm font-bold uppercase tracking-[0.15em] text-[#FFF3C4]">02 · Art Exhibition</p><p className="mt-4 text-ivory/90">Every student gets the opportunity to participate in art exhibitions and share their work with a wider audience.</p></div>
      </div></div></section>
    {advertisements.length > 0 && <section className="section"><p className="eyebrow">Promotional artwork</p><h2 className="text-4xl md:text-5xl mt-2">Advertisements</h2>
      <p className="mt-4 max-w-2xl text-charcoal/75">Custom advertisement designs for social media, promotions and studio campaigns.</p>
      <div className="mt-8" aria-roledescription="carousel" aria-label="Advertisement designs">
        <div key={advertisementPage} className="grid grid-cols-3 gap-2 sm:gap-4 animate-advertisement-slide-fade">
        {visibleAdvertisements.map((item) => (
          <figure key={item.id}>
            <div style={{ aspectRatio: item.ratio }} className="overflow-hidden border border-terracotta/40 bg-white/40">
              <ImageOrPlaceholder item={item} />
            </div>
            <figcaption className="mt-2 text-sm text-charcoal/80">{item.title}</figcaption>
          </figure>
        ))}
        </div>
        {advertisementPageCount > 1 && <div className="mt-5 flex items-center justify-center gap-4">
          <button type="button" className="btn btn-ghost !px-4 !py-2" onClick={showPreviousAdvertisements} aria-label="Previous advertisements">←</button>
          <span className="text-sm text-charcoal/75" aria-live="polite">{advertisementPage + 1} / {advertisementPageCount}</span>
          <button type="button" className="btn btn-ghost !px-4 !py-2" onClick={showNextAdvertisements} aria-label="Next advertisements">→</button>
        </div>}
      </div></section>}
    <section className="bg-sage text-ivory text-center"><div className="section"><h2 className="!text-ivory text-4xl md:text-5xl">Let’s create something together</h2>
      <p className="mt-4 opacity-90">Message us on WhatsApp to enquire or request a booking.</p><div className="mt-8 flex justify-center gap-3 flex-wrap [&_a]:bg-ivory [&_a]:text-sage [&_a]:border-ivory"><WhatsAppButton /><Link to="/contact" className="btn !bg-transparent !text-ivory">Contact & Booking</Link></div></div></section>
  </>);
}
