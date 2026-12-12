import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ErrorMessage, buttonVariants } from "./ui";

/** Shown by the router when a loader or action fails, e.g. json-server is not running. */
export default function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Unknown error";
  return (
    <div className="mx-auto max-w-xl p-8">
      <ErrorMessage
        title="Something went wrong"
        message={message}
        action={<Link to="/" className={buttonVariants({ variant: "outline", size: "sm" })}>Back to Garage Overview</Link>}
      />
    </div>
  );
}
