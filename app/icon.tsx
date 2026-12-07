import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: "CORC" em ouro, caixa alta, Merriweather Black (a fonte do h1). */
export default async function Icon() {
  const font = await readFile(
    join(process.cwd(), "assets", "Merriweather-Black.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#e59f14",
          fontFamily: "Merriweather",
          fontWeight: 900,
          fontSize: 25,
          letterSpacing: -1,
        }}
      >
        CORC
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Merriweather", data: font, weight: 900, style: "normal" }],
    },
  );
}
