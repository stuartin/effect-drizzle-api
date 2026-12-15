import { Config } from "effect";

export const ServerConfig = Config.all({
  port: Config.Number("SERVER_PORT").pipe(Config.withDefault(9000)),
  hostname: Config.String("SERVER_HOST").pipe(Config.withDefault("localhost")),
  idleTimeout: Config.Number("SERVER_IDLE_TIMEOUT").pipe(
    Config.withDefault(120),
  ),
  allowedOrigins: Config.String("SERVER_ALLOWED_ORIGINS").pipe(
    Config.withDefault("http://localhost:3000,http://localhost:9000"),
  ),
});
