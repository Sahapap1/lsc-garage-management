import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Field, controlClasses, useField, type FieldProps } from "../../lib/field";

export type InputProps = ComponentProps<"input"> &
  FieldProps & {
    /** Class for the wrapper holding label, input and message. */
    wrapperClassName?: string;
  };

/** Uncontrolled-friendly text input: pass `name`/`defaultValue` and use it inside a `<Form>`. */
export function Input({
  label,
  hint,
  error,
  id,
  className,
  wrapperClassName,
  "aria-describedby": describedBy,
  ...props
}: InputProps) {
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
      <input
        {...props}
        {...controlProps}
        className={cn(controlClasses, "h-11", className)}
      />
    </Field>
  );
}
