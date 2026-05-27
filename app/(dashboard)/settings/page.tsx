import { SettingsView } from "@/components/modules/SettingsView";
import { MOCK_SETTINGS } from "@/mocks/settings";

export default function SettingsPage() {
  return <SettingsView initial={MOCK_SETTINGS} />;
}
