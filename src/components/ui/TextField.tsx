import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import {
  FieldError,
  FieldLabel,
  fieldControlClasses,
  joinIds,
} from "./FieldParts";

type TextFieldType = "text" | "email" | "tel" | "url";

type TextFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "className"
> & {
  /** The visible label. It is required because a placeholder never replaces it. */
  label: string;
  /** A small decorative icon before the label. */
  icon?: ReactNode;
  /** Only text-like input types. The default is `"text"`. */
  type?: TextFieldType;
  /** An error message. When set, the field is marked invalid and shows it. */
  error?: string;
  /** Applied to the wrapper around the label, input and error, not the input. */
  className?: string;
};

/**
 * A single-line text input with a visible label above it and an optional
 * error message below it. Other props (`name`, `value`, `onChange`,
 * `required`, `autoComplete`, ...) go to the `<input>`. It holds no state and
 * has no submission logic.
 */
export function TextField({
  label,
  icon,
  type = "text",
  error,
  className,
  id: idProp,
  required,
  "aria-invalid": invalidProp,
  "aria-describedby": describedByProp,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={required} icon={icon}>
        {label}
      </FieldLabel>
      <input
        {...props}
        id={id}
        type={type}
        required={required}
        aria-invalid={error ? true : invalidProp}
        aria-describedby={joinIds(error ? errorId : undefined, describedByProp)}
        className={`${fieldControlClasses(Boolean(error))} read-only:bg-surface`}
      />
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}
