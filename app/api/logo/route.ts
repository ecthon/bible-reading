import { bibloLogoPngBase64 } from "@/lib/biblo-logo-data";

export function GET() {
  return new Response(Buffer.from(bibloLogoPngBase64, "base64"), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
