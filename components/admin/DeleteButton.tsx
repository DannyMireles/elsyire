"use client";

import { useTransition } from "react";

import { deletePiece } from "@/lib/actions";
import { useToast } from "@/components/ui/toast";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  const { toast } = useToast();
  const [pending, start] = useTransition();

  function confirmDelete() {
    toast({
      title: `Delete “${title}”?`,
      description: "This can’t be undone.",
      variant: "error",
      actions: [
        {
          label: "Delete",
          variant: "primary",
          onClick: () =>
            start(async () => {
              const fd = new FormData();
              fd.set("id", id);
              await deletePiece(fd);
              toast({ title: "Removed", description: `“${title}” is gone.`, variant: "success" });
            }),
        },
        { label: "Keep", variant: "ghost", onClick: () => {} },
      ],
    });
  }

  return (
    <button
      type="button"
      onClick={confirmDelete}
      disabled={pending}
      className="text-ink-faint transition-colors hover:text-berry-deep disabled:opacity-50"
    >
      {pending ? "Removing…" : "Delete"}
    </button>
  );
}
