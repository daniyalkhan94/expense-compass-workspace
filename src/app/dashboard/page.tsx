import { DashboardShell } from "@/components/dashboard-shell";
import { ExpenseTrackerDashboard } from "@/components/expense-tracker-dashboard";

export default function DashboardPage() {
  return (
    <DashboardShell activeSection="dashboard">
      <ExpenseTrackerDashboard />
    </DashboardShell>
  );
}
