import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

const filename = "Siddhartha_Kumar_Full_Stack_Developer.pdf";

export async function GET() {
  const pdf = await readFile(path.join(process.cwd(), "public", filename));

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
