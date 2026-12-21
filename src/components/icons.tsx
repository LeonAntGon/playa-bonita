import type { SVGProps } from "react";

const base = (d: string) =>
  function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
        <path d={d} />
      </svg>
    );
  };

export const ArrowLeft = base("M19 12H5m6-6-6 6 6 6");
export const ArrowRight = base("M5 12h14m-6-6 6 6-6 6");
export const Minus = base("M5 12h14");
export const Plus = base("M5 12h14M12 5v14");
export const Menu = base("M4 8h16M4 16h16");
export const Close = base("M6 6l12 12M18 6 6 18");
export const Instagram = base("M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5-1.7v.1");
export const Expand = base("M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7");
export const Check = base("m5 12.5 4.5 4.5L19 7.5");
export const Users = base("M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5ZM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 5.2a3.25 3.25 0 0 1 0 6.1");
export const Bed = base("M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6M6.5 12.5a1.5 1.5 0 1 0 0-.01");
export const Pin = base("M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z");
export const Wave = base("M2 9c2.5 0 2.5-2 5-2s2.500 2 5 2 2.500-2 5-2 2.500 2 5 2M2 15c2.500 0 2.500-2 5-2s2.500 2 5 2 2.500-2 5-2 2.500 2 5 2M2 21c2.500 0 2.500-2 5-2s2.500 2 5 2 2.500-2 5-2 2.500 2 5 2");
export const Compass = base("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.500-12.500-2 5-5 2 2-5 5-2Z");
export const Key = base("M14 10a4 4 0 1 0-3.500 3.970L11 15h2v2h2v2h3v-3l-5.100-5.200A4 4 0 0 0 14 10Zm-4.500-1h.01");
export const Star = base("m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.800L12 16.800 6.800 19.600l1-5.800L3.500 9.700l5.900-.8L12 3.500Z");
export const Mail = base("M4 6h16v12H4V6Zm0 1 8 6 8-6");
export const WhatsApp = (props: SVGProps<SVGSVGElement>) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M19.050 4.910A9.820 9.820 0 0 0 12.040 2c-5.460 0-9.910 4.450-9.910 9.910 0 1.750.46 3.450 1.320 4.950L2.050 22l5.250-1.380a9.900 9.900 0 0 0 4.740 1.210c5.460 0 9.910-4.450 9.910-9.910 0-2.650-1.030-5.140-2.900-7.010Zm-7.010 15.240c-1.480 0-2.930-.4-4.200-1.150l-.3-.18-3.120.82.830-3.040-.2-.31a8.260 8.260 0 0 1-1.260-4.380c0-4.540 3.700-8.240 8.240-8.240 2.200 0 4.270.86 5.820 2.420a8.180 8.180 0 0 1 2.410 5.830c.02 4.540-3.680 8.230-8.220 8.230Zm4.520-6.160c-.25-.12-1.470-.72-1.690-.81-.23-.08-.39-.12-.56.12-.17.25-.64.810-.78.970-.14.170-.29.190-.54.060-.25-.12-1.050-.39-1.990-1.230-.74-.66-1.230-1.470-1.380-1.720-.14-.25-.02-.38.110-.51.110-.11.250-.29.370-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.340-.76-1.840c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.070s.89 2.400 1.010 2.560c.12.17 1.750 2.670 4.230 3.740.59.26 1.050.41 1.410.52.59.19 1.130.16 1.560.1.48-.07 1.470-.6 1.670-1.180.21-.58.21-1.070.14-1.180s-.22-.16-.47-.28Z" />
  </svg>
);
