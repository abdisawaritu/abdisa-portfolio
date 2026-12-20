/** The drawing on a feature card (`components/ui/FeatureIcons.tsx`). */
export type FeatureIconName =
  | "ai"
  | "frontend"
  | "backend"
  | "database"
  | "api"
  | "desktop";

/** Something the owner can do, shown as one card in the Feature section. */
export type Feature = {
  title: string;
  description: string;
  icon: FeatureIconName;
  /** The main specialization: its card is highlighted. */
  isPrimary?: boolean;
};
