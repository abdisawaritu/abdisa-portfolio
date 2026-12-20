import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { ContactIcon } from "./ContactIcons";
import {
  FieldError,
  FieldLabel,
  fieldControlClasses,
  joinIds,
} from "./FieldParts";

type SelectFieldProps = Omit<
  ComponentPropsWithoutRef<"select">,
  "className" | "value"
> & {
  /** The visible label. */
  label: string;
  /** A small decorative icon before the label. */
  icon?: ReactNode;
  /** The text shown while nothing is chosen. It cannot be chosen again. */
  placeholder: string;
  options: readonly string[];
  value: string;
  /** An error message. When set, the field is marked invalid and shows it. */
  error?: string;
};

/**
 * A choice from a short list, looking like the text fields: a visible label, a
 * native `<select>` with its own arrow, and an optional error message. It holds
 * no state.
 */
export function SelectField({
  label,
  icon,
  placeholder,
  options,
  value,
  error,
  id: idProp,
  required,
  "aria-describedby": describedByProp,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const errorId = `${id}-error`;
  // Each option keeps its own colors, so the open list stays readable while the
  // closed field shows the placeholder color.
  const optionClasses = "bg-background text-foreground";

  return (
    <div>
      <FieldLabel htmlFor={id} required={required} icon={icon}>
        {label}
      </FieldLabel>
      <div className="relative">
        <select
          {...props}
          id={id}
          value={value}
          required={required}
          aria-invalid={error ? true : undefined}
          data-empty={value === "" || undefined}
          aria-describedby={joinIds(
            error ? errorId : undefined,
            describedByProp,
          )}
          className={`${fieldControlClasses(Boolean(error))} appearance-none pr-12 data-empty:text-field`}
        >
          <option value="" disabled className={optionClasses}>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className={optionClasses}>
              {option}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted">
          <ContactIcon name="chevron" />
        </span>
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}
