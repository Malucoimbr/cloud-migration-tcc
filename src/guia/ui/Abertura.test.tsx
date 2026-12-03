import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Abertura } from "./Abertura";

describe("Abertura", () => {
  it("declara público-alvo, definição de PME e conteúdo provisório (Requisito 4.1)", () => {
    render(<Abertura onIniciar={() => {}} />);

    expect(screen.getByRole("heading", { name: /A quem o Guia se destina/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /A quem o Guia se destina/i }));
    expect(screen.getByText(/gestores de TI/i)).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: /Definição de PME adotada/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Definição de PME adotada/i }));
    expect(screen.getByText(/menos de 250 funcionários/i)).toBeInTheDocument();
    expect(screen.getByText(/\[RoyPatil2023\]/)).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /Apoio à decisão e limitações/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Apoio à decisão e limitações/i }));
    expect(screen.getByText(/não substitui uma avaliação\s+especializada/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Estimativa de custos/i })).toBeInTheDocument();
  });

  it("rotula a região pelo próprio título e mantém os níveis em ordem", () => {
    render(<Abertura onIniciar={() => {}} />);

    const regiao = screen.getByRole("region", { name: /Qual estratégia de migração/i });
    expect(regiao).toBeInTheDocument();
    expect(regiao.querySelector("h1")).toHaveTextContent("Qual estratégia de migração");
    // Duas seções h2; três etapas e quatro cabeçalhos de acordeão h3.
    expect(regiao.querySelectorAll("h2")).toHaveLength(2);
    expect(regiao.querySelectorAll("h3")).toHaveLength(7);
    expect(regiao.querySelectorAll('[aria-expanded="false"]')).toHaveLength(4);
  });

  it("aciona o início da sessão pelo botão", async () => {
    const onIniciar = vi.fn();
    render(<Abertura onIniciar={onIniciar} />);

    const botao = screen.getByRole("button", { name: /Iniciar avaliação/i });
    botao.click();

    expect(onIniciar).toHaveBeenCalledTimes(1);
  });
});
