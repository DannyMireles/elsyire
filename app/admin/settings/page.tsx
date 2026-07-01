import AdminHeader from "@/components/admin/AdminHeader";
import ToastOnMount from "@/components/ui/ToastOnMount";
import { saveSettings } from "@/lib/actions";
import { getSettings } from "@/lib/store";

const FIELD =
  "w-full rounded-lg border border-ink/15 bg-paper/60 px-3.5 py-2.5 text-ink outline-none transition-colors focus:border-berry";
const LABEL = "eyebrow mb-2 block";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ toast?: string }>;
}) {
  const { toast } = await searchParams;
  const s = await getSettings();

  return (
    <>
      <ToastOnMount message={toast} />
      <AdminHeader />
      <main className="mx-auto max-w-2xl px-5 py-10">
        <h1 className="font-display text-4xl text-ink">Shop settings</h1>
        <p className="mt-2 text-sm text-ink-soft">Shipping and delivery, applied at checkout.</p>

        <form action={saveSettings} className="mt-8 space-y-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={LABEL} htmlFor="shipping">Flat shipping</label>
              <input id="shipping" name="shipping" type="number" step="0.01" min="0" defaultValue={(s.shippingCents / 100).toString()} className={FIELD} />
            </div>
            <div>
              <label className={LABEL} htmlFor="freeShippingOver">Free shipping over</label>
              <input id="freeShippingOver" name="freeShippingOver" type="number" step="0.01" min="0" defaultValue={s.freeShippingOverCents != null ? (s.freeShippingOverCents / 100).toString() : ""} className={FIELD} placeholder="Leave blank to never" />
            </div>
          </div>

          <div>
            <label className={LABEL} htmlFor="processingTime">Processing / delivery note</label>
            <input id="processingTime" name="processingTime" defaultValue={s.processingTime} className={FIELD} placeholder="Ships in 5–7 business days" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={LABEL} htmlFor="currency">Currency</label>
              <input id="currency" name="currency" defaultValue={s.currency} className={FIELD} placeholder="usd" />
            </div>
            <div>
              <label className={LABEL} htmlFor="allowedCountries">Ships to (country codes)</label>
              <input id="allowedCountries" name="allowedCountries" defaultValue={s.allowedCountries.join(", ")} className={FIELD} placeholder="US, CA, GB" />
            </div>
          </div>

          <button type="submit" className="rounded-full bg-ink px-7 py-3 text-sm text-paper transition-colors hover:bg-berry-deep">
            Save settings
          </button>
        </form>
      </main>
    </>
  );
}
