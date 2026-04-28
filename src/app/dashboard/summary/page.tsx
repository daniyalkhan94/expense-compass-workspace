import { DashboardSectionView } from "@/components/dashboard-section-view";
import { DashboardShell } from "@/components/dashboard-shell";

export default function SummaryPage() {
  return (
    <DashboardShell activeSection="summary">
      <DashboardSectionView
        eyebrow="Summary"
        title="Review your spending patterns in a cleaner summary view."
        description="This section brings together the most important signals from the dashboard so you can understand spending rhythm and category mix quickly."
        cards={[
          {
            label: "Weekly rhythm",
            value: "Trend focus",
            detail: "Use weekly movement to understand when spending rises or settles across the month.",
          },
          {
            label: "Category mix",
            value: "Balanced view",
            detail: "Summary cards highlight where the largest share of spending is landing right now.",
          },
          {
            label: "Top signals",
            value: "Quick reading",
            detail: "Keep the most useful totals and patterns available without turning the page into a dense report.",
          },
        ]}
      />
    </DashboardShell>
  );
}
