import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Criterio, Pergunta } from "../dominio/tipos";
import { TelaDePergunta } from "./TelaDePergunta";
import apoioDasPerguntas from "./apoioDasPerguntas.json";

const criterio: Criterio = {
  id: "exemplo",
  nome: "Exemplo",
  descricao: "Exemplo",
  permiteRespostaMultipla: false,
  valores: [{ id: "sim", criterio: "exemplo", rotulo: "Sim" }],
};
const pergunta: Pergunta = {
  id: "P11",
  texto: "Pergunta original",
  criterio: "exemplo",
  bloco: "E",
  ordem: 1,
  estrategiasAfetadas: ["replatform"],
  fontes: [],
};

describe("apoio conceitual da pergunta", () => {
  it("não oferece o controle quando não há apoio", () => {
    render(<TelaDePergunta pergunta={pergunta} criterio={criterio} onResponder={() => {}} />);
    expect(screen.queryByRole("button", { name: "Entenda a pergunta" })).not.toBeInTheDocument();
  });

  it.each(Object.entries(apoioDasPerguntas))(
    "abre e fecha o texto de %s sem registrar respostas",
    (id, dados) => {
      const responder = vi.fn();
      render(
        <TelaDePergunta
          pergunta={{ ...pergunta, id, apoio: dados.apoio }}
          criterio={criterio}
          onResponder={responder}
        />,
      );
      const controle = screen.getByRole("button", { name: "Entenda a pergunta" });
      const painel = document.getElementById(controle.getAttribute("aria-controls") ?? "");
      expect(controle).toHaveAttribute("aria-expanded", "false");
      expect(painel).not.toBeVisible();
      fireEvent.click(controle);
      expect(controle).toHaveAttribute("aria-expanded", "true");
      expect(painel).toBeVisible();
      expect(painel).toHaveTextContent(dados.apoio);
      fireEvent.click(controle);
      expect(painel).not.toBeVisible();
      expect(responder).not.toHaveBeenCalled();
      expect(screen.getByRole("button", { name: /Responder e continuar/ })).toBeDisabled();
    },
  );

  it("recolhe o apoio ao trocar de pergunta", () => {
    const props = { criterio, onResponder: () => {} };
    const { rerender } = render(
      <TelaDePergunta {...props} pergunta={{ ...pergunta, apoio: "Primeiro apoio" }} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Entenda a pergunta" }));
    rerender(
      <TelaDePergunta {...props} pergunta={{ ...pergunta, id: "P15", apoio: "Segundo apoio" }} />,
    );
    expect(screen.getByRole("button", { name: "Entenda a pergunta" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
