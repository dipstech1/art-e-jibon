import { categoryLabels, type GalleryItem } from "../data/gallery";
const tint: Record<string, string> = { paintings: "#E9D9C6", "art-class": "#D9DDD2", achievements: "#E6D6D4", "fabric-art": "#E4D3CF", mehendi: "#EBD3C0", "wedding-art": "#E6D6D4", "handmade-products": "#D9DDD2", advertisements: "#DDD5C8" };
export default function ImageOrPlaceholder({ item, large = false }: { item: GalleryItem; large?: boolean }) {
  if (item.src) return <img src={item.src} alt={item.alt || `${item.title} by Art-e-jibon, Andul, Howrah`} loading="lazy" className="w-full h-full object-cover" />;
  return (
    <div role="img" aria-label={`Placeholder for original ${categoryLabels[item.category]} artwork`} className="w-full h-full flex flex-col items-center justify-center text-center p-4 border border-terracotta/40" style={{ background: tint[item.category] }}>
      <span className="eyebrow">Placeholder</span>
      <span className={`font-display text-burgundy ${large ? "text-3xl" : "text-xl"} mt-1`}>{item.title}</span>
      <span className="text-xs text-charcoal/70 mt-2">Your original {categoryLabels[item.category].toLowerCase()} artwork goes here</span>
    </div>
  );
}
