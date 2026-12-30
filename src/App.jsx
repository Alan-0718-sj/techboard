import { useState } from "react";
import "./App.css";
import { Banner } from "./componentes/Banner";
import { FormularioDeEvento } from "./componentes/FormularioDeEvento";
import { Tema } from "./componentes/Tema";
import { CardEvento } from "./componentes/CardEvento";
// No React, componentes são FUNÇÕES

function App() {
  const temas = [
    { id: 1, nome: "front-end" },
    { id: 2, nome: "back-end" },
    { id: 3, nome: "devops" },
    { id: 4, nome: "inteligência artificial" },
    { id: 5, nome: "data science" },
    { id: 6, nome: "cloud" },
  ];

  // É esta linha que cria "eventos" e "setEventos"
  const [eventos, setEventos] = useState([
    {
      id: 1,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no front",
    },
  ]);

  function adicionarEvento(evento) {
    const novoEvento = { ...evento, id: crypto.randomUUID() };
    setEventos((anteriores) => [...anteriores, novoEvento]);
  }

  console.log("eventos =>", eventos);

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner />
      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento} />
      <section className="continer">
        {temas.map((tema) => {
          // se NENHUM evento for deste tema, não mostra a seção
          if (!eventos.some((evento) => evento.tema.id === tema.id)) {
            return null;
          }

          return (
            <section key={tema.id}>
              <Tema tema={tema} />
              <div className="eventos">
                {eventos
                  .filter((evento) => evento.tema.id === tema.id)
                  .map((evento) => (
                    <CardEvento key={evento.id} evento={evento} />
                  ))}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}

export default App;
