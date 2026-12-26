// Sends the quote and contact forms.
// Static build (`npm run build:static`): EmailJS from the browser, as on yatiken.com.
// Server build: our own /api routes.
export const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

// EmailJS IDs are public by design; the live site already ships them.
const EMAILJS = {
  quote: ["service_1tourdt", "template_5mir714", "pj-aPxlXX9uzTouWC"],
  contact: ["service_dxtq9y3", "template_0qjwyjw", "r8jAhl7rUvv3TDFkT"],
};

// Resolves to true when the message was accepted.
export async function submitForm(type, data) {
  try {
    if (isStatic) {
      const { default: emailjs } = await import("@emailjs/browser");
      const [service, template, publicKey] = EMAILJS[type];
      await emailjs.send(service, template, data, publicKey);
      return true;
    }
    const res = await fetch(`/api/${type}/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch (error) {
    console.error("Failed to send form:", error);
    return false;
  }
}
