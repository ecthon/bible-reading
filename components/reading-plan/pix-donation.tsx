"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

function field(id: string, value: string) {
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

function crc16(payload: string) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function pixPayload(key: string) {
  const merchant = field("00", "br.gov.bcb.pix") + field("01", key);
  const base =
    field("00", "01") +
    field("26", merchant) +
    field("52", "0000") +
    field("53", "986") +
    field("58", "BR") +
    field("59", "ECTHON") +
    field("60", "MANAUS") +
    field("62", field("05", "***")) +
    "6304";
  return base + crc16(base);
}

export function PixDonation() {
  const key = process.env.NEXT_PUBLIC_PIX_KEY;
  const [copied, setCopied] = useState(false);
  if (!key) return null;
  const payload = pixPayload(key);

  async function copy() {
    await navigator.clipboard.writeText(key!);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-5 rounded-3xl bg-muted/60 p-4 text-center">
      <p className="text-sm font-semibold">Apoiar o desenvolvimento</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Se o app te ajuda, você pode doar qualquer valor via Pix.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(payload)}`}
        alt="QR code Pix para doação"
        width={180}
        height={180}
        className="mx-auto mt-4 rounded-2xl bg-white p-2"
      />
      <Button type="button" onClick={copy} className="mt-4 h-11 w-full rounded-full">
        {copied ? "Chave copiada ✓" : "Copiar chave Pix"}
      </Button>
    </div>
  );
}
