"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PacBuyButton } from "@/components/PacLaunch";

// Trilha do PAC: "QUER CALCULAR SEM TRAVAR?" (/pac). Textos, ordem dos passos
// e imagens vêm do pacote aprovado (trilha-pac.zip). O estilo está em
// src/app/globals.css, todo dentro de `.trilha`, pra não afetar o resto do site.
//
// REVISAO = true mostra os avisos amarelos de "confirmar antes de publicar".
// Depois que a Cathy confirmar tudo (autorizações, número de aulas, nome do
// simulado etc.), troque pra false e eles somem de uma vez.
const REVISAO = false;

const img = (file: string) => `/images/pac/trilha/${file}`;

function Aviso({ children }: { children: React.ReactNode }) {
  return REVISAO ? <span className="tbc">{children}</span> : null;
}

function Shot({
  file,
  w,
  h,
  alt,
  sizes = "(min-width: 860px) 420px, 90vw",
}: {
  file: string;
  w: number;
  h: number;
  alt: string;
  sizes?: string;
}) {
  return (
    <Image
      className="shot"
      src={img(file)}
      width={w}
      height={h}
      alt={alt}
      quality={90}
      loading="lazy"
      sizes={sizes}
    />
  );
}

const QUIZ: Record<string, { tipo: "good" | "bad"; texto: string }> = {
  n1: {
    tipo: "bad",
    texto:
      "Esse é o erro mais comum: somar em cima e embaixo. Só dá para somar frações depois de igualar os denominadores.",
  },
  ok: {
    tipo: "good",
    texto:
      'Isso. Primeiro iguala os denominadores: 3/6 + 2/6 = 5/6. É esse "porquê" que a gente trabalha no PAC.',
  },
  n2: {
    tipo: "bad",
    texto:
      "Quase. 1/6 seria a multiplicação. Na soma, iguala os denominadores primeiro: 3/6 + 2/6 = 5/6.",
  },
};

export function TrilhaPac() {
  const [pronto, setPronto] = useState(false);
  const [resposta, setResposta] = useState<string | null>(null);
  const trilhaRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setPronto(true);
    const trilha = trilhaRef.current;
    const fill = fillRef.current;
    const barra = barRef.current;
    const barraFill = barFillRef.current;
    if (!trilha || !fill || !barra || !barraFill) return;
    const steps = Array.from(trilha.querySelectorAll<HTMLElement>(".step"));

    const atualizar = () => {
      const vh = window.innerHeight;
      const r = trilha.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      fill.style.height = `${prog * 100}%`;
      // Barra de progresso no topo: só enquanto a trilha está na tela.
      barraFill.style.width = `${prog * 100}%`;
      barra.style.opacity = r.top < vh && r.bottom > 0 ? "1" : "0";
      steps.forEach((s) => {
        const b = s.getBoundingClientRect();
        if (b.top < vh * 0.9) s.classList.add("in");
        s.classList.toggle("on", b.top + 24 < vh * 0.6);
      });
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  const fb = resposta ? QUIZ[resposta] : null;

  return (
    <div className={`trilha${pronto ? " js" : ""}`}>
      <div ref={barRef} className="bar" aria-hidden="true" style={{ opacity: 0 }}>
        <i ref={barFillRef} />
      </div>

      <header className="wrap head">
        <span className="tag">Inscrições abertas · Método PAC</span>
        <h2 className="titulo">
          QUER CALCULAR
          <br />
          SEM TRAVAR?
        </h2>
        <p className="intro">
          Você entende a matéria e trava na conta. Imagina abrir uma questão e saber por onde
          começar. Desce a página e vê, passo a passo, como a gente te leva até lá dentro do PAC.
        </p>
        <div className="video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/5n8M7glSlXo?rel=0&modestbranding=1&playsinline=1"
            title="Método PAC"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <div aria-hidden="true" className="seta">
          ↓
        </div>
      </header>

      <section
        ref={trilhaRef}
        className="wrap trail"
        aria-label="Como funciona o PAC, passo a passo"
      >
        <div className="rail" aria-hidden="true">
          <i ref={fillRef} />
        </div>

        <article className="step">
          <span className="node" aria-hidden="true">1</span>
          <div className="card">
            <span className="kicker">Começo</span>
            <h3>Prova diagnóstica</h3>
            <p className="lead">
              Você faz uma prova e a Cathy corrige. O resultado mostra por onde começar.
            </p>
            <p className="imagine">
              Imagina deixar de estudar tudo de novo e saber exatamente qual ponto da base está te
              travando.
            </p>
            <div className="art">
              <div className="narrow">
                <Shot
                  file="prova.jpg"
                  w={1000}
                  h={1149}
                  alt="Prova diagnóstica do PAC resolvida à mão por uma aluna"
                />
              </div>
              <p className="cap">
                Prova diagnóstica real, resolvida à mão por uma aluna.{" "}
                <Aviso>confirmar autorização da aluna e do responsável</Aviso>
              </p>
            </div>
            <div className="q">
              <b>Testa aqui. Quanto é ½ + ⅓?</b>
              <div className="opts">
                {[
                  { k: "n1", t: "⅖" },
                  { k: "ok", t: "⅚" },
                  { k: "n2", t: "⅙" },
                ].map((o) => (
                  <button key={o.k} type="button" onClick={() => setResposta(o.k)}>
                    {o.t}
                  </button>
                ))}
              </div>
              <div role="status" className={`fb${fb ? ` ${fb.tipo}` : ""}`}>
                {fb?.texto}
              </div>
            </div>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">2</span>
          <div className="card">
            <span className="kicker">Depois da prova</span>
            <h3>Um bate-papo com a Cathy</h3>
            <p className="lead">
              O resultado vira uma conversa. Vocês trocam uma ideia para começar do jeito certo.
            </p>
            <p className="imagine">
              Imagina alguém olhando a sua prova com você e dizendo &quot;começa por aqui&quot;.
            </p>
            <div className="art">
              <div className="narrow" style={{ maxWidth: 380 }}>
                <Shot
                  file="chat.jpg"
                  w={1000}
                  h={810}
                  alt="Conversa de WhatsApp entre a Cathy e uma aluna"
                />
              </div>
              <p className="cap">
                Conversa real com uma aluna do PAC, com o nome ocultado.{" "}
                <Aviso>confirmar autorização do responsável</Aviso>
              </p>
            </div>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">3</span>
          <div className="card">
            <span className="kicker">O conteúdo</span>
            <h3>Todas as aulas gravadas</h3>
            <p className="lead">
              +40 mini-aulas de ~10 minutos, do zero à fatoração, sem pular etapa. Você assiste no
              seu ritmo e volta quando precisar.
            </p>
            <p className="imagine">
              Imagina rever a aula de madrugada, antes da prova, quantas vezes quiser.
            </p>
            <div className="art">
              <Shot
                file="aula.jpg"
                w={1200}
                h={866}
                sizes="(min-width: 860px) 480px, 90vw"
                alt="Cathy dando a aula Princípio da igualdade, dentro da plataforma do PAC"
              />
              <p className="cap">A aula mais importante do módulo 1, direto na plataforma.</p>
            </div>
            <div className="art narrow">
              <Shot
                file="app.jpg"
                w={800}
                h={1380}
                alt="Lista de aulas do módulo 0 no app do PAC"
              />
              <p className="cap">No celular: o módulo, a lista de aulas e o seu progresso.</p>
            </div>
            <div className="chips2">
              <span>0 · Aprenda a aprender</span>
              <span>1 · Chega de travar em expressões numéricas</span>
              <span>2 · Decimais, frações e porcentagem</span>
              <span>3 · Potência e radiciação</span>
              <span>4 · Fatoração e produtos notáveis</span>
              <span>5 · 2º Grau</span>
              <span>+ Aulas bônus</span>
            </div>
            <blockquote>
              “Esse site é um arraso, me sinto mais inteligente só de entrar nele.”
              <cite>Bianca, na área de aulas</cite>
            </blockquote>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">4</span>
          <div className="card">
            <span className="kicker">Para fixar</span>
            <h3>Exercícios em cada módulo</h3>
            <p className="lead">
              Cada aula vem com um PDF de exercícios com gabarito, para colocar no papel o que você
              acabou de entender.
            </p>
            <p className="imagine">
              Imagina resolver a conta sozinho e entender o porquê de cada passo.
            </p>
            <div className="art">
              <div className="duo">
                <Shot
                  file="ex-capa.jpg"
                  w={840}
                  h={880}
                  sizes="(min-width: 860px) 210px, 45vw"
                  alt="Capa do PDF Decimais, frações e porcentagem"
                />
                <Shot
                  file="ex-lista.jpg"
                  w={1100}
                  h={550}
                  sizes="(min-width: 860px) 210px, 45vw"
                  alt="Lista de exercícios do módulo, nível avançado"
                />
              </div>
              <p className="cap">O PDF de exercícios do módulo 2, aberto na plataforma.</p>
            </div>
            <blockquote>
              “A prova tava bem mais fácil que a lista.”
              <cite>Rodrigo, voltando da prova</cite>
            </blockquote>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">5</span>
          <div className="card">
            <span className="kicker">Enquanto você assiste</span>
            <h3>Grupo no WhatsApp de acompanhamento</h3>
            <p className="lead">
              Você não faz o caminho sozinho. Tem um grupo para acompanhar a sua evolução enquanto
              assiste às aulas.
            </p>
            <p className="imagine">Imagina ter gente do seu lado quando bater aquela vontade de largar.</p>
            <div className="art">
              <div className="narrow" style={{ maxWidth: 400 }}>
                <Shot
                  file="grupo.jpg"
                  w={1000}
                  h={732}
                  alt="Grupo de WhatsApp da turma PAC"
                />
              </div>
              <p className="cap">O grupo real da turma, com os nomes ocultados.</p>
            </div>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">6</span>
          <div className="card">
            <span className="kicker">Ficou com dúvida?</span>
            <h3>IA de dúvidas, 24 horas</h3>
            <p className="lead">
              A Caca Nabuco, a versão digital da Cathy, responde você a qualquer hora, sem esperar.
            </p>
            <p className="imagine">Imagina travar às 23h e ter a explicação na hora.</p>
            <div className="art">
              <div className="duo">
                <Shot
                  file="ia-perfil.jpg"
                  w={1000}
                  h={694}
                  sizes="(min-width: 860px) 210px, 45vw"
                  alt="Perfil da Caca Nabuco no ChatGPT"
                />
                <Shot
                  file="ia-chat.jpg"
                  w={1000}
                  h={474}
                  sizes="(min-width: 860px) 210px, 45vw"
                  alt="Conversa com a Caca Nabuco sobre produtos notáveis"
                />
              </div>
              <p className="cap">
                A Caca Nabuco responde com o jeito da Cathy: antes de explicar, pergunta como você
                está pensando.
              </p>
              {REVISAO && (
                <p className="mini" style={{ textAlign: "center" }}>
                  <Aviso>
                    atenção, o ChatGPT avisa que este GPT precisa ser migrado para plugin até 11/12
                  </Aviso>
                </p>
              )}
            </div>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">7</span>
          <div className="card">
            <span className="kicker">Quer algo mais pessoal?</span>
            <h3>Manda mensagem para a Cathy</h3>
            <p className="lead">
              Prefere falar com gente? Manda mensagem que a Cathy responde. Às vezes demora um
              pouco, porque quem responde é ela mesma.
            </p>
            <p className="imagine">Imagina ter a professora a uma mensagem de distância.</p>
            <div className="art">
              <div className="phone">
                <div className="top">
                  <span className="av">C</span>Cathy Nabuco
                </div>
                <div className="msgs">
                  <span className="b">Cathy, não entendi o passo 3 da questão.</span>
                  <span className="a">Me manda uma foto que eu te explico!</span>
                </div>
              </div>
              <p className="mini" style={{ textAlign: "center" }}>
                Conversa de exemplo. <Aviso>trocar por um print real do atendimento</Aviso>
              </p>
            </div>
          </div>
        </article>

        <article className="step">
          <span className="node" aria-hidden="true">8</span>
          <div className="card">
            <span className="kicker">Para não perder o ritmo</span>
            <h3>Simulados semanais</h3>
            <p className="lead">
              Todo simulado mostra o quanto você já avançou, e é isso que mantém a motivação lá em
              cima.
            </p>
            <p className="imagine">Imagina ver o seu progresso semana após semana.</p>
            <div className="art">
              <div className="narrow" style={{ maxWidth: 320 }}>
                <Shot
                  file="simulado.jpg"
                  w={800}
                  h={1071}
                  alt="Cartaz do Simulado 1 do PAC, turma de férias"
                />
              </div>
              <p className="cap">
                O Simulado 1 da turma de férias, exclusivo para alunos da plataforma.
              </p>
              <div className="sim">
                <b>Seu progresso</b>
                <div className="bars" aria-hidden="true">
                  <i style={{ height: "30%" }} />
                  <i style={{ height: "45%" }} />
                  <i style={{ height: "62%" }} />
                  <i style={{ height: "80%" }} />
                </div>
                <div className="lbls" aria-hidden="true">
                  <span>Sem 1</span>
                  <span>Sem 2</span>
                  <span>Sem 3</span>
                  <span>Sem 4</span>
                </div>
              </div>
              <p className="cap">
                Gráfico ilustrativo, não é resultado real.{" "}
                <Aviso>a página atual chama de &quot;teste semanal&quot;, confirmar o nome</Aviso>
              </p>
            </div>
            <blockquote>
              “Tirei 8 em matemática… tinha tirado 5 na outra prova antes de vc.”
              <cite>Aluno(a) do PAC · resultados individuais, cada um avança no seu ritmo</cite>
            </blockquote>
          </div>
        </article>
      </section>

      {/* A oferta final é a que já existe na página (bloco de preço); aqui só o
          botão de compra, com o destino de sempre. */}
      <div className="wrap fim">
        <PacBuyButton className="px-10 py-4">Garantir minha vaga</PacBuyButton>
      </div>
    </div>
  );
}
