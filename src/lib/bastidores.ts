import studio from "@/assets/bastidores-3036.jpg.asset.json";
import piano from "@/assets/bastidores-3038.jpg.asset.json";
import cameras from "@/assets/bastidores-3147.jpg.asset.json";
import live from "@/assets/bastidores-3610.jpg.asset.json";
import monitors from "@/assets/bastidores-3750.jpg.asset.json";
import interval from "@/assets/bastidores-4798.jpg.asset.json";
import video from "@/assets/bastidores-palco.mp4.asset.json";
import poster from "@/assets/bastidores-palco-capa.jpg.asset.json";
import camera from "@/assets/bastidores-camera-preparacao.jpg.asset.json";
import detail from "@/assets/bastidores-camera-detalhe.jpg.asset.json";
import team from "@/assets/bastidores-equipe-estudio.jpg.asset.json";
import setup from "@/assets/bastidores-montagem-set.jpg.asset.json";
import scene from "@/assets/bastidores-cena-filmagem.jpg.asset.json";
import editing from "@/assets/edicao-01.jpg.asset.json";
import jay from "@/assets/bastidores-jay-windows.mp4.asset.json";
import jayPoster from "@/assets/bastidores-jay-windows-capa.jpg.asset.json";

export type Bastidor = { type: "photo"; src: string; cap: string } | { type: "video"; src: string; poster: string; cap: string };

export const bastidores: Bastidor[] = [
  { type: "photo", src: studio.url, cap: "Preparação no estúdio" },
  { type: "video", src: video.url, poster: poster.url, cap: "Bastidores da captação ao vivo" },
  { type: "photo", src: piano.url, cap: "Gravação musical em estúdio" },
  { type: "photo", src: cameras.url, cap: "Câmeras e enquadramentos" },
  { type: "photo", src: camera.url, cap: "Preparação da câmera para a gravação" },
  { type: "video", src: jay.url, poster: jayPoster.url, cap: "Jay Bone, Windows" },
  { type: "photo", src: live.url, cap: "Operação de transmissão ao vivo" },
  { type: "photo", src: editing.url, cap: "Montagem e revisão do material audiovisual" },
  { type: "photo", src: monitors.url, cap: "Monitoramento e corte ao vivo" },
  { type: "photo", src: team.url, cap: "Equipe nos bastidores do estúdio" },
  { type: "photo", src: detail.url, cap: "Ajuste de câmera e enquadramento" },
  { type: "photo", src: scene.url, cap: "Cena em preto e branco" },
  { type: "photo", src: setup.url, cap: "Montagem de luz, câmeras e monitores" },
  { type: "photo", src: interval.url, cap: "Intervalo entre gravações" },
];