import LegalPage from "../../components/LegalPage";
import { legal } from "../../lib/legal";
export const metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };
export default function Page() { return <LegalPage doc={legal.privacy} />; }
