import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bastidores } from "./bastidores";

describe("Bastidores", () => {
  it("não repete fotos ou vídeos", () => {
    assert.equal(new Set(bastidores.map((item) => item.src)).size, bastidores.length);
  });
  it("mescla as seis fotos enviadas com o vídeo recebido", () => {
    assert.equal(bastidores.filter((item) => item.type === "video").length, 1);
    assert.equal(bastidores.filter((item) => item.type === "photo" && item.src.includes("/bastidores-")).length, 6);
  });
});