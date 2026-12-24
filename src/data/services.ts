export type ServiceId = "classes" | "fabric" | "mehendi" | "wedding" | "handmade" | "general";
export const services: { id: ServiceId; title: string; blurb: string; to: string; message: string }[] = [
  { id: "classes", title: "Art Classes", blurb: "Guided sessions to build skill and confidence in painting.", to: "/art-classes", message: "Hello Art-e-jibon! I'd like to enquire about your art classes in Andul, Howrah." },
  { id: "fabric", title: "Fabric Art", blurb: "Hand-painted fabric and kurta designs made with care.", to: "/fabric-art", message: "Hello Art-e-jibon! I'd like to enquire about fabric art." },
  { id: "mehendi", title: "Mehendi", blurb: "Intricate mehendi for celebrations and everyday joy.", to: "/mehendi-wedding-art", message: "Hello Art-e-jibon! I'd like to enquire about mehendi." },
  { id: "wedding", title: "Wedding Artwork", blurb: "Personal artwork to mark your wedding.", to: "/mehendi-wedding-art", message: "Hello Art-e-jibon! I'd like to enquire about wedding artwork." },
  { id: "handmade", title: "Handmade Products", blurb: "Handmade pieces crafted in the studio.", to: "/gallery", message: "Hello Art-e-jibon! I'd like to enquire about your handmade products." },
];
export const generalMessage = "Hello Art-e-jibon! I'd like to make an enquiry.";
