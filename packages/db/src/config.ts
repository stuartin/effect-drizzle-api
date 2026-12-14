import path from "node:path";
import { Config } from "effect";

const DEFAULT = path.resolve("./data.db");

console.log({ DEFAULT });

export const DBConfig = Config.all({
  url: Config.String("DB_URL").pipe(Config.withDefault(DEFAULT)),
});
