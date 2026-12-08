/**
 * Original pixel-art avatar (a camera-holding student) drawn from a
 * character grid, so it stays crisp at any size and needs no image file.
 * To swap in a real photo, set `profile.photoUrl`.
 */

const GRID = [
  "........HHHHHHHH........",
  "......HHHHHHHHHHHH......",
  ".....HHHhhhHHHHHHHH.....",
  "....HHHhhHHHHHHHHHHH....",
  "...HHHhHHHHHHHHHHHHHH...",
  "...HHHHHHHHHHHHHHHHHH...",
  "..HHHHHHSSHHHHHSSHHHHH..",
  "..HHHHHSSSSHHHSSSSHHHH..",
  "..HHHHSSSSSSSSSSSSSHHH..",
  "..HHHSSggggSSSSggggSHH..",
  "..HHHSgEEggggggEEgSSHH..",
  "..HHHSgEegSSSSgEegSSHH..",
  "..HHHSSggggSSSSggggSHH..",
  "..HHHSSSSSSMMSSSSSSSHH..",
  "..HHHHSSSSSSSSSSSSSHHH..",
  "..HHHHHsSSSSSSSSSsHHHH..",
  "..HHHHHHssSSSSSssHHHHH..",
  ".HHHHHHHHHsSSSsHHHHHHHH.",
  ".HHHHPPPPPLSSSLPPPPPHHH.",
  ".HHPPPPPPPPLLLPPPPPPPHH.",
  "..PPPPCCCCCCCCCCCPPPPP..",
  ".PPPSSCcccGGGcccCSSPPPP.",
  ".PPPSSCccGXGGGccCSSPPPP.",
  ".PPPPPCcccGGGcccCPPPPPP.",
  ".ppppppCCCCCCCCCCCppppp.",
];

const PALETTE: Record<string, string> = {
  H: "#16101f",
  h: "#4a3577",
  S: "#efc4a0",
  s: "#cf987a",
  E: "#120b1a",
  e: "#a77bff",
  B: "#e9899f",
  M: "#b4536d",
  g: "#c9c4d6",
  P: "#1f1b27",
  p: "#141119",
  L: "#3a3446",
  C: "#221d2b",
  c: "#3d3550",
  G: "#a77bff",
  X: "#ffffff",
};

interface PixelAvatarProps {
  className?: string;
  title?: string;
}

export function PixelAvatar({ className, title = "Pixel-art avatar of Freesia with glasses and a camera" }: PixelAvatarProps) {
  const rects: React.ReactNode[] = [];
  GRID.forEach((row, y) => {
    // merge horizontal runs of the same color into one rect (fewer nodes)
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      if (ch !== "." && PALETTE[ch]) {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={PALETTE[ch]} />);
      }
      x += w;
    }
  });

  return (
    <svg
      viewBox={`0 0 ${GRID[0].length} ${GRID.length}`}
      className={className}
      shapeRendering="crispEdges"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {title && <title>{title}</title>}
      {rects}
    </svg>
  );
}
