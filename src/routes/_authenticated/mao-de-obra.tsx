import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/mao-de-obra")({ component: () => <Outlet /> });
