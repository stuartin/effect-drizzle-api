import { Config } from "effect";

export const SpaConfig = Config.all({
  origin: Config.String("SPA_ORIGIN").pipe(
    Config.withDefault("http://localhost:9000"),
  ),
});
