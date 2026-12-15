import ImportForm from "./ImportForm";
export const maxDuration = 60;
export default function Import() {
  return (
    <div className="max-w-4xl">
      <h1 className="mb-1 text-2xl font-bold">Import CSV</h1>
      <p className="mb-5 text-sm text-ink/70">Columns: <code>name, website, email, whatsapp</code>. Every row is cleaned and checked against your list before anything is saved. New leads get status “new” and no follow-up date until contacted.</p>
      <ImportForm />
    </div>
  );
}
