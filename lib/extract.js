// Pull plain text out of an uploaded CV (PDF, DOCX or TXT).
import mammoth from "mammoth";
import { extractText, getDocumentProxy } from "unpdf";

export const MAX_BYTES = 4 * 1024 * 1024; // Vercel request bodies top out near 4.5 MB

export async function fileToText(file) {
  const name = (file.name || "").toLowerCase();
  const buf = Buffer.from(await file.arrayBuffer());
  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    const pdf = await getDocumentProxy(new Uint8Array(buf));
    const { text } = await extractText(pdf, { mergePages: true });
    return text;
  }
  if (name.endsWith(".docx")) {
    const { value } = await mammoth.extractRawText({ buffer: buf });
    return value;
  }
  if (name.endsWith(".txt") || file.type === "text/plain") return buf.toString("utf8");
  throw new Error("Unsupported file type. Upload a PDF, DOCX or TXT file.");
}
