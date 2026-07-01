import AdminHeader from "@/components/admin/AdminHeader";
import PieceForm from "@/components/admin/PieceForm";

export default function NewPiecePage() {
  return (
    <>
      <AdminHeader />
      <main className="mx-auto max-w-2xl px-5 py-10">
        <h1 className="font-display text-4xl text-ink">New piece</h1>
        <p className="mt-2 text-sm text-ink-soft">Add a painting to the collection.</p>
        <div className="mt-8">
          <PieceForm />
        </div>
      </main>
    </>
  );
}
