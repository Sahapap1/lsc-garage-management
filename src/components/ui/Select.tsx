import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { Field, controlClasses, useField, type FieldProps } from "../../lib/field";

export type SelectProps = ComponentProps<"select"> &
  FieldProps & {
    /**
     * Text of an empty first option (value ""). With `required`, the form
     * will not submit until the user picks a real option.
     */
    placeholder?: string;
    /** Class for the wrapper holding label, select and message. */
    wrapperClassName?: string;
  };

/** A styled native `<select>`. Put `<option>`s in `children`. */
export function Select({
  label,
  hint,
  error,
  id,
  placeholder,
  className,
  wrapperClassName,
  children,
  "aria-describedby": describedBy,
  ...props
}: SelectProps) {
  const { controlId, messageId, controlProps } = useField(
    { hint, error },
    id,
    describedBy,
  );
  // Without a value, start on the placeholder instead of the first real option.
  const defaultValue =
    placeholder !== undefined &&
    props.value === undefined &&
    props.defaultValue === undefined
      ? ""
      : props.defaultValue;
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
      <div className="relative">
        <select
          {...props}
          {...controlProps}
          defaultValue={defaultValue}
          className={cn(
            controlClasses,
            "h-11 cursor-pointer appearance-none pr-10",
            className,
          )}
        >
          {placeholder !== undefined && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted"
        />
      </div>
    </Field>
  );
}
