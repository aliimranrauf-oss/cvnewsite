import LegalPage from "../../components/LegalPage";
import { legal } from "../../lib/legal";
export const metadata = { title: "Disclaimer", alternates: { canonical: "/disclaimer" } };
export default function Page() { return <LegalPage doc={legal.disclaimer} />; }
