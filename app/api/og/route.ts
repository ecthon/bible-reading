import { bibloOgPngBase64 } from "@/lib/biblo-og-data";

export function GET() {
  return new Response(Buffer.from(bibloOgPngBase64, "base64"), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
