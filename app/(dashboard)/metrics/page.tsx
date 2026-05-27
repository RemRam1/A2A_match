import { MetricsView } from "@/components/modules/MetricsView";
import { MOCK_METRICS } from "@/mocks/metrics";

export default function MetricsPage() {
  return <MetricsView summary={MOCK_METRICS} />;
}
