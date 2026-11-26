/**
 * Root layout — minimal wrapper for Next.js App Router.
 * The actual locale-aware layout is in [locale]/layout.tsx.
 * This file only exists to satisfy Next.js requirements.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
