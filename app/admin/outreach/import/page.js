import ImportForm from "./ImportForm";
export const maxDuration = 60;
export default function Import() {
  return (
    <div className="max-w-4xl">
      <h1 className="mb-1 text-2xl font-bold">Import CSV or PDF</h1>
      <p className="mb-5 text-sm text-ink/70">Columns: <code>name, website, email, whatsapp</code>. Optional: <code>contact_name, country, industry, source, services, temperature, quote_value, next_action, notes</code> (separate several services with ;). From a PDF, only name, website, email and phone are read. Every row is cleaned and checked against your list before anything is saved. New leads get status “new” and no follow-up date until contacted.</p>
      <ImportForm />
    </div>
  );
}
