"use client";

import { TopbarMenu } from "@/components/topbar-menu";

export default function Informacoes() {
  return (
    <>
      <TopbarMenu />
      <h1 className="text-3xl text-center ">
        Sobre o Craque ou Bagre
      </h1>
      <p className="text-gray-600 text-3xl px-10">
        Este projeto foi desenvolvido para permitir que usuários avaliem jogadores de futebol de forma simples e interativa. A plataforma reúne estatísticas e opiniões com base em diferentes atributos, como velocidade, finalização, força e drible.
        O objetivo é identificar se um jogador é um verdadeiro craque ou apenas um bagre, facilitando a comparação entre jogadores e a troca de opiniões, além de demonstrar a integração entre frontend, backend e banco de dados em uma aplicação web.
      </p>
    </>
  );
}