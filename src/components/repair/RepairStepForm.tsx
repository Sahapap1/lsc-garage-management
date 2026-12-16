import { useState } from "react";
import { Form } from "react-router";
import type { NextStep } from "../../lib/workflow";
import { Button, Card, CardContent, CardHeader, CardTitle, DateTimeInput, ErrorMessage, Textarea } from "../ui";

type Props = {
  step: NextStep;
  /** The latest time already recorded on the order; the new time cannot be earlier. */
  minTime: string;
  /** Error messages to show under each field. */
  errors?: { time?: string; note?: string };
  formError?: string;
  submitting?: boolean;
};

/** Form for the next workflow step: when it happened and, where needed, a note. Posts to the route action. */
export default function RepairStepForm({ step, minTime, errors, formError, submitting }: Props) {
  // Fixed when the form first shows, so re-renders keep the same default and max.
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
