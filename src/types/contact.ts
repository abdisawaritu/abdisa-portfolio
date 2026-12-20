/** The wording of the Contact section (`src/data/contact.ts`). */
export type ContactContent = {
  /** The small line above the heading. */
  eyebrow: string;
  /** The heading, in two parts so the last one can be in the accent color. */
  title: { lead: string; highlight: string };
  intro: string;
  /** The titles of the three contact cards. */
  cards: { address: string; phone: string; email: string };
  form: {
    title: string;
    intro: string;
    /** The choices of the "Subject" field. */
    subjects: string[];
  };
  /** The line that closes the section. */
  closing: string;
};
