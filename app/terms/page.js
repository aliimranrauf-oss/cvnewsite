import LegalPage from "../../components/LegalPage";
import { legal } from "../../lib/legal";
export const metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };
export default function Page() { return <LegalPage doc={legal.terms} />; }
