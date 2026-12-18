export const limits = { name: 100, email: 254, phone: 40, subject: 150, message: 5000 };

export function validateContact(input) {
  if (!input || typeof input !== "object" || Array.isArray(input) || input.botcheck) {
    return { error: "Invalid enquiry." };
  }

  const fields = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = input[key] ?? "";
    if (typeof value !== "string" || value.length > limit ||
        (key !== "message" && /[\r\n]/.test(value)) || value.includes("\0")) {
      return { error: "Please check your " + key + "." };
    }
    fields[key] = value.trim();
    if (value && !fields[key]) return { error: "Please remove blank spaces from your " + key + "." };
  }

  if (!fields.name) return { error: "Please enter your first name." };
  if (!/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(fields.email)) {
    return { error: "Please enter a valid email address." };
  }
  const digits = fields.phone.replace(/\D/g, "");
  if (!/^\+?[\d ().-]+$/.test(fields.phone) || digits.length < 7 || digits.length > 17) {
    return { error: "Please enter a valid phone number, including your country code if needed." };
  }
  if (input.consent !== "on") return { error: "Please agree to the Privacy Policy to continue." };
  return { fields };
}
