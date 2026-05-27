import { GuestChatView } from "@/components/modules/GuestChatView";
import { MOCK_GUEST_CARD } from "@/mocks/guestChat";

export default function GuestChatPage() {
  return <GuestChatView initial={MOCK_GUEST_CARD} />;
}
