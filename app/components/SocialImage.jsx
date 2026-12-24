import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "../../lib/site.mjs";

export async function socialImage(title) {
  const image = await readFile(join(process.cwd(), "public/print-preview.jpg"));
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", background: "#e5edfc", width: "100%", height: "100%", padding: 60, color: "#162035" }}>
      {/* Next's social card renderer takes a data URL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img width={340} height={510} alt="" style={{ borderRadius: 20 }} src={`data:image/jpeg;base64,${image.toString("base64")}`} />
      <div style={{ display: "flex", flexDirection: "column", width: 665, marginLeft: 70 }}>
        <div style={{ fontSize: title.length > 65 ? 48 : 64, lineHeight: 1.15 }}>
          {title.length > 115 ? title.slice(0, 112) + "…" : title}
        </div>
        <div style={{ fontSize: 32, color: "#1d4ed8", marginTop: 32 }}>{title === site.name ? site.description : site.name}</div>
      </div>
    </div>
  );
}
