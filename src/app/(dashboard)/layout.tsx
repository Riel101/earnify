import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <Sidebar />
      <main className="min-h-[calc(100vh-4rem)] pt-16 pl-64 transition-all duration-300">
        <div className="mx-auto max-w-7xl p-6">
          {children}
        </div>
      </main>
    </>
  );
}
