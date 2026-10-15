import type { ReactNode } from "react";

/* Client logo symbols, drawn on a 24×24 grid in currentColor.
   Stand-ins until each client supplies its official logo files. */
export const CLIENT_SYMBOLS: Record<string, { mark: ReactNode; bg?: string }> = {
  // Deloitte: the "D." monogram, black with the green dot.
  deloitte: {
    bg: "#000000",
    mark: (
      <>
        <path fillRule="evenodd" d="M3 4h6.5a8 8 0 0 1 0 16H3Zm3.5 3.5v9h3a4.5 4.5 0 0 0 0-9Z" />
        <circle cx="20.5" cy="17.8" r="2.2" fill="#86BC25" />
      </>
    ),
  },
  // Northwind Pharma: a compass star pointing north.
  northwind: {
    mark: (
      <>
        <path d="M12 1.5 14.3 9.7 22.5 12 14.3 14.3 12 22.5 9.7 14.3 1.5 12 9.7 9.7Z" />
        <circle cx="12" cy="12" r="1.6" fill="var(--mark-bg)" />
      </>
    ),
  },
  // Kestrel Bank: a kestrel in flight.
  kestrel: {
    mark: <path d="M12 9.2c1.1-2.6 4.6-4.6 10.5-4.7-2.4 1.9-4.3 4.2-5.4 6.9l2.4-.2c-2.3 1.4-4.3 3.6-5.6 6.5L12 21.5l-1.9-3.8c-1.3-2.9-3.3-5.1-5.6-6.5l2.4.2C5.8 8.7 3.9 6.4 1.5 4.5c5.9.1 9.4 2.1 10.5 4.7Z" />,
  },
  // Sagar Logistics: three ocean waves.
  sagar: {
    mark: (
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M2.5 7.5c2.4 0 2.4-2 4.75-2s2.4 2 4.75 2 2.4-2 4.75-2 2.4 2 4.75 2" />
        <path d="M2.5 12.5c2.4 0 2.4-2 4.75-2s2.4 2 4.75 2 2.4-2 4.75-2 2.4 2 4.75 2" />
        <path d="M2.5 17.5c2.4 0 2.4-2 4.75-2s2.4 2 4.75 2 2.4-2 4.75-2 2.4 2 4.75 2" />
      </g>
    ),
  },
  // Trident Hospitals: a trident.
  trident: {
    mark: (
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 3v5.5a6.5 6.5 0 0 0 13 0V3" />
        <path d="M12 2.5v19" />
        <path d="M8.5 18.5h7" />
      </g>
    ),
  },
};
