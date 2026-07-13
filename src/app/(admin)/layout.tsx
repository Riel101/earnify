import { Navbar } from "@/components/navbar";
import { AdminSidebar } from "@/components/admin-sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <AdminSidebar />
      <main className="min-h-[calc(100vh-4rem)] pt-16 pl-64 transition-all duration-300">
        <div className="mx-auto max-w-7xl p-6">
          {children}
        </div>
      </main>
    </>
  );
}
