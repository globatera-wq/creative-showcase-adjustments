import studio from "@/assets/bastidores-3036.jpg.asset.json";
import piano from "@/assets/bastidores-3038.jpg.asset.json";
import cameras from "@/assets/bastidores-3147.jpg.asset.json";
import live from "@/assets/bastidores-3610.jpg.asset.json";
import monitors from "@/assets/bastidores-3750.jpg.asset.json";
import interval from "@/assets/bastidores-4798.jpg.asset.json";
import video from "@/assets/bastidores-palco.mp4.asset.json";
import poster from "@/assets/bastidores-palco-capa.jpg.asset.json";
import concert from "@/assets/img00.jpg.asset.json";
import set from "@/assets/img04.jpg.asset.json";

export type Bastidor = { type: "photo"; src: string; cap: string } | { type: "video"; src: string; poster: string; cap: string };

export const bastidores: Bastidor[] = [
  { type: "photo", src: studio.url, cap: "Preparação no estúdio" },
  { type: "video", src: video.url, poster: poster.url, cap: "Bastidores da captação ao vivo" },
  { type: "photo", src: piano.url, cap: "Gravação musical em estúdio" },
  { type: "photo", src: cameras.url, cap: "Câmeras e enquadramentos" },
  { type: "photo", src: concert.url, cap: "Filmagem ao vivo · Sala de concerto" },
  { type: "photo", src: live.url, cap: "Operação de transmissão ao vivo" },
  { type: "photo", src: monitors.url, cap: "Monitoramento e corte ao vivo" },
  { type: "photo", src: set.url, cap: "No set, câmera em mãos" },
  { type: "photo", src: interval.url, cap: "Intervalo entre gravações" },
];