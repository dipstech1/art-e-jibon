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
  const [advertisementPage, setAdvertisementPage] = useState(0);
  const advertisementPageCount = Math.ceil(advertisements.length / 3);
  useEffect(() => {
    if (advertisementPageCount <= 1) return;
    const timer = window.setInterval(() => {
      setAdvertisementPage((current) => (current + 1) % advertisementPageCount);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [advertisementPageCount]);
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
    <section className="mx-auto max-w-6xl px-5 pt-16 pb-20 md:pt-28 md:pb-28 grid md:grid-cols-12 gap-10 items-center">
      <div className="md:col-span-7">
        <p className="eyebrow">Art studio · Andul, Howrah</p>
        <h1 className="text-6xl md:text-8xl mt-4 italic">{siteConfig.tagline}</h1>
        <p className="mt-6 max-w-xl text-lg text-charcoal/80">Original artwork and creative experiences, from hand-painted fabric and custom kurta designs to mehendi, wedding art and classes for every age.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/gallery" className="btn btn-primary">Explore Our Art</Link><WhatsAppButton variant="ghost" message={generalMessage} /></div>
      </div>
      <div className="md:col-span-5"><div className="aspect-[4/5] border border-terracotta/50 p-3"><div className="h-full"><ImageOrPlaceholder large item={{ ...featured[0], title: "Hero artwork" }} /></div></div></div>
    </section>
    <section className="bg-white/40"><div className="section"><p className="eyebrow">Featured original artwork</p><h2 className="text-4xl md:text-5xl mt-2">From the studio</h2>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">{featured.map((f) => <figure key={f.id}><div style={{ aspectRatio: f.ratio }}><ImageOrPlaceholder item={f} /></div></figure>)}</div>
      <Link to="/gallery" className="btn btn-ghost mt-8">View full gallery</Link></div></section>
    <section className="section"><p className="eyebrow">What we offer</p><h2 className="text-4xl md:text-5xl mt-2">Services</h2>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-terracotta/40 border border-terracotta/40">
        {services.map((s) => <Link key={s.id} to={s.to} className="bg-ivory p-7 hover:bg-white transition-colors"><h3 className="text-2xl">{s.title}</h3><p className="text-sm text-charcoal/75 mt-2">{s.blurb}</p><span className="text-sm text-terracotta mt-4 inline-block">Learn more →</span></Link>)}</div></section>
    <section className="bg-burgundy text-ivory"><div className="section grid md:grid-cols-2 gap-10 items-center">
      <div><p className="eyebrow">About Art-e-jibon</p><h2 className="!text-ivory text-4xl md:text-5xl mt-2">Art woven into everyday life</h2></div>
      <div><p className="opacity-90">Art-e-jibon is a creative studio in Andul, Howrah, where each piece is made by hand and every project begins with a conversation.</p><Link to="/about" className="btn mt-6 border-ivory text-ivory hover:bg-ivory hover:text-burgundy">Our story</Link></div></div></section>
    <section className="section"><p className="eyebrow">Art Class Highlights</p><h2 className="text-4xl md:text-5xl mt-2">Opportunities for every young artist</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-px bg-terracotta/40 border border-terracotta/40">
        <div className="bg-ivory p-7"><p className="text-sm font-semibold text-terracotta">01 · Professional Art Examination</p><p className="mt-3 text-charcoal/80">Students can take professional art examinations, with all arrangements handled by us. Every winner receives a medal.</p></div>
        <div className="bg-ivory p-7"><p className="text-sm font-semibold text-terracotta">02 · Art Exhibition</p><p className="mt-3 text-charcoal/80">Every student gets the opportunity to participate in art exhibitions and share their work with a wider audience.</p></div>
      </div></section>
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
