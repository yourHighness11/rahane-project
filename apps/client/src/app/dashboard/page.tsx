import Nav from "@/components/Nav";
import RouteGuard from "@/components/RouteGuard";

export default function DashboardHome() {
  return (
    <RouteGuard allowed={["ADMIN", "EDITOR", "VIEWER"]}>
      <Nav />
      <div className="p-6">
        <h1 className="text-xl mb-2">Dashboard</h1>
        <p>Role-based navigation appears above.</p>
      </div>
    </RouteGuard>
  );
}
