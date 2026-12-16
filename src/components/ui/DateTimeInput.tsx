import type { ComponentProps } from "react";
import { Input, type InputProps } from "./Input";

type DateLike = Date | string;

export type DateTimeInputProps = Omit<InputProps, "type" | "min" | "max" | "defaultValue"> & {
  min?: DateLike;
  max?: DateLike;
  defaultValue?: DateLike;
};

export function toDateTimeLocal(value: DateLike): string {
  const d = typeof value === "string" ? new Date(value) : value;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const asLocal = (v: DateLike | undefined) => (v === undefined ? undefined : toDateTimeLocal(v));

export function DateTimeInput({ min, max, defaultValue, ...props }: DateTimeInputProps) {
  const inputProps: ComponentProps<"input"> = {
    min: asLocal(min),
    max: asLocal(max),
    defaultValue: asLocal(defaultValue),
  };
  return <Input {...props} {...inputProps} type="datetime-local" />;
}
