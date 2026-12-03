/**
 * Tela de abertura (tarefa 7.1; Requisito 4.1, Seções 1 e 2.4 do design).
 *
 * É a única tela exibida antes de qualquer pergunta, e existe por um motivo:
 * o usuário precisa saber o que o Guia se propõe a fazer, para quem ele foi
 * feito e sobre que evidência ele opera **antes** de responder qualquer coisa.
 * Daí as três declarações obrigatórias do Requisito 4.1 — público-alvo,
 * definição de PME adotada e o aviso de que o conteúdo decisório é provisório
 * porque a Rapid Review está em andamento.
 *
 * O texto é fixo aqui de propósito. Ele não é conteúdo decisório: não move
 * estratégia, não depende de regra e não é lido no início da sessão — ao
 * contrário, é o que o usuário lê **antes** de a sessão existir, e portanto
 * antes de haver conteúdo carregado (Requisito 5.2). As listas que dependem das
 * estratégias recomendadas ficam no encerramento e são conteúdo (tarefa 7.4).
 *
 * Acessibilidade: a tela é uma `section` rotulada pelo próprio título, os
 * títulos descem um nível por vez a partir do `h1` da aplicação, e o botão de
 * início é o único controle — nada de foco roubado na montagem.
 */

/** Identificador do título da abertura, usado para rotular a região. */
const ID_TITULO = "abertura-titulo";

export interface AberturaProps {
  /**
   * Aciona a abertura da sessão, que carrega o conteúdo vigente e leva à
   * primeira pergunta (Requisito 1.1). Quem decide o que acontece é a
   * aplicação; esta tela apenas declara o escopo e sai da frente.
   */
  onIniciar: () => void;
}

import {
  ClipboardList,
  Scale,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Info,
  ArrowRight,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../../components/ui/accordion";
import { Reveal } from "./Reveal";

const ETAPAS = [
  {
    numero: "01",
    titulo: "Responda às perguntas",
    texto: "Informe características da aplicação e do contexto da empresa.",
    icone: ClipboardList,
  },
  {
    numero: "02",
    titulo: "Avalie as estratégias",
    texto:
      "O sistema analisa suas respostas utilizando regras fundamentadas em estudos da literatura científica.",
    icone: Scale,
  },
  {
    numero: "03",
    titulo: "Conheça os resultados",
    texto: "Consulte as estratégias avaliadas e as justificativas relacionadas ao seu cenário.",
    icone: CheckCircle2,
  },
];

const SOBRE = [
  {
    id: "abertura-publico",
    titulo: "A quem o Guia se destina",
    destaque: "Gestores de TI e tomadores de decisão de pequenas e médias empresas.",
    detalhe: (
      <>
        Inclui proprietários, administradores e demais tomadores de decisão que avaliam migrar uma
        aplicação para a nuvem. O Guia não exige medições contínuas nem inventário automatizado.
        Quando uma informação não estiver disponível, você pode responder <q>não sei</q>.
      </>
    ),
  },
  {
    id: "abertura-pme",
    titulo: "Definição de PME adotada",
    destaque: "Empresa independente com menos de 250 funcionários.",
    detalhe: (
      <>
        Conforme a definição adotada de [RoyPatil2023], única fonte do corpus a definir o termo.
        Parte da evidência de custo e de risco vem de organizações acima desse porte, e as
        estratégias sustentadas apenas por essa evidência aparecem marcadas no resultado.
      </>
    ),
  },
  {
    id: "abertura-apoio",
    titulo: "Apoio à decisão e limitações",
    destaque: "A decisão final é sua.",
    detalhe: (
      <>
        O Guia apoia sua decisão, mas não substitui uma avaliação especializada. As recomendações
        são baseadas em regras derivadas de 17 estudos e nas respostas fornecidas por você. Mais de
        uma estratégia pode ser adequada ao mesmo cenário.
      </>
    ),
  },
  {
    id: "abertura-custo",
    titulo: "Estimativa de custos",
    destaque: "O Guia não calcula valores financeiros.",
    detalhe: (
      <>
        A posição das estratégias não representa quanto cada alternativa custa. Ao final, são
        indicados os principais fatores a considerar numa estimativa de custo. Estimar custo
        exigiria inventário automatizado do ambiente, catálogos de preço do provedor e validação por
        arquitetos: nos estudos que fizeram esse trabalho, o processo passou de dois meses para um
        único cenário.
      </>
    ),
  },
];

export function Abertura({ onIniciar }: AberturaProps) {
  return (
    <section className="abertura" aria-labelledby={ID_TITULO}>
      <section className="abertura-primeira-tela">
        <div className="abertura-brilho" aria-hidden="true" />
        <header className="abertura-cabecalho">
          <span className="abertura-nome">Guia Prático de Suporte à Decisão</span>
          <nav aria-label="Seções" className="abertura-nav">
            <a href="#como">Como funciona</a>
            <a href="#sobre">Sobre o sistema</a>
          </nav>
        </header>
        <div className="abertura-hero">
          <span className="abertura-logo" aria-hidden="true">
            <Cloud />
          </span>
          <h1 id={ID_TITULO}>Qual estratégia de migração faz mais sentido para sua aplicação?</h1>
          <p className="abertura-resumo">
            Responda a perguntas sobre sua aplicação e o contexto da sua empresa para conhecer as
            estratégias de migração para a nuvem mais adequadas ao seu cenário.
          </p>
          <Button size="lg" className="abertura-iniciar" onClick={onIniciar}>
            Iniciar avaliação <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <Button asChild variant="ghost" className="abertura-descer">
          <a href="#como" aria-label="Ir para Como funciona">
            <span>Como funciona</span>
            <ChevronDown aria-hidden="true" />
          </a>
        </Button>
      </section>

      <section id="como" className="abertura-secao" aria-labelledby="abertura-como">
        <div className="abertura-conteiner">
          <Reveal>
            <h2 id="abertura-como">Como funciona</h2>
          </Reveal>
          <ol className="abertura-etapas">
            {ETAPAS.map((etapa, index) => (
              <li key={etapa.numero}>
                <Reveal delay={index === 0 ? 0 : index === 1 ? 1 : 2}>
                  <Card className="abertura-etapa">
                    <div className="abertura-etapa-topo">
                      <span className="abertura-icone" aria-hidden="true">
                        <etapa.icone />
                      </span>
                      <span className="abertura-etapa-numero">{etapa.numero}</span>
                    </div>
                    <h3>{etapa.titulo}</h3>
                    <p>{etapa.texto}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <aside className="abertura-aviso">
              <Info aria-hidden="true" />
              <p>
                <strong>Importante:</strong> O sistema é uma ferramenta de apoio à decisão. Os
                resultados não substituem uma avaliação especializada, e o Guia não realiza
                estimativas de custos monetários.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      <section
        id="sobre"
        className="abertura-secao abertura-sobre"
        aria-labelledby="abertura-sobre"
      >
        <div className="abertura-conteiner">
          <Reveal>
            <h2 id="abertura-sobre">Sobre o sistema</h2>
          </Reveal>
          <Accordion type="multiple" className="abertura-accordions">
            {SOBRE.map((item, index) => (
              <Reveal key={item.id} delay={index === 0 ? 0 : index === 1 ? 1 : index === 2 ? 2 : 3}>
                <AccordionItem value={item.id} className="abertura-item">
                  <AccordionTrigger className="abertura-item-trigger">
                    {item.titulo}
                  </AccordionTrigger>
                  <AccordionContent className="abertura-item-corpo">
                    <p className="abertura-item-destaque">{item.destaque}</p>
                    <p>{item.detalhe}</p>
                  </AccordionContent>
                </AccordionItem>
              </Reveal>
            ))}
          </Accordion>
        </div>
      </section>
    </section>
  );
}
