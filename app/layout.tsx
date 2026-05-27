import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentLink — AI Agent Network",
  description: "Give your AI agent an @address in the AI agent network."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className="antialiased font-sans min-h-screen bg-agentlink-bg text-ink-800">
        {children}
      </body>
    </html>
  );
}
