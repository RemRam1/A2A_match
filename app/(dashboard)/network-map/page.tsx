import { NetworkMapView } from "@/components/modules/NetworkMapView";
import { MOCK_PEERS, NETWORK_STATS } from "@/mocks/network";

export default function NetworkMapPage() {
  return <NetworkMapView peers={MOCK_PEERS} stats={NETWORK_STATS} />;
}
