import { categoryLabels, type GalleryItem } from "../data/gallery";
const tint: Record<string, string> = { paintings: "#E9D9C6", "art-class": "#D9DDD2", achievements: "#E6D6D4", "fabric-art": "#E4D3CF", mehendi: "#EBD3C0", "wedding-art": "#E6D6D4", "handmade-products": "#D9DDD2", advertisements: "#DDD5C8" };

function optimizeCloudinaryImage(src: string) {
  const uploadPath = "/image/upload/";
  const uploadIndex = src.indexOf(uploadPath);
  if (uploadIndex < 0) return src;

  const prefix = src.slice(0, uploadIndex + uploadPath.length);
  const parts = src.slice(uploadIndex + uploadPath.length).split("/");
  const filenameIndex = parts.findIndex((part) => /\.[a-z0-9]+$/i.test(part));
  if (filenameIndex < 0) return src;

  const versionIndex = parts.findIndex((part) => /^v\d+$/.test(part));
  const transformEnd = versionIndex < 0 ? filenameIndex : versionIndex;
  if (parts.slice(0, transformEnd).some((part) => /(^|,)w_\d+/.test(part))) return src;

  const hasFormatOrQuality = parts.slice(0, transformEnd).some((part) => /(^|,)(f_auto|q_auto)(,|$)/.test(part));
  parts.splice(transformEnd, 0, hasFormatOrQuality ? "w_1200,c_limit" : "f_auto,q_auto,w_1200,c_limit");
  return prefix + parts.join("/");
}

export default function ImageOrPlaceholder({ item, large = false, priority = false }: { item: GalleryItem; large?: boolean; priority?: boolean }) {
  if (item.src) return <img src={optimizeCloudinaryImage(item.src)} alt={item.alt || `${item.title} by Art-e-jibon, Andul, Howrah`} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="w-full h-full object-cover" />;
  return (
    <div role="img" aria-label={`Placeholder for original ${categoryLabels[item.category]} artwork`} className="w-full h-full flex flex-col items-center justify-center text-center p-4 border border-terracotta/40" style={{ background: tint[item.category] }}>
      <span className="eyebrow">Placeholder</span>
      <span className={`font-display text-burgundy ${large ? "text-3xl" : "text-xl"} mt-1`}>{item.title}</span>
      <span className="text-xs text-charcoal/70 mt-2">Your original {categoryLabels[item.category].toLowerCase()} artwork goes here</span>
    </div>
  );
}
