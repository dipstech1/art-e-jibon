import { useEffect, useState } from "react";
import { useSeo } from "../lib/seo";
import { gallery, categoryLabels, type Category, type GalleryItem } from "../data/gallery";
import ImageOrPlaceholder from "../components/ImageOrPlaceholder";
import WhatsAppButton from "../components/WhatsAppButton";
export default function Gallery() {
  useSeo("Art Gallery | Paintings, Fabric, Mehendi & Wedding Art | Art-e-jibon Howrah", "Browse Art-e-jibon's gallery of paintings, fabric art, kurta designs, mehendi, wedding art, advertisements and handmade products from Andul, Howrah.", "/gallery");
  const [cat, setCat] = useState<Category | "all">("all"); const [open, setOpen] = useState<GalleryItem | null>(null);
  const items = gallery.filter((g) => cat === "all" || g.category === cat);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const chip = (on: boolean) => `px-4 py-2 text-sm border ${on ? "bg-burgundy text-ivory border-burgundy" : "border-terracotta/60 hover:border-burgundy"}`;
  return (<div>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#773E43_0%,#A45A63_52%,#C68D69_100%)] text-ivory">
      <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border-[28px] border-ivory/10" aria-hidden="true" />
      <div className="relative section"><p className="eyebrow !text-[#FFD98A]">Art Gallery</p><h1 className="mt-2 max-w-3xl !text-ivory text-5xl md:text-6xl">Original work, by hand</h1><p className="mt-5 max-w-xl text-lg text-ivory/90">Explore paintings, fabric art, mehendi, wedding artwork, handmade products and memorable achievements.</p></div>
    </section>
    <div className="section">
    <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      <button className={chip(cat === "all")} onClick={() => setCat("all")} aria-pressed={cat === "all"}>All</button>
      {(Object.keys(categoryLabels) as Category[]).map((c) => <button key={c} className={chip(cat === c)} aria-pressed={cat === c} onClick={() => setCat(c)}>{categoryLabels[c]}</button>)}</div>
    <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4">{items.map((g) => (
      <button key={g.id} onClick={() => setOpen(g)} className="mb-4 block w-full break-inside-avoid text-left group" aria-label={`Open ${g.title}`}>
        <div style={{ aspectRatio: g.ratio }} className="overflow-hidden"><ImageOrPlaceholder item={g} /></div>
        <p className="mt-2 text-sm text-charcoal/80">{g.title} <span className="text-terracotta">· {categoryLabels[g.category]}</span></p></button>))}</div>
    {open && <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-4" onClick={() => setOpen(null)}>
      <div className="bg-ivory max-w-xl w-full p-4" onClick={(e) => e.stopPropagation()}>
        <div style={{ aspectRatio: open.ratio }} className="max-h-[70vh] mx-auto"><ImageOrPlaceholder large item={open} /></div>
        <div className="flex items-center justify-between mt-4 gap-3 flex-wrap"><p className="font-display text-xl text-burgundy">{open.title}</p>
          <div className="flex gap-2"><WhatsAppButton label="Enquire about this" message={`Hello Art-e-jibon! I'm interested in "${open.title}" (${categoryLabels[open.category]}).`} /><button className="btn btn-ghost" autoFocus onClick={() => setOpen(null)}>Close</button></div></div></div></div>}
    </div>
  </div>);
}
