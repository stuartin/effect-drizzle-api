import { layer as PlatformCryptoLayer } from "@effect/platform-bun/BunCrypto";
import { DatabaseLayer } from "@repo/db/Migrations";
import { TodoRepository } from "@repo/db/TodoRepository";
import { Layer } from "effect";

export { TodoRepository };

export const TodoRepositoryLayer = TodoRepository.layer.pipe(
  Layer.provide([DatabaseLayer, PlatformCryptoLayer]),
);
