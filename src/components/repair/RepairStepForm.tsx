import { useState } from "react";
import { Form } from "react-router";
import type { NextStep } from "../../lib/workflow";
import { Button, Card, CardContent, CardHeader, CardTitle, DateTimeInput, ErrorMessage, Textarea } from "../ui";

type Props = {
  step: NextStep;
  minTime: string;
  errors?: { time?: string; note?: string };
  formError?: string;
  submitting?: boolean;
};

export default function RepairStepForm({ step, minTime, errors, formError, submitting }: Props) {
  const [now] = useState(() => new Date());
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Next step: {step.label}</CardTitle>
          <p className="mt-0.5 text-sm text-ink-muted">{step.description}</p>
        </div>
      </CardHeader>
      <Form method="post" noValidate>
        <input type="hidden" name="intent" value="step" />
        <input type="hidden" name="step" value={step.key} />
        <CardContent className="grid gap-4">
          {formError && <ErrorMessage title="Could not save this step" message={formError} />}
          <DateTimeInput
            label={step.timeLabel}
            name="time"
            defaultValue={now}
            min={minTime}
            max={now}
            hint="Cannot be in the future or before the previous step."
            error={errors?.time}
            required
            wrapperClassName="sm:max-w-xs"
          />
          {step.noteLabel && (
            <Textarea label={step.noteLabel} name="note" rows={3} maxLength={1000} error={errors?.note} required={step.noteRequired} />
          )}
          <div className="flex justify-end">
            <Button type="submit" loading={submitting}>{step.label}</Button>
          </div>
        </CardContent>
      </Form>
    </Card>
  );
}
