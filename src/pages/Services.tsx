import { useSeo } from "../lib/seo";
import WhatsAppButton from "../components/WhatsAppButton";
import ImageOrPlaceholder from "../components/ImageOrPlaceholder";
import { gallery, type Category } from "../data/gallery";
interface Offer { title: string; text: string; message: string }
function ServicePage({ eyebrow, h1, intro, offers, highlights, cats, seo, path }: { eyebrow: string; h1: string; intro: string; offers: Offer[]; highlights?: Offer[]; cats: Category[]; seo: [string, string]; path: string }) {
  useSeo(seo[0], seo[1], path);
  return (<>
    <section className="section"><p className="eyebrow">{eyebrow}</p><h1 className="text-5xl md:text-7xl mt-2 max-w-3xl">{h1}</h1><p className="mt-6 max-w-2xl text-lg text-charcoal/80">{intro}</p>
      <div className="mt-8"><WhatsAppButton message={offers[0].message} service="general" /></div></section>
    <section className="bg-white/40"><div className="section grid md:grid-cols-2 gap-6">{offers.map((o) => (
      <article key={o.title} className="border border-terracotta/40 bg-ivory p-7"><h2 className="text-3xl">{o.title}</h2><p className="mt-3 text-charcoal/80">{o.text}</p>
        <div className="mt-5"><WhatsAppButton variant="ghost" label={`Enquire about ${o.title}`} message={o.message} /></div></article>))}</div></section>
    {highlights && <section className="bg-burgundy text-ivory"><div className="section"><p className="eyebrow !text-ivory/80">What makes our classes special</p><h2 className="!text-ivory text-4xl md:text-5xl mt-2">More opportunities for every student</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-4">{highlights.map((highlight) => (
        <article key={highlight.title} className="border border-ivory/40 bg-ivory/10 p-7"><h3 className="text-2xl text-ivory">{highlight.title}</h3><p className="mt-3 text-ivory/85">{highlight.text}</p>
          <div className="mt-5"><WhatsAppButton variant="ghost" label={`Enquire about ${highlight.title}`} message={highlight.message} /></div></article>))}</div></div></section>}
    <section className="section"><h2 className="text-3xl">Examples</h2>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">{gallery.filter((item) => cats.includes(item.category)).slice(0, 6).map((item) => <div key={item.id} style={{ aspectRatio: item.ratio }}><ImageOrPlaceholder item={item} /></div>)}</div></section>
  </>);
}
export const ArtClasses = () => <ServicePage path="/art-classes" eyebrow="Art Classes" h1="Learn to paint, at your own pace" seo={["Art Classes in Andul, Howrah | Art-e-jibon", "Join art classes at Art-e-jibon in Andul, Howrah. Enquire on WhatsApp for class details and booking."]}
  intro="Guided art sessions in Andul, Howrah. Class formats, schedules and fees are shared on enquiry."
  offers={[{ title: "Beginner Painting", text: "A relaxed introduction to colour, brushwork and composition.", message: "Hello Art-e-jibon! I'd like to enquire about beginner painting classes in Andul, Howrah." }, { title: "Creative Art Training", text: "Build confidence in drawing and painting through guided creative practice.", message: "Hello Art-e-jibon! I'd like to enquire about creative art training." }]}
  highlights={[
    { title: "Professional Art Examination", text: "Students have the opportunity to appear for professional art examinations. We arrange everything, and every winner receives a medal.", message: "Hello Art-e-jibon! I'd like to know more about professional art examinations." },
    { title: "Art Exhibition Opportunity", text: "Every student gets the opportunity to participate in art exhibitions and present their work to a wider audience.", message: "Hello Art-e-jibon! I'd like to know more about student art exhibitions." },
  ]}
  cats={["art-class"]} />;
export const FabricArt = () => <ServicePage path="/fabric-art" eyebrow="Fabric Art" h1="Wearable art, painted by hand" seo={["Fabric Art & Custom Kurta Painting in Howrah | Art-e-jibon", "Hand-painted fabric and custom kurta artwork from Art-e-jibon, Andul, Howrah. Enquire on WhatsApp."]}
  intro="Each design is created with you in mind, from motifs to colour palette. Share your idea and we'll talk it through."
  offers={[{ title: "Fabric Painting", text: "Hand-painted fabric pieces made to order or as one-offs.", message: "Hello Art-e-jibon! I'd like to enquire about fabric painting." }, { title: "Custom Kurta Painting", text: "A personal design painted onto your garment.", message: "Hello Art-e-jibon! I'd like to enquire about custom kurta painting." }]} cats={["fabric-art"]} />;
export const MehendiWedding = () => <ServicePage path="/mehendi-wedding-art" eyebrow="Mehendi & Wedding Art" h1="Art for your celebration" seo={["Mehendi & Wedding Artwork in Andul, Howrah | Art-e-jibon", "Mehendi and personalised wedding artwork by Art-e-jibon in Andul, Howrah. Request a booking on WhatsApp."]}
  intro="Mehendi and wedding artwork to make your day personal. Tell us your date and ideas to begin."
  offers={[{ title: "Mehendi", text: "Detailed mehendi designs for weddings and festive occasions.", message: "Hello Art-e-jibon! I'd like to request a mehendi booking. My event date is: " }, { title: "Wedding Artwork", text: "Custom artwork created around your story and celebration.", message: "Hello Art-e-jibon! I'd like to enquire about wedding artwork." }]} cats={["mehendi", "wedding-art"]} />;
