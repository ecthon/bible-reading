import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ nome: string }> },
) {
  const { nome } = await params;
  if (!/^[a-z0-9-]+$/.test(nome)) {
    return new Response("Não encontrado", { status: 404 });
  }
  try {
    const base64 = await readFile(
      path.join(process.cwd(), "public", "medalhas", `${nome}.jpg`),
      "utf8",
    );
    return new Response(Buffer.from(base64, "base64"), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Não encontrado", { status: 404 });
  }
}
