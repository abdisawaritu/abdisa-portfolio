import type { ContactContent } from "@/types";

/*
 * The wording of the Contact section, from the owner's design reference of
 * 2026-12-19 (docs/DESIGN.md, O34). The reference shows a "Subject" dropdown
 * but not its choices, so these follow its own line "a project, opportunity,
 * or question". The address, phone number and email come from `profile`.
 */
export const contact: ContactContent = {
  eyebrow: "Get in touch",
  title: { lead: "Let's Work", highlight: "Together" },
  intro:
    "Have a project, opportunity, or question? I'd love to hear from you.",
  cards: { address: "Address", phone: "Call Me", email: "Email Me" },
  form: {
    title: "Send Me a Message",
    intro: "Fill out the form below and I'll get back to you soon.",
    subjects: [
      "Project inquiry",
      "Job opportunity",
      "General question",
      "Other",
    ],
  },
  closing: "I'm always open to new opportunities",
};
