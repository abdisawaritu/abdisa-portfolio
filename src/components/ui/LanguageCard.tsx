import type { Language } from "@/types";
import { ResumeIcon } from "./ResumeIcons";
import { ResumeCard } from "./ResumeParts";

/** One spoken language: its name as an H4 and the proficiency in a badge. */
export function LanguageCard({ language }: { language: Language }) {
  return (
    <li className="group">
      <ResumeCard>
        <div className="flex h-full flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h4 className="flex items-center gap-2 text-lg font-semibold">
            <ResumeIcon
              name="languages"
              className="hidden size-5 shrink-0 text-accent @min-[14rem]:block"
            />
            {language.name}
          </h4>
          <p className="rounded-2xl border border-accent/30 bg-accent-soft px-2 py-0.5 text-sm font-medium text-accent @min-[14rem]:px-3">
            {language.level}
          </p>
        </div>
      </ResumeCard>
    </li>
  );
}
