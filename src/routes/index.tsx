import { Instagram, Linkedin, Youtube } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { bastidores } from "@/lib/bastidores";

import ed04 from "@/assets/edicao-04.jpg.asset.json";
import edNova01 from "@/assets/edicao-nova-01.jpg.asset.json";
import edNova02 from "@/assets/edicao-nova-02.jpg.asset.json";
import edNova03 from "@/assets/edicao-nova-03.jpg.asset.json";
import edNova04 from "@/assets/edicao-nova-04.jpg.asset.json";
import img00 from "@/assets/img00.jpg.asset.json";
import img01 from "@/assets/img01.jpg.asset.json";
import img02 from "@/assets/img02.jpg.asset.json";
import img03 from "@/assets/img03.jpg.asset.json";
import img04 from "@/assets/img04.jpg.asset.json";
import img05 from "@/assets/img05.jpg.asset.json";
import img06 from "@/assets/img06.jpg.asset.json";
import img07 from "@/assets/img07.jpg.asset.json";
import img08 from "@/assets/img08.jpg.asset.json";
import img09 from "@/assets/img09.jpg.asset.json";
import img10 from "@/assets/img10.jpg.asset.json";
import img11 from "@/assets/img11.jpg.asset.json";
import gm00 from "@/assets/gm00.jpg.asset.json";
import gm01 from "@/assets/gm01.jpg.asset.json";
import gm02 from "@/assets/gm02.jpg.asset.json";
import gm03 from "@/assets/gm03.jpg.asset.json";
import gm04 from "@/assets/gm04.jpg.asset.json";
import gm05 from "@/assets/gm05.jpg.asset.json";
import gm06 from "@/assets/gm06.jpg.asset.json";
import gm07 from "@/assets/gm07.jpg.asset.json";
import gm08 from "@/assets/gm08.jpg.asset.json";
import retrato from "@/assets/retrato.jpg.asset.json";
import paulo01 from "@/assets/paulo01.jpg.asset.json";
import paulo02 from "@/assets/paulo02.jpg.asset.json";
import paulo03 from "@/assets/paulo03.jpg.asset.json";
import pgPartitura from "@/assets/paulo-gusmao-partitura.png.asset.json";
import pgFone from "@/assets/paulo-gusmao-fone-violao.png.asset.json";
import pgEstudio from "@/assets/paulo-gusmao-violao-estudio.png.asset.json";
import pauloCapa from "@/assets/paulo-gusmao-capa.jpg.asset.json";
import pauloVideo from "@/assets/paulo-gusmao-videoclipe.mp4.asset.json";
import vid0 from "@/assets/vid0.mp4.asset.json";
import liveBadi01 from "@/assets/live-show-badi-01.png.asset.json";
import liveBadi02 from "@/assets/live-show-badi-02.png.asset.json";
import liveBadi03 from "@/assets/live-show-badi-03.png.asset.json";
import liveBadi04 from "@/assets/live-show-badi-04.png.asset.json";
import liveBadi05 from "@/assets/live-show-badi-05.png.asset.json";
import liveEstudio01 from "@/assets/live-show-estudio-01.jpg.asset.json";
import liveEstudio02 from "@/assets/live-show-estudio-02.jpg.asset.json";
import liveEstudio03 from "@/assets/live-show-estudio-03.jpg.asset.json";
import liveZelia01 from "@/assets/live-show-zelia-01.png.asset.json";
import liveZelia04 from "@/assets/live-show-zelia-04.png.asset.json";
import liveZelia05 from "@/assets/live-show-zelia-05.png.asset.json";
import vid1 from "@/assets/vid1.mp4.asset.json";
import vid2 from "@/assets/vid2.mp4.asset.json";
import vid3 from "@/assets/vid3.mp4.asset.json";
import clipeZe from "@/assets/videoclipe-ze-01.png.asset.json";
import clipeCapuano01 from "@/assets/videoclipe-capuano-01.png.asset.json";
import clipeCapuano02 from "@/assets/videoclipe-capuano-02.png.asset.json";
import clipeCapuano04 from "@/assets/videoclipe-capuano-04.png.asset.json";
import clipeCapuano05 from "@/assets/videoclipe-capuano-05.png.asset.json";
import clipeCapuano06 from "@/assets/videoclipe-capuano-06.png.asset.json";

import softPhotoshop from "@/assets/software-photoshop.png.asset.json";
import softDavinci from "@/assets/software-davinci.png.asset.json";
import softCanva from "@/assets/software-canva.png.asset.json";

const softwares: { name: string; logo?: string; initials?: string; mono?: string }[] = [
  { name: "Photoshop", logo: softPhotoshop.url },
  { name: "DaVinci Resolve", logo: softDavinci.url },
  { name: "Canva", logo: softCanva.url },
  { name: "Pollo.ai", initials: "P", mono: "soft-mono-pollo" },
  { name: "River", initials: "R", mono: "soft-mono-river" },
];
// Links provisórios: trocar pelos perfis reais da Gabi.
const LINKEDIN_URL = "https://www.linkedin.com/in/gabriella-oliveira-a8436284/";
const YOUTUBE_URL = "https://www.youtube.com/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gabi Oliveira — Produtora Audiovisual & Videomaker" },
      {
        name: "description",
        content:
          "Portfólio de Gabi Oliveira: produção audiovisual, videomaking, fotografia, live editing e pós-produção em São Paulo.",
      },
      { property: "og:title", content: "Gabi Oliveira — Produtora Audiovisual & Videomaker" },
      {
        property: "og:description",
        content:
          "Produção audiovisual, captação, fotografia e pós-produção. Projetos, bastidores e workflow de Gabi Oliveira.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const discoTop: { src: string; cap: string }[] = [
  { src: gm00.url, cap: "Gabriela Machado — flauta transversal" },
  { src: gm01.url, cap: "Gabriela Machado — flauta, outro ângulo" },
  { src: gm02.url, cap: "Convidado — sax" },
  { src: gm03.url, cap: "Convidado — boné vermelho, percussão" },
];

const discoBottom: { src: string; cap: string }[] = [
  { src: gm04.url, cap: "Convidada — cavaquinho" },
  { src: gm05.url, cap: "Convidado — violão" },
  { src: gm06.url, cap: "Convidado — sanfona" },
  { src: gm07.url, cap: "Convidada — piano" },
  { src: gm08.url, cap: "Convidado — bateria" },
];



const editList = [
  {
    key: "vid0",
    video: vid0.url,
    poster: img06.url,
    title: "Captação com luz cênica",
    desc: "Edição do material captado com iluminação cênica controlada, priorizando contraste e atmosfera no corte final.",
  },
  {
    key: "vid1",
    video: vid1.url,
    poster: img09.url,
    title: "Cobertura em sala de concerto",
    desc: "Montagem de cobertura multi-câmera em apresentação ao vivo, com foco em ritmo musical e continuidade entre ângulos.",
  },
  {
    key: "vid2",
    video: vid2.url,
    poster: img10.url,
    title: "Captação de detalhe",
    desc: "Corte de planos de detalhe, reforçando textura e proximidade na narrativa visual.",
  },
  {
    key: "vid3",
    video: vid3.url,
    poster: img11.url,
    title: "Setup e ajuste de câmera",
    desc: "Edição do processo técnico de preparação de equipamento, com transições dinâmicas entre etapas.",
  },
];

// Live & Show — mosaico com as 8 fotos
const liveShow: { src: string | null; cap: string }[] = [
  { src: liveEstudio01.url, cap: "Gravação em estúdio com os músicos" },
  { src: liveZelia04.url, cap: "Zélia Duncan ao microfone, no estúdio" },
  { src: liveZelia01.url, cap: "Zélia Duncan sorrindo no estúdio" },
  { src: liveZelia05.url, cap: "Zélia Duncan interpretando no estúdio" },
  { src: liveBadi02.url, cap: "Badi Assad em close ao microfone" },
  { src: liveBadi01.url, cap: "Badi Assad ao vivo, com o violão" },
  { src: liveBadi05.url, cap: "Badi Assad ao vivo, com o músico ao fundo" },
  { src: liveBadi03.url, cap: "Badi Assad com a banda, plano aberto" },
];

const pauloPerfil = { src: paulo01.url, cap: "Paulo Gusmão ao violão e teclado, de perfil" };
const pauloPartitura = { src: paulo02.url, cap: "Paulo Gusmão ao violão, com partitura à frente" };
const pauloFone = { src: paulo03.url, cap: "Paulo Gusmão ao violão, de fone e óculos" };


const areas = [
  {
    title: "Edição",
    text: "Montagem, ritmo e narrativa em pós-produção, com cortes precisos e storytelling visual.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="6" cy="6" r="2.4" />
        <circle cx="6" cy="18" r="2.4" />
        <path d="M8 7.5L20 18M8 16.5L20 6" />
      </svg>
    ),
  },
  {
    title: "Audiovisual",
    text: "Captação e direção de imagem com linguagem cinematográfica, do enquadramento à narrativa visual.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="6" width="15" height="12" rx="1.5" />
        <path d="M17 10l5-3v10l-5-3" />
      </svg>
    ),
  },
  {
    title: "Produção",
    text: "Planejamento, coordenação e execução de produções com foco em organização e eficiência.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="4" y="3" width="16" height="18" rx="1.5" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    title: "Videomaker",
    text: "Captação de imagens com linguagem cinematográfica, direção de fotografia e narrativa visual.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="2.4" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
      </svg>
    ),
  },
  {
    title: "Fotografia",
    text: "Produção de imagens para eventos, campanhas e projetos autorais.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <circle cx="12" cy="12" r="3.6" />
      </svg>
    ),
  },
  {
    title: "Assistência de Produção",
    text: "Apoio completo às equipes durante todas as fases da produção.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 8l3-3h4l2 3h9v10H3z" />
        <path d="M3 8h18" />
      </svg>
    ),
  },
  {
    title: "Live Editing",
    text: "Edição ao vivo / corte ao vivo em mesa de transmissão, com cobertura dinâmica de eventos e transições em tempo real.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 18V9M9 18V5M14 18v-7M19 18v-4" />
      </svg>
    ),
  },
  {
    title: "Pós-produção",
    text: "Montagem, correção de cor, tratamento de imagem, organização e finalização.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 4l16 16M20 4L4 20" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

const workflow = [
  ["01", "Briefing & Imersão", "Entendimento profundo dos objetivos, público e contexto para construir uma estratégia alinhada às expectativas do projeto."],
  ["02", "Planejamento & Orçamento", "Definição do escopo, cronograma, recursos e investimento necessário para uma produção organizada e eficiente."],
  ["03", "Pré-produção", "Desenvolvimento do conceito criativo, roteiro, linguagem visual e planejamento operacional."],
  ["04", "Produção", "Captação de imagens e áudio com excelência técnica e narrativa visual."],
  ["05", "Pós-produção", "Edição, correção de cor, design de som e refinamento final do material audiovisual."],
  ["06", "Entrega", "Exportação e entrega dos arquivos nos formatos ideais, garantindo qualidade e alinhamento aos objetivos do cliente."],
];

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <a href="#top" className="logo">
          Gabi Oliveira
        </a>
        <nav className="site-nav">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#edicao">Edição</a>
          <a href="#live-show">Live &amp; Show</a>
          <a href="#videoclipes">Videoclipes</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="hero-bg" style={{ backgroundImage: `url('${img06.url}')` }} />
          <div className="hero-overlay" />
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-name" style={{ fontSize: "clamp(64px, 9vw, 140px)", lineHeight: 0.92 }}>
                Gabi
                <br />
                Oliveira
              </div>
              <div className="hero-tag">Produtora e Editora Audiovisual</div>
              <h1>Transformando ideias em experiências audiovisuais que conectam pessoas e marcas.</h1>
              <div className="hero-cta">
                <a href="#projetos" className="btn btn-primary">
                  Ver Projetos
                </a>
                <a href="#contato" className="btn btn-ghost">
                  Entrar em Contato
                </a>
              </div>
            </div>
          </div>
          <div className="scroll-cue">
            <span>Role</span>
            <div className="scroll-line" />
          </div>
        </section>

        {/* SOBRE */}
        <section className="section" id="sobre">
          <div className="wrap about">
            <div className="about-media reveal">
              <div className="frame">
                <img src={retrato.url} alt="Retrato de Gabi Oliveira" loading="lazy" />
                <div className="tag">Gabi Oliveira</div>
              </div>
            </div>
            <div className="about-body reveal">
              <div className="eyebrow">Sobre mim</div>
              <h2 className="section-title" style={{ maxWidth: "14ch" }}>
                Gabi Oliveira
              </h2>
              <p>Sou Gabi Oliveira, Produtora Audiovisual, Videomaker e Assistente de Produção Audiovisual.</p>
              <p>
                Transformo momentos, ideias e projetos em narrativas visuais capazes de comunicar, emocionar e gerar
                impacto.
              </p>
              <p>
                Minha atuação combina criatividade, organização e excelência técnica em todas as etapas da produção
                audiovisual, do planejamento à entrega final.
              </p>
              <p>
                Acredito que grandes resultados surgem da colaboração, da atenção aos detalhes e da paixão por contar
                histórias através da imagem. Tenho experiência em produções audiovisuais, fotografia, captação, edição,
                pós-produção e apoio operacional.
              </p>
              <div className="trait-row">
                {["Trabalho em equipe", "Comunicação", "Organização", "Atenção aos detalhes", "Criatividade", "Comprometimento"].map(
                  (t) => (
                    <div className="trait" key={t}>
                      <i />
                      {t}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ATUAÇÃO */}
        <section className="section" id="atuacao">
          <div className="wrap">
            <div className="areas-head reveal">
              <div>
                <div className="eyebrow">O que eu faço</div>
                <h2 className="section-title">Áreas de atuação</h2>
              </div>
              <p className="lede">
                Do planejamento à entrega final, cada etapa conduzida com organização, sensibilidade visual e domínio
                técnico.
              </p>
            </div>
            <div className="areas-grid reveal">
              {areas.map((a) => (
                <div className="area-card" key={a.title}>
                  <div className="area-icon">{a.icon}</div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BASTIDORES */}
        <section className="section" id="bastidores">
          <div className="wrap">
            <div className="areas-head reveal">
              <div>
                <div className="eyebrow">Registros reais de produção</div>
                <h2 className="section-title">Bastidores</h2>
              </div>
              <p className="lede">
                Um recorte do dia a dia em campo, de salas de concerto a estúdios, sempre de olho no enquadramento
                certo.
              </p>
            </div>
          </div>
          <div className="wrap">
            <div className="bastidores-grid reveal">
              {bastidores.map((item) => (
                <figure className={`bastidores-item${item.type === "video" ? " bastidores-video" : ""}`} key={item.src}>
                  {item.type === "video" ? (
                    <video src={item.src} poster={item.poster} controls playsInline preload="metadata" aria-label={item.cap} />
                  ) : (
                    <Button variant="ghost" className="bastidores-photo block h-auto w-full aspect-[4/3] overflow-hidden rounded-none p-0" onClick={() => setLightbox(item.src)} aria-label={`Ampliar: ${item.cap}`}>
                      <img src={item.src} alt={item.cap} loading="lazy" />
                    </Button>
                  )}
                  <figcaption>{item.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section className="section" id="projetos">
          <div className="wrap">
            <div className="areas-head reveal">
              <div>
                <div className="eyebrow">Portfólio</div>
                <h2 className="section-title">Projetos</h2>
              </div>
              <p className="lede">Trabalhos de captação, direção de imagem e pós-produção realizados em campo.</p>
            </div>

            <div className="projects-content reveal">
              <div className="projects-text">
                <div className="pm-kicker">
                  <svg className="arrow" viewBox="0 0 54 12" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M0 6h50M45 1.5L51 6l-6 4.5" />
                  </svg>
                  <h3>Disco Autoral</h3>
                </div>
                <h4>Gabriela Machado</h4>
                <p>
                  <strong>Captação, montagem, edição e finalização audiovisual</strong> de conteúdos produzidos durante
                  o processo de gravação do disco autoral <em>Equilibrando no Acupe</em>, da artista Gabriela Machado.
                </p>
                <p>
                  O projeto foi realizado em dois estúdios em São Paulo. Antes do início das gravações, foi realizada
                  uma reunião de briefing para compreender a proposta artística do disco, suas referências e os
                  objetivos de comunicação do projeto.
                </p>
                <p>A partir desse direcionamento, foram desenvolvidos diferentes conteúdos audiovisuais, incluindo:</p>
                <ul>
                  <li>
                    <strong>Videoclipe</strong> da faixa que dá nome ao disco, <em>Equilibrando no Acupe</em>;
                  </li>
                  <li>
                    <strong>Vídeo em formato documental</strong>, registrando o processo de produção do primeiro disco
                    autoral da artista, com participação dos músicos convidados;
                  </li>
                  <li>
                    <strong>Conteúdos curtos para redes sociais</strong>, desenvolvidos para divulgação do projeto e
                    adaptados aos formatos digitais.
                  </li>
                </ul>
                <p>
                  O trabalho contemplou o registro do processo de gravação e a criação de uma narrativa audiovisual que
                  acompanha e valoriza a identidade artística do projeto.
                </p>
              </div>
              <div className="projects-gallery-top">
                {discoTop.map((f) => (
                  <div className="projects-gallery-item" key={f.cap}>
                    <img src={f.src} alt={f.cap} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>

            <div className="projects-gallery-bottom reveal">
              {discoBottom.map((f) => (
                <div className="projects-gallery-item" key={f.cap}>
                  <img src={f.src} alt={f.cap} loading="lazy" />
                </div>
              ))}
            </div>

            <div className="block-label reveal">
              <h3>Videoclipes</h3>
              <p>Captação, montagem, edição e finalização audiovisual de videoclipes.</p>
            </div>

            <div className="videoclipe-content reveal">
              <div className="videoclipe-left">
                <div className="pm-copy">
                  <div className="pm-kicker">
                    <svg className="arrow" viewBox="0 0 54 12" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path d="M0 6h50M45 1.5L51 6l-6 4.5" />
                    </svg>
                    <h3>Videoclipes</h3>
                  </div>
                  <h4>Paulo Gusmão</h4>
                  <p>
                    Ao longo da parceria com o artista Paulo Gusmão, foram desenvolvidos diferentes projetos de
                    videoclipes, cada um com uma proposta visual e necessidades específicas de gravação.
                  </p>
                  <p>
                    Antes de cada produção, é realizada uma reunião de briefing para compreender a identidade da música,
                    as referências visuais do artista, os instrumentos utilizados e a proposta estética desejada para o
                    vídeo. A partir dessas informações, é planejada a captação de acordo com as características de cada
                    projeto e do estúdio escolhido.
                  </p>
                  <p>
                    Além da produção do videoclipe completo da música, há em alguns projetos de videoclipes captações de{" "}
                    <strong>making of e conteúdos complementares</strong>, que podem ser incorporados ao próprio vídeo ou
                    utilizados na criação de chamadas, teasers e conteúdos para divulgação nas redes sociais.
                  </p>
                  <p>
                    O trabalho busca unir a identidade musical de cada faixa a uma narrativa visual coerente, criando
                    conteúdos que valorizem tanto a performance do artista quanto a atmosfera de cada produção.
                  </p>
                </div>
                <div className="videoclipe-photo-grid">
                  <div className="videoclipe-photo">
                    <img src={pgFone.url} alt="Paulo Gusmão de fone, ao violão e teclado" loading="lazy" />
                  </div>
                  <div className="videoclipe-photo">
                    <img src={pgPartitura.url} alt="Mão segurando a partitura" loading="lazy" />
                  </div>
                  <div className="videoclipe-photo">
                    <img src={pauloPartitura.src} alt={pauloPartitura.cap} loading="lazy" />
                  </div>
                  <div className="videoclipe-photo is-color">
                    <img src={pgEstudio.url} alt="Paulo Gusmão tocando violão no estúdio" loading="lazy" />
                  </div>
                </div>
              </div>
              <div className="videoclipe-video">
                <video
                  src={pauloVideo.url}
                  poster={pauloCapa.url}
                  controls
                  playsInline
                  preload="none"
                  aria-label="Videoclipe vertical de Paulo Gusmão"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

          </div>


        </section>

        {/* EDIÇÃO */}
        <section className="section" id="edicao">
          <div className="wrap">
            <div className="areas-head reveal">
              <div>
                <div className="eyebrow">Portfólio</div>
                <h2 className="section-title">Edição</h2>
              </div>
              <p className="lede">
                Montagem e finalização, do material bruto ao corte final, com identidade visual e ritmo narrativo.
              </p>
            </div>
            <div className="ed-collage reveal">
              {[
                ["ed-a", "Montagem audiovisual e construção da narrativa", edNova01.url],
                ["ed-b", "Correção de cor e tratamento de imagem", edNova04.url],
                ["ed-c", "Seleção de cenas e organização da montagem", edNova02.url],
                ["ed-d", "Revisão de imagem e refinamento do corte", ed04.url],
                ["ed-e", "Edição de performance musical e continuidade", edNova03.url],
              ].map(([cls, cap, src]) => (
                <figure className={`ed-item ${cls}`} key={cls}>
                  <div className="ed-frame">
                    <img src={src} alt={cap} loading="lazy" />
                  </div>
                  <figcaption>{cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* LIVE & SHOW */}
        <section className="section" id="live-show">
          <div className="wrap">
            <div className="areas-head reveal">
              <div>
                <div className="eyebrow">Portfólio</div>
                <h2 className="section-title">Live &amp; Show</h2>
              </div>
              <p className="lede">
                Cobertura ao vivo de shows, concertos e apresentações, com captação e direção de imagem em tempo real e
                precisão técnica sob pressão de palco.
              </p>
            </div>
            <div className="live-layout reveal">
              <div className="live-copy">
                <h3>Show Gravado/Lives</h3>
                <p>
                  Assistente de produção, montagem equipamentos e cenário, câmera,
                  <br />
                  edição(básica) e finalização.
                </p>
                <div className="live-artists">
                  <p>
                    <span>Artista:</span> Zélia Duncan
                  </p>
                  <p>
                    <span>Artista:</span> Badi Assad
                  </p>
                </div>
              </div>
              <div className="live-mosaic">
                {liveShow.map((item, i) =>
                  item.src ? (
                    <div className="live-photo" key={i} onClick={() => setLightbox(item.src)}>
                      <img src={item.src} alt={item.cap} loading="lazy" />
                    </div>
                  ) : (
                    <div className="live-photo pending" key={i}>
                      <span>Foto pendente</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>


        {/* PROCESSO */}

        <section className="section studio-clips" id="videoclipes" aria-labelledby="studio-clips-title">
          <div className="wrap">
            <div className="studio-clips-content reveal">
              <h2 id="studio-clips-title">VideoClipes</h2>
              <p>
                Trabalhos realizados como freelancer para estúdio
                <br />
                <strong>Capitação e Organização dos Arquivos</strong>
              </p>
              <div className="studio-clips-grid">
                {[
                  { src: clipeCapuano06.url, alt: "Baixista tocando no estúdio" },
                  { src: clipeCapuano05.url, alt: "Baterista tocando no estúdio" },
                  { src: clipeCapuano04.url, alt: "Cantora ao microfone no estúdio" },
                  { src: clipeZe.url, alt: "Violonista tocando no estúdio" },
                  { src: clipeCapuano02.url, alt: "Quarteto de cordas no estúdio" },
                  { src: clipeCapuano01.url, alt: "José Capuano cantando ao microfone" },
                ].map((photo) => (
                  <div className="studio-clips-photo" key={photo.src}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section tight panel" id="processo">
          <div className="wrap">
            <div className="reveal" style={{ marginBottom: 50 }}>
              <div className="eyebrow">Como trabalho</div>
              <h2 className="section-title">Workflow</h2>
            </div>
            <div className="workflow-list reveal">
              {workflow.map(([n, t, d]) => (
                <div className="wf-row" key={n}>
                  <div className="wf-num">{n}</div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section">
          <div className="wrap split-2">
            <div className="reveal">
              <div className="eyebrow">Habilidades</div>
              <h2 className="section-title" style={{ maxWidth: "14ch" }}>
                Competências técnicas
              </h2>
              <div className="chip-wrap">
                {["Montagem de Equipamentos", "Captação de Vídeo", "Produção Audiovisual", "Fotografia", "Comunicação", "Organização", "Edição", "Correção de Cor", "Gestão de Arquivos"].map(
                  (c) => (
                    <div className="chip" key={c}>
                      <i />
                      {c}
                    </div>
                  ),
                )}
              </div>
            </div>
            <div className="reveal">
              <div className="eyebrow">Ferramentas</div>
              <h2 className="section-title" style={{ maxWidth: "14ch" }}>
                Softwares
              </h2>
              <div className="soft-row">
                {softwares.map((s) => (
                  <div className="soft-card" key={s.name}>
                    {s.logo ? (
                      <img className="soft-logo" src={s.logo} alt={`Logotipo ${s.name}`} loading="lazy" width={44} height={44} />
                    ) : (
                      <span className={`soft-logo soft-mono ${s.mono}`} aria-hidden="true">{s.initials}</span>
                    )}
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FORMAÇÃO */}
        <section className="section tight panel">
          <div className="wrap split-2">
            <div className="reveal">
              <div className="eyebrow">Formação</div>
              <h2 className="section-title" style={{ maxWidth: "14ch" }}>
                Educação
              </h2>
              <div style={{ marginTop: 34 }}>
                <div className="edu-item">
                  <div className="yr">2013–2015</div>
                  <h3>Audiovisual</h3>
                  <p>Universidade Anhanguera · São Paulo</p>
                </div>
                <div className="edu-item">
                  <div className="yr">2019–2021</div>
                  <h3>Cinema e Multimeios</h3>
                  <p>Universidade Anhembi Morumbi · São Paulo</p>
                </div>
              </div>
            </div>
            <div className="reveal">
              <div className="eyebrow">Idiomas & Interesses</div>
              <h2 className="section-title" style={{ maxWidth: "14ch" }}>
                Fora das câmeras
              </h2>
              <div className="lang-row">
                <div>
                  <span className="name">Português</span>
                  <span className="level">Nativo</span>
                </div>
                <div>
                  <span className="name">Inglês</span>
                  <span className="level">Intermediário</span>
                </div>
              </div>
              <div className="chip-wrap">
                {["Cinema", "Documentários", "Design", "Música", "Cultura", "Redes Sociais"].map((c) => (
                  <div className="chip" key={c}>
                    <i />
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section cta-final panel" id="contato">
          <div className="wrap">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              Vamos conversar
            </div>
            <h2 className="reveal">Vamos transformar sua próxima ideia em uma produção memorável.</h2>
            <p className="lede reveal">
              Se você busca uma profissional comprometida com criatividade, organização e excelência técnica em todas as
              etapas da produção audiovisual, será um prazer colaborar no seu próximo projeto.
            </p>
            <a
              href="https://wa.me/5511950224971?text=Ol%C3%A1%20Gabi%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto%21"
              target="_blank"
              rel="noopener"
              className="btn btn-primary reveal"
            >
              Entrar em Contato
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <div className="foot-name">Gabi Oliveira</div>
              <div className="foot-role">
                Produtora Audiovisual · Videomaker · Assistente de Produção Audiovisual
              </div>
            </div>
            <div className="foot-links">
              <a
                href="https://www.instagram.com/oliveirgabis?igsh=MXNiN2UyaHNueTVmeg=="
                target="_blank"
                rel="noopener"
                className="foot-social"
              >
                <Instagram size={18} aria-hidden="true" />
                Instagram
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener" className="foot-social">
                <Linkedin size={18} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="noopener" className="foot-social">
                <Youtube size={18} aria-hidden="true" />
                YouTube
              </a>
              <a href="https://wa.me/5511950224971" target="_blank" rel="noopener" className="foot-social">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>contato@gabrielaoliveira.com · +55 (11) 95022-4971 · Brasil</span>
            <span>© 2026 Gabi Oliveira. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-close">Fechar ✕</div>
          <img src={lightbox} alt="Imagem ampliada" />
        </div>
      )}
    </>
  );
}

