import { BunRuntime } from "@effect/platform-bun";
import { Console, Effect } from "effect";
import { MigratedDatabaseLayer } from "../src/Migrations";

const main = Console.log("Database migrations completed").pipe(
  Effect.provide(MigratedDatabaseLayer),
);

BunRuntime.runMain(main);
