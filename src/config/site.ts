/** CENTRAL CONFIG. Edit values here; every page/button reads from this file. */
export const siteConfig = {
  name: "Art-e-jibon",
  tagline: "Where Art Meets Life.",
  location: "Andul, Howrah, West Bengal, India",
  // WhatsApp business number: digits only, with country code, e.g. "91XXXXXXXXXX". Leave "" until confirmed.
  whatsappNumber: "919330693392",
  // Optional form backend (e.g. a Formspree-style URL). Leave "" until one exists.
  formEndpoint: "",
  // Set VITE_SITE_URL (and SITE_URL for the sitemap) when your domain is live.
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || window.location.origin,
  logo: "/images/brand/art-e-jibon-logo.png",
  social: {
    youtube: "https://www.youtube.com/@art-e-jibon/shorts",
    instagram: "https://www.instagram.com/artejibon/",
    facebook: "https://www.facebook.com/people/Art-e-jibon/61575372184255/",
  },
};
