import { useState } from "react";
import "./App.css";

import { Card, type CardProps } from "./components/card";
import { cards } from "./cards";

const randomNumber = (min: number, max: number) => {
  return Math.round(Math.random() * (max - min) + min);
};
const valor_inicial={
  nome: "",
  imagem: "",
  musicasLancadas: 0,
  anosDeCarreira: 0,
  indicacoesAoGrammy: 0,
  musicaMaisOuvida: ""
}

function App() {
  const [ganhador, setGanhador] = useState<string>("");
  const [cardUm, setCardUm] = useState<CardProps>(valor_inicial);
  const [cardDois, setCardDois] = useState<CardProps>(valor_inicial);

  function sortear() {
    let num1 = randomNumber(0, 9)
    let num2 = randomNumber(0, 9);
    while (num1 === num2) {
      num2 = randomNumber(0, 9);
    }

    setCardUm(cards[num1]);
    setCardDois(cards[num2]);
    if (cards[num1].indicacoesAoGrammy > cards[num2].indicacoesAoGrammy) {
      setGanhador(cards[num1].nome);
    } else {
      setGanhador(cards[num2].nome);
      
    }
  }

  return (
    <>
    <div className="cards_sorteio">
      <Card
          nome={cardUm.nome}
          imagem={cardUm.imagem}
          musicasLancadas={cardUm.musicasLancadas}
          anosDeCarreira={cardUm.anosDeCarreira}
          indicacoesAoGrammy={cardUm.indicacoesAoGrammy}
          musicaMaisOuvida={cardUm.musicaMaisOuvida}
        />
        <Card
          nome={cardDois.nome}
          imagem={cardDois.imagem}
          musicasLancadas={cardDois.musicasLancadas}
          anosDeCarreira={cardDois.anosDeCarreira}
          indicacoesAoGrammy={cardDois.indicacoesAoGrammy}
          musicaMaisOuvida={cardDois.musicaMaisOuvida}
        />
    </div>
    <button className="button" onClick={sortear}>Sortear</button>

    <h2 className="ganhador">O ganhador é {ganhador}!</h2>

    <div className="cards_galeria">
      {cards.map((item) => (
        <Card
          nome={item.nome}
          imagem={item.imagem}
          musicasLancadas={item.musicasLancadas}
          anosDeCarreira={item.anosDeCarreira}
          indicacoesAoGrammy={item.indicacoesAoGrammy}
          musicaMaisOuvida={item.musicaMaisOuvida}
        />
      ))}
    </div>
    </>
  );
}

export default App;
