import { InboxView } from "@/components/modules/InboxView";
import { MOCK_CONVERSATIONS } from "@/mocks/conversations";

export default function InboxPage() {
  // Server-side data fetching will swap to the real backend later;
  // today we feed the same mock the API route returns so SSR matches client state.
  return <InboxView initialConversations={MOCK_CONVERSATIONS} />;
}
