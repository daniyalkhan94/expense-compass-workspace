import { DashboardSectionView } from "@/components/dashboard-section-view";
import { DashboardShell } from "@/components/dashboard-shell";

export default function ExpensesPage() {
  return (
    <DashboardShell activeSection="expenses">
      <DashboardSectionView
        eyebrow="Expenses"
        title="Keep expense logging simple and easy to review."
        description="This expense page highlights the core flow: add spending quickly, review recent items, and keep each record readable at a glance."
        cards={[
          {
            label: "Quick logging",
            value: "Fast entry",
            detail: "Focus on title, amount, category, merchant, and date without extra clutter.",
          },
          {
            label: "Recent activity",
            value: "Readable list",
            detail: "Each expense stays compact so the feed is easy to scan during daily use.",
          },
          {
            label: "Filtering",
            value: "Clear views",
            detail: "Use simple category and search controls to narrow the list when needed.",
          },
        ]}
      />
    </DashboardShell>
  );
}
