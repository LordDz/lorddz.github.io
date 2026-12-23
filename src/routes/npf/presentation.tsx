import { createFileRoute } from "@tanstack/react-router";
import NpfPresentation from "#/components/npf/NpfPresentation";

export const Route = createFileRoute("/npf/presentation")({
	component: NpfPage,
	head: () => ({
		meta: [{ title: "NPF Presentation · LordDz" }],
	}),
});

function NpfPage() {
	return <NpfPresentation />;
}
