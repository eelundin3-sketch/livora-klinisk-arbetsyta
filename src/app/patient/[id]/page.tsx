"use client";

import { use } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PatientVy } from "@/components/patient/PatientVy";

// Next 16: params är en Promise — packas upp med React.use() i klientkomponenter.
export default function PatientSida({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return (
    <AppShell>
      <PatientVy patientId={id} />
    </AppShell>
  );
}
