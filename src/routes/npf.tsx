import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/npf")({
	component: NpfLayout,
});

function NpfLayout() {
	return <Outlet />;
}
