import SideNav from "../ui/dashboard/sidenav";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <main className="flex-1">{children}</main>
    </div>
  );
}
