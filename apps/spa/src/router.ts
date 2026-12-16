import { createRouter } from "sv-router";
import AppLayout from "./layouts/AppLayout.svelte";
import Home from "./routes/Home.svelte";
import NotFound from "./routes/NotFound.svelte";

export const { p, navigate, isActive, preload, route } = createRouter({
  "/": Home,
  "/todos": () => import("./routes/Todos.svelte"),
  "*": NotFound,
  layout: AppLayout,
});
