import { DashboardSectionView } from "@/components/dashboard-section-view";
import { DashboardShell } from "@/components/dashboard-shell";

export default function BudgetsPage() {
  return (
    <DashboardShell activeSection="budgets">
      <DashboardSectionView
        eyebrow="Budgets"
        title="See where each category stands against your plan."
        description="The budgets page keeps category limits clear so you can tell which spending areas are comfortable and which ones need attention."
        cards={[
          {
            label: "Category limits",
            value: "Organized",
            detail: "Each budget is grouped by category so monthly targets feel practical and easy to maintain.",
          },
          {
            label: "Progress",
            value: "Visual status",
            detail: "Progress bars help you read category pressure without digging through raw numbers.",
          },
          {
            label: "Monthly target",
            value: "One reference",
            detail: "Keep a single monthly target in view while comparing category-level performance.",
          },
        ]}
      />
    </DashboardShell>
  );
}
