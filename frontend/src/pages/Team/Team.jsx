import { lazy, Suspense } from "react";

const TeamDirectory = lazy(() => import("./TeamDirectory"));

export default function Team() {
  return (
    <Suspense
      fallback={
        <p className="py-20 text-center" role="status">
          Loading team…
        </p>
      }
    >
      <TeamDirectory />
    </Suspense>
  );
}
