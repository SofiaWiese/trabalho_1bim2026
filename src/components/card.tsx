export interface CardProps {
  nome: string;
  imagem: string;
  musicasLancadas: number;
  anosDeCarreira: number;
  indicacoesAoGrammy: number;
  musicaMaisOuvida: string;
}

export const Card = ({
  nome,
  imagem,
  musicasLancadas,
  anosDeCarreira,
  indicacoesAoGrammy,
  musicaMaisOuvida,
}: CardProps) => {
  return (
    <div className="card">
      <h3 className="nome">{nome}</h3>
      <img className="imagem" src={imagem} alt={`imagem de ${nome}`}></img>
      <p className="musicas_lancadas">Músicas lançadas: {musicasLancadas}</p>
      <p className="anos_carreira">Anos de carreira: {anosDeCarreira}</p>
      <p className="indicacoes_grammy">Indicações ao Grammy: {indicacoesAoGrammy}</p>
      <p className="musica_ouvida">Música mais ouvida: {musicaMaisOuvida}</p>
    </div>
  );
};
