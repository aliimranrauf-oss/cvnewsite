import LegalPage from "../../components/LegalPage";
import { legal } from "../../lib/legal";
export const metadata = { title: "Refund Policy", alternates: { canonical: "/refund" } };
export default function Page() { return <LegalPage doc={legal.refund} />; }
