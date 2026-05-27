import { ProfileRulesView } from "@/components/modules/ProfileRulesView";
import { INVITE_LINKS, PROFILE_BLOCKS, TOBIRA_MEMORY } from "@/mocks/profile";

export default function ProfileRulesPage() {
  return (
    <ProfileRulesView
      profileBlocks={PROFILE_BLOCKS}
      inviteLinks={INVITE_LINKS}
      notes=""
      memory={TOBIRA_MEMORY}
    />
  );
}
