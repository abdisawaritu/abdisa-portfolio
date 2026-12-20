import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import {
  FieldError,
  FieldLabel,
  fieldControlClasses,
  joinIds,
} from "./FieldParts";

type TextAreaProps = Omit<ComponentPropsWithoutRef<"textarea">, "className"> & {
  /** The visible label. It is required because a placeholder never replaces it. */
  label: string;
  /** A small decorative icon before the label. */
  icon?: ReactNode;
  /** An error message. When set, the field is marked invalid and shows it. */
  error?: string;
  /** Applied to the wrapper around the label, textarea and error, not the textarea. */
  className?: string;
};

/**
 * A multi-line text input with a visible label above it and an optional
 * error message below it. It shows 5 rows unless `rows` is given, and the
 * visitor can resize it vertically. Other props go to the `<textarea>`. It
 * holds no state and has no submission logic.
 */
export function TextArea({
  label,
  icon,
  error,
  className,
  id: idProp,
  required,
  rows = 5,
  "aria-invalid": invalidProp,
  "aria-describedby": describedByProp,
  ...props
}: TextAreaProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={required} icon={icon}>
        {label}
      </FieldLabel>
      <textarea
        {...props}
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : invalidProp}
        aria-describedby={joinIds(error ? errorId : undefined, describedByProp)}
        className={`${fieldControlClasses(Boolean(error))} resize-y read-only:bg-surface`}
      />
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}
