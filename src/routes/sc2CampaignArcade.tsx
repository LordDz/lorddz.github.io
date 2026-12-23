import { createFileRoute } from "@tanstack/react-router";
import Sc2CampaignArcade from "#/components/sc2CampaignArcade/Sc2CampaignArcade";

export const Route = createFileRoute("/sc2CampaignArcade")({
	component: Sc2CampaignArcade,
	head: () => ({ meta: [{ title: "SC2 · LordDz" }] }),
});
