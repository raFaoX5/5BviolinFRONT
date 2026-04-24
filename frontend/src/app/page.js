import { TopbarMenu } from "@/components/topbar-menu";

export default function Home() {
  const jogadores = [
    {
      nome: "Kylian Mbappé",
      imagem: "https://www.transfermarkt.com.br/kylian-mbappe/profil/spieler/342229",
      nota: 9.5,
    },
    {
      nome: "Erling Haaland",
      imagem: "https://img.a.transfermarkt.technology/portrait/big/418560-1709108116.png?lm=1",
      nota: 9.2,
    },
    {
      nome: "Neymar Jr",
      imagem: "https://img.a.transfermarkt.technology/portrait/big/68290-1692601435.jpg?lm=1",
      nota: 8.7,
    },
  ];

  return (
    <>
      <TopbarMenu />

      <h1 className="text-3xl font-bold ">Jogadores</h1>

      <div className="grid md:grid-cols-3 gap-2">
        {jogadores.map((jogador, i) => (
          <div key={i}>
            <img
              src={jogador.imagem}
              alt={jogador.nome}
              className="w-full h-65"
            />

            <div>
              <h2 className="text-xl font-semibold">{jogador.nome}</h2>
              <p>Nota: {jogador.nota}/10</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}