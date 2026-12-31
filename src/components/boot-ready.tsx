"use client";

import { useEffect } from "react";

import { BOOT_READY_EVENT } from "@/lib/boot-recovery";

export function BootReady() {
  useEffect(() => {
    window.dispatchEvent(new Event(BOOT_READY_EVENT));
  }, []);

  return null;
}
