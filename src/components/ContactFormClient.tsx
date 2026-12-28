"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./EnquiryForm";

function ContactFormInner() {
  const params = useSearchParams();
  const product = params.get("product") || "";
  return <EnquiryForm defaultProduct={product} />;
}

export function ContactFormClient() {
  return (
    <Suspense fallback={<EnquiryForm defaultProduct="" />}>
      <ContactFormInner />
    </Suspense>
  );
}
