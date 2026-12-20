import { ContactIcon, type ContactIconName } from "./ContactIcons";

type ContactCardProps = {
  icon: ContactIconName;
  title: string;
  value: string;
  /** Makes the whole card a link, for the phone number and the email. */
  href?: string;
};

/**
 * One contact detail in the Contact section: an icon in a round red badge, a
 * title as an H3 and the value, on a `surface` fill with a blue border and a
 * red left edge, and from 768px, where the cards are tall, a faint large copy of
 * the icon in its lower corner. Under the pointer the card rises and glows and its badge
 * fills, and the list item around it stays still, so the card cannot slip away
 * from a pointer at its bottom edge. Where the card is narrower than 14rem
 * (a small screen with enlarged text) the badge sits above the text. With a link, the link's hit area covers
 * the whole card, and its accessible name stays the value alone.
 */
export function ContactCard({ icon, title, value, href }: ContactCardProps) {
  // An email address that does not fit breaks after its "@" first.
  const [start, domain] = value.split("@");
  const text = domain ? (
    <>
      {start}@<wbr />
      {domain}
    </>
  ) : (
    value
  );

  return (
    <li className="group @container">
      <div className="relative flex h-full flex-col items-start justify-center gap-4 rounded-panel border border-l-4 border-electric/25 border-l-contact bg-surface p-4 shadow-sm wrap-anywhere transition duration-200 group-hover:border-contact/60 group-hover:border-l-contact group-hover:shadow-[0_0.75rem_2rem] group-hover:shadow-contact/20 motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none @min-[14rem]:flex-row @min-[14rem]:items-center @min-[14rem]:justify-start md:gap-3 md:p-3 lg:gap-4 lg:p-5">
        <ContactIcon
          name={icon}
          className="pointer-events-none absolute right-4 bottom-4 hidden size-20 text-contact opacity-10 md:block"
        />
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-contact/30 bg-contact/10 text-contact transition-colors duration-200 group-hover:border-contact-fill group-hover:bg-contact-fill group-hover:text-white motion-reduce:transition-none">
          <ContactIcon name={icon} className="size-6" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-muted">
            {href ? (
              <a
                href={href}
                className="underline-offset-4 transition-colors duration-150 after:absolute after:inset-0 after:rounded-panel hover:text-accent hover:underline focus-visible:underline motion-reduce:transition-none"
              >
                {text}
              </a>
            ) : (
              text
            )}
          </p>
        </div>
      </div>
    </li>
  );
}
