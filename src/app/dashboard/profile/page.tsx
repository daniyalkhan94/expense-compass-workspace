import { DashboardSectionView } from "@/components/dashboard-section-view";
import { DashboardShell } from "@/components/dashboard-shell";

export default function ProfilePage() {
  return (
    <DashboardShell activeSection="profile">
      <DashboardSectionView
        eyebrow="Profile"
        title="Keep your personal dashboard preferences in one place."
        description="Use the profile area as the home for account details, display choices, and the settings that shape how your workspace feels."
        cards={[
          {
            label: "Account",
            value: "Personal details",
            detail: "Name and email live here so the account side of the workspace has a clear destination.",
          },
          {
            label: "Preferences",
            value: "Display choices",
            detail: "Currency and presentation preferences belong in this section for future refinement.",
          },
          {
            label: "Workspace",
            value: "Consistent flow",
            detail: "Profile keeps non-expense settings separate from the daily tracking experience.",
          },
        ]}
      />
    </DashboardShell>
  );
}
