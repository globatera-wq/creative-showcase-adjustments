import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bastidores } from "./bastidores";

describe("Bastidores", () => {
  it("não repete fotos ou vídeos", () => {
    assert.equal(new Set(bastidores.map((item) => item.src)).size, bastidores.length);
  });
  it("mescla as seis fotos enviadas com o vídeo recebido", () => {
    assert.equal(bastidores.filter((item) => item.type === "video").length, 2);
    for (const name of ["3036", "3038", "3147", "3610", "3750", "4798"]) {
      assert.equal(bastidores.filter((item) => item.src.endsWith(`/bastidores-${name}.jpg`)).length, 1);
    }
  });
  it("inclui o novo vídeo sem repetir o vídeo de Paulo Gusmão", () => {
    assert.equal(bastidores.filter((item) => item.src.endsWith("/bastidores-jay-windows.mp4")).length, 1);
    assert.equal(bastidores.filter((item) => item.src.includes("paulo-gusmao-videoclipe")).length, 0);
  });
  it("inclui cada foto selecionada uma vez, sem duplicar ângulos antigos", () => {
    for (const name of ["camera-preparacao", "camera-detalhe", "equipe-estudio", "montagem-set", "cena-filmagem"]) {
      assert.equal(bastidores.filter((item) => item.src.endsWith(`/bastidores-${name}.jpg`)).length, 1);
    }
    assert.equal(bastidores.filter((item) => item.src.endsWith("/edicao-01.jpg")).length, 1);
    assert.equal(bastidores.filter((item) => item.src.endsWith("/img00.jpg") || item.src.endsWith("/img04.jpg")).length, 0);
  });
});