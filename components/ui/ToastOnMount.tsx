"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { useToast } from "./toast";

/**
 * Fires a single toast when rendered (e.g. after a Server Action redirect adds
 * ?toast=…), then strips the query so a refresh doesn't repeat it.
 */
export default function ToastOnMount({
  message,
  variant = "success",
}: {
  message?: string;
  variant?: "default" | "success" | "error";
}) {
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current || !message) return;
    fired.current = true;
    toast({ title: message, variant });
    router.replace(pathname);
  }, [message, variant, toast, router, pathname]);

  return null;
}
