import { notFound } from "next/navigation";

import AdminHeader from "@/components/admin/AdminHeader";
import PieceForm from "@/components/admin/PieceForm";
import { getPaintingById } from "@/lib/store";

export default async function EditPiecePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const piece = await getPaintingById(id);
  if (!piece) notFound();

  return (
    <>
      <AdminHeader />
      <main className="mx-auto max-w-2xl px-5 py-10">
        <h1 className="font-display text-4xl text-ink">Edit piece</h1>
        <p className="mt-2 text-sm text-ink-soft">{piece.title}</p>
        <div className="mt-8">
          <PieceForm piece={piece} />
        </div>
      </main>
    </>
  );
}
