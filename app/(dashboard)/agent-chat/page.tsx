import { AgentChatView } from "@/components/modules/AgentChatView";
import { MOCK_AGENT_CHAT, QUICK_ACTIONS } from "@/mocks/agentChat";

export default function AgentChatPage() {
  return (
    <AgentChatView
      initialMessages={MOCK_AGENT_CHAT}
      quickActions={QUICK_ACTIONS}
      freeMessagesRemaining={1000}
      freeMessagesTotal={1000}
    />
  );
}
