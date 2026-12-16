import { Suspense, type ReactNode } from "react";
import { Await, useAsyncError } from "react-router";
import { ErrorMessage, LoadingState } from "./ui";

type Props<T> = {
  resolve: Promise<T>;
  children: (value: T) => ReactNode;
  label?: string;
  className?: string;
};

const promiseKeys = new WeakMap<Promise<unknown>, number>();
let lastKey = 0;

function keyOf(promise: Promise<unknown>) {
  let key = promiseKeys.get(promise);
  if (key === undefined) {
    lastKey += 1;
    key = lastKey;
    promiseKeys.set(promise, key);
  }
  return key;
}

function DeferredError({ className }: { className?: string }) {
  const error = useAsyncError();
  const message = error instanceof Error ? error.message : "Unknown error";
  return <ErrorMessage title="Could not load data" message={message} className={className ?? "m-4"} />;
}

export default function DeferredData<T>({ resolve, children, label = "Loading data…", className }: Props<T>) {
  return (
    <Suspense key={keyOf(resolve)} fallback={<LoadingState label={label} className={className} />}>
      <Await resolve={resolve} errorElement={<DeferredError className={className} />}>
        {(value: T) => children(value)}
      </Await>
    </Suspense>
  );
}
