import { useSeo } from "../lib/seo";
import WhatsAppButton from "../components/WhatsAppButton";
import ImageOrPlaceholder from "../components/ImageOrPlaceholder";
import { gallery, type Category } from "../data/gallery";
interface Offer { title: string; text: string; message: string }
function ServicePage({ eyebrow, h1, intro, offers, highlights, cats, seo, path }: { eyebrow: string; h1: string; intro: string; offers: Offer[]; highlights?: Offer[]; cats: Category[]; seo: [string, string]; path: string }) {
  useSeo(seo[0], seo[1], path);
  const examples = gallery.filter((item) => cats.includes(item.category)).slice(0, 6);
  return (<>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#394C3D_0%,#667A55_52%,#C68D69_100%)] text-ivory">
      <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-[32px] border-ivory/10" aria-hidden="true" />
      <div className="absolute -bottom-28 left-8 h-52 w-52 rounded-full bg-[#F2C14E]/15" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:grid md:grid-cols-12 md:items-center md:gap-10 md:py-24">
        <div className="md:col-span-7">
          <p className="eyebrow !text-[#FFD98A]">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl !text-ivory text-5xl md:text-7xl">{h1}</h1>
          <p className="mt-6 max-w-xl text-lg text-ivory/90">{intro}</p>
          <div className="mt-8 [&_a]:bg-ivory [&_a]:text-sage [&_a]:border-ivory"><WhatsAppButton label="Enquire on WhatsApp" message={offers[0].message} /></div>
        </div>
        {examples[0] && <div className="mt-10 md:col-span-5 md:mt-0">
          <div className="-rotate-2 border-8 border-ivory/95 bg-ivory p-2 shadow-2xl">
            <div className="aspect-[4/5] overflow-hidden"><ImageOrPlaceholder large item={examples[0]} /></div>
          </div>
        </div>}
      </div>
    </section>
    <section className="section">
      <p className="eyebrow">Made for you</p>
      <h2 className="mt-2 text-4xl md:text-5xl">Choose your experience</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-5">{offers.map((o, index) => (
        <article key={o.title} className={`rounded-[2rem] border p-7 md:p-9 ${index % 2 === 0 ? "border-[#E7A94B]/50 bg-[#FFF7E8]" : "border-[#7E9A68]/50 bg-[#EDF3E7]"}`}>
          <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full text-xl ${index % 2 === 0 ? "bg-[#F2C14E] text-burgundy" : "bg-sage text-ivory"}`}>{String(index + 1).padStart(2, "0")}</span>
          <h3 className="mt-5 text-3xl">{o.title}</h3><p className="mt-3 text-charcoal/80">{o.text}</p>
          <div className="mt-6"><WhatsAppButton variant="ghost" label={`Enquire about ${o.title}`} message={o.message} /></div>
        </article>))}</div>
    </section>
    {highlights && <section className="bg-burgundy text-ivory"><div className="section"><p className="eyebrow !text-[#FFD98A]">Special opportunities</p><h2 className="mt-2 !text-ivory text-4xl md:text-5xl">More ways to create and shine</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-5">{highlights.map((highlight) => (
        <article key={highlight.title} className="rounded-[2rem] border border-ivory/30 bg-ivory/10 p-7 md:p-9"><h3 className="text-3xl !text-ivory">{highlight.title}</h3><p className="mt-3 text-ivory/85">{highlight.text}</p>
          <div className="mt-6 [&_a]:border-ivory [&_a]:text-ivory [&_a]:hover:bg-ivory [&_a]:hover:text-sage"><WhatsAppButton variant="ghost" label={`Enquire about ${highlight.title}`} message={highlight.message} /></div></article>))}</div></div></section>}
    <section className="section">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">A closer look</p><h2 className="mt-2 text-4xl md:text-5xl">Examples from the studio</h2></div></div>
      {examples.length > 0 ? <div className="mt-8 columns-2 gap-4 md:columns-3">{examples.map((item, index) => (
        <div key={item.id} className={`mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-terracotta/30 ${index % 3 === 1 ? "rotate-1" : ""}`} style={{ aspectRatio: item.ratio }}><ImageOrPlaceholder item={item} /></div>
      ))}</div> : <p className="mt-8 text-charcoal/70">More original work will appear here soon.</p>}
    </section>
  </>);
}
export const ArtClasses = () => {
  useSeo(
    "Art Classes for Children in Andul, Howrah | Art-e-jibon",
    "Creative art classes for children in Andul, Howrah with professional art examination opportunities, medals and student art exhibitions.",
    "/art-classes",
  );
  const artClassImages = gallery.filter((item) => item.category === "art-class").slice(0, 6);
  const beginnerMessage = "Hello Art-e-jibon! I'd like to enquire about beginner art classes for my child.";
  return (<>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#773E43_0%,#A45A63_48%,#C68D69_100%)] text-ivory">
      <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full border-[28px] border-ivory/10" aria-hidden="true" />
      <div className="absolute -bottom-24 right-[-3rem] h-72 w-72 rounded-full bg-[#F2C14E]/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:grid md:grid-cols-12 md:items-center md:gap-10 md:py-24">
        <div className="md:col-span-7">
          <p className="eyebrow !text-[#FFD98A]">Little artists, big imaginations</p>
          <h1 className="mt-3 max-w-3xl !text-ivory text-5xl md:text-7xl">A joyful place to learn, create and shine</h1>
          <p className="mt-6 max-w-xl text-lg text-ivory/90">Friendly guided art classes in Andul, Howrah where children build confidence, explore creativity and discover the joy of making something their own.</p>
          <div className="mt-8 flex flex-wrap gap-3 [&_a]:bg-ivory [&_a]:text-burgundy [&_a]:border-ivory">
            <WhatsAppButton label="Book a class" message={beginnerMessage} />
            <span className="inline-flex items-center rounded-full border border-ivory/40 px-5 py-3 text-sm">For children of every age</span>
          </div>
        </div>
        {artClassImages[0] && <div className="mt-10 md:col-span-5 md:mt-0">
          <div className="rotate-2 border-8 border-ivory/95 bg-ivory p-2 shadow-2xl">
            <div className="aspect-[4/5] overflow-hidden"><ImageOrPlaceholder large item={artClassImages[0]} /></div>
          </div>
        </div>}
      </div>
    </section>

    <section className="section">
      <p className="eyebrow">Learning with confidence</p>
      <h2 className="mt-2 text-4xl md:text-5xl">Create, practise and grow</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <article className="rounded-[2rem] border border-[#E7A94B]/50 bg-[#FFF7E8] p-7 md:p-9">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2C14E] text-xl text-burgundy">01</span>
          <h3 className="mt-5 text-3xl">Beginner Art</h3>
          <p className="mt-3 text-charcoal/80">A relaxed introduction to colour, lines, shapes, brushwork and composition. Every child learns at a comfortable pace.</p>
          <div className="mt-6"><WhatsAppButton variant="ghost" label="Enquire about beginner art" message={beginnerMessage} /></div>
        </article>
        <article className="rounded-[2rem] border border-[#7E9A68]/50 bg-[#EDF3E7] p-7 md:p-9">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage text-xl text-ivory">02</span>
          <h3 className="mt-5 text-3xl">Creative Skill Development</h3>
          <p className="mt-3 text-charcoal/80">Guided drawing and painting practice that builds technique, imagination, patience and confidence over time.</p>
          <div className="mt-6"><WhatsAppButton variant="ghost" label="Enquire about creative training" message="Hello Art-e-jibon! I'd like to enquire about creative art training for my child." /></div>
        </article>
      </div>
    </section>

    <section className="bg-burgundy text-ivory">
      <div className="section">
        <p className="eyebrow !text-[#FFD98A]">Distinguishing highlights</p>
        <h2 className="mt-2 !text-ivory text-4xl md:text-5xl">Their talent can go beyond the classroom</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-[2rem] border border-ivory/30 bg-[#F2C14E] p-7 text-charcoal md:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-burgundy">Professional opportunity</p>
            <h3 className="mt-3 text-3xl text-burgundy">Art Examination</h3>
            <p className="mt-4 text-charcoal/85">Students can appear for professional art examinations. We arrange everything, and every winner receives a medal.</p>
            <div className="mt-6"><WhatsAppButton variant="ghost" label="Ask about examinations" message="Hello Art-e-jibon! I'd like to know more about professional art examinations." /></div>
          </article>
          <article className="relative overflow-hidden rounded-[2rem] border border-ivory/30 bg-[#7E9A68] p-7 md:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFF3C4]">Public showcase</p>
            <h3 className="mt-3 text-3xl !text-ivory">Art Exhibitions</h3>
            <p className="mt-4 text-ivory/90">Every student gets the opportunity to participate in art exhibitions and share their work with a wider audience.</p>
            <div className="mt-6 [&_a]:border-ivory [&_a]:text-ivory [&_a]:hover:bg-ivory [&_a]:hover:text-sage"><WhatsAppButton variant="ghost" label="Ask about exhibitions" message="Hello Art-e-jibon! I'd like to know more about student art exhibitions." /></div>
          </article>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Inside the studio</p><h2 className="mt-2 text-4xl md:text-5xl">Our young artists</h2></div>
        <p className="max-w-md text-sm text-charcoal/70">A glimpse of our students, classroom moments and prize celebrations.</p>
      </div>
      {artClassImages.length > 0 ? <div className="mt-8 columns-2 gap-4 md:columns-3">{artClassImages.map((item, index) => (
        <div key={item.id} className={`mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-terracotta/30 ${index % 3 === 1 ? "rotate-1" : ""}`} style={{ aspectRatio: item.ratio }}><ImageOrPlaceholder item={item} /></div>
      ))}</div> : <p className="mt-8 text-charcoal/70">Student artwork and class moments will appear here soon.</p>}
    </section>
  </>);
};
export const FabricArt = () => <ServicePage path="/fabric-art" eyebrow="Fabric Art" h1="Wearable art, painted by hand" seo={["Fabric Art & Custom Kurta Painting in Howrah | Art-e-jibon", "Hand-painted fabric and custom kurta artwork from Art-e-jibon, Andul, Howrah. Enquire on WhatsApp."]}
  intro="Each design is created with you in mind, from motifs to colour palette. Share your idea and we'll talk it through."
  offers={[{ title: "Fabric Painting", text: "Hand-painted fabric pieces made to order or as one-offs.", message: "Hello Art-e-jibon! I'd like to enquire about fabric painting." }, { title: "Custom Kurta Painting", text: "A personal design painted onto your garment.", message: "Hello Art-e-jibon! I'd like to enquire about custom kurta painting." }]} cats={["fabric-art"]} />;
export const MehendiWedding = () => <ServicePage path="/mehendi-wedding-art" eyebrow="Mehendi & Wedding Art" h1="Art for your celebration" seo={["Mehendi & Wedding Artwork in Andul, Howrah | Art-e-jibon", "Mehendi and personalised wedding artwork by Art-e-jibon in Andul, Howrah. Request a booking on WhatsApp."]}
  intro="Mehendi and wedding artwork to make your day personal. Tell us your date and ideas to begin."
  offers={[{ title: "Mehendi", text: "Detailed mehendi designs for weddings and festive occasions.", message: "Hello Art-e-jibon! I'd like to request a mehendi booking. My event date is: " }, { title: "Wedding Artwork", text: "Custom artwork created around your story and celebration.", message: "Hello Art-e-jibon! I'd like to enquire about wedding artwork." }]} cats={["mehendi", "wedding-art"]} />;
