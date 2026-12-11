import { Button, Card, CardContent, CardHeader, CardTitle, DateTimeInput, Textarea } from "../ui";

type Props = {
  /** e.g. "Start inspection", "Complete repair", "Deliver vehicle". */
  label: string;
  description: string;
  /** e.g. "Started at", "Finished at". */
  timeLabel: string;
  /** Label of a required note, e.g. "Inspection result". Leave out for steps without one. */
  noteLabel?: string;
  /** Error messages to show under each field. */
  errors?: { time?: string; note?: string };
};

/** Form for the next workflow step: when it happened and, where needed, a note. */
export default function RepairStepForm({ label, description, timeLabel, noteLabel, errors }: Props) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Next step: {label}</CardTitle>
          <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
        </div>
      </CardHeader>
      {/* TODO(team): <Form method="post"> + a route action that saves the step and validates the time. */}
      <form method="post" noValidate>
        <CardContent className="grid gap-4">
          <DateTimeInput
            label={timeLabel}
            name="time"
            hint="Cannot be in the future or before the previous step."
            error={errors?.time}
            required
          />
          {noteLabel && <Textarea label={noteLabel} name="note" rows={3} error={errors?.note} required />}
          <div className="flex justify-end">
            <Button type="submit">{label}</Button>
          </div>
        </CardContent>
      </form>
    </Card>
  );
}
