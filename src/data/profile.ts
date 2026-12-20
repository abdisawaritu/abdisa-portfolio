import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Abdisa Waritu",
  role: "Full-Stack AI Developer",
  location: "Addis Ababa, Ethiopia",
  // About text: shortened on 2026-12-19 for the new About section, in the
  // owner's own words (the text they approved on 2026-12-18 and the text in
  // their design reference).
  about: [
    "I'm Abdisa Waritu, an Electrical and Computer Engineering student at Addis Ababa University and a Full Stack AI Developer. I enjoy designing responsive websites, developing modern web applications, and transforming ideas into practical digital solutions for real-world problems.",
    "My academic journey and personal projects have built a solid foundation in frontend and backend development, databases, and software engineering principles. I also integrate AI capabilities into full-stack applications to create more intelligent and useful digital experiences.",
    "I value clean, maintainable code and continuous learning. My goal is to grow as a Full Stack AI Developer and Software Engineer who builds scalable, reliable, and user-centered applications.",
  ],
  // Languages, written and approved by the owner on 2026-12-18.
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Amharic", level: "Native" },
    { name: "Afaan Oromo", level: "Native" },
  ],
  // Profile URLs confirmed by the owner on 2026-12-18.
  links: {
    github: "https://github.com/abdisawaritu",
    linkedin: "https://www.linkedin.com/in/abdisa-waritu-8b0823385",
    telegram: "https://t.me/abdisa092658",
    x: "https://x.com/abdisawaritu4",
  },
  // Public email address, approved by the owner on 2026-12-18 (the address of
  // the owner's Git commits).
  email: "abdisawaritu4@gmail.com",
  // Public phone number, from the owner's design reference for the Contact
  // section (2026-12-19) and their previous portfolio.
  phone: "+251 926 582 411",
  // The owner's CV, behind the Hero's "Download My CV" button and the Contact
  // section's "View résumé" button. To update it, replace the file.
  resumeUrl: "/documents/abdisa-waritu-cv.pdf",
};
