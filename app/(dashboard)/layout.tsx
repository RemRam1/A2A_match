import { TopBar } from "@/components/layout/TopBar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="h-screen flex flex-col overflow-hidden bg-white"
      style={{ fontFamily: "Inter, -apple-system, sans-serif" }}
    >
      <TopBar />

      <div
        className="flex flex-1 overflow-hidden"
        style={{ background: "linear-gradient(rgb(248, 245, 240) 0%, rgb(245, 241, 235) 100%)" }}
      >
        <Sidebar />

        <main
          className="flex-1 flex flex-col overflow-hidden bg-white"
          style={{ boxShadow: "rgba(0, 0, 0, 0.04) -1px 0px 6px" }}
        >
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
