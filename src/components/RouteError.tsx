import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import NotFoundPage from "../pages/NotFoundPage";
import { ErrorMessage, buttonVariants } from "./ui";

export default function RouteError() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFoundPage message={error.statusText || undefined} />;
  }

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
