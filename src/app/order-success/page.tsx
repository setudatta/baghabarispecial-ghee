"use client";

import { Suspense } from "react";
import OrderSuccessContent from "./OrderSuccessContent";

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full mx-auto"></div>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
