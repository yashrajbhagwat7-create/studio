export const dynamic = "force-dynamic";

import { Suspense } from "react";
import JournalClient from "./JournalClient";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading journal...</div>}>
      <JournalClient />
    </Suspense>
  );
}
