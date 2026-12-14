import { BunRuntime } from "@effect/platform-bun";
import { Console, Effect } from "effect";
import { checkDatabaseHealth } from "../src/HealthCheck";
import { DatabaseLayer } from "../src/Migrations";

const main = Effect.gen(function* () {
  const healthy = yield* checkDatabaseHealth;
  yield* Console.log(healthy ? "Database is healthy" : "Database is unhealthy");
}).pipe(Effect.provide(DatabaseLayer));

BunRuntime.runMain(main);
