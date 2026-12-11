import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Field, controlClasses, useField, type FieldProps } from "../../lib/field";

export type TextareaProps = ComponentProps<"textarea"> &
  FieldProps & {
    /** Class for the wrapper holding label, textarea and message. */
    wrapperClassName?: string;
  };

export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 4,
  className,
  wrapperClassName,
  "aria-describedby": describedBy,
  ...props
}: TextareaProps) {
  const { controlId, messageId, controlProps } = useField(
    { hint, error },
    id,
    describedBy,
  );
  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      required={props.required}
      controlId={controlId}
      messageId={messageId}
      className={wrapperClassName}
    >
      <textarea
        {...props}
        {...controlProps}
        rows={rows}
        className={cn(controlClasses, "min-h-24 resize-y py-3", className)}
      />
    </Field>
  );
}
