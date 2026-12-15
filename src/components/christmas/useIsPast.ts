"use client";

import { useEffect, useState } from "react";
import { christmas } from "@/lib/christmas";

/** Checked in the browser, so the switch happens without a redeploy. */
export function useIsPast() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    setPast(Date.now() >= new Date(christmas.endsAt).getTime());
  }, []);
  return past;
}
