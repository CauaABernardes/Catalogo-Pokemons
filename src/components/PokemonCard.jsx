import { iconeDoTipo, slugTipo } from "../data/tipos";

export default function PokemonCard({ pokemon, favoritado, onToggleFavorito }) {
  const { nome, tipo, descricao, imagem } = pokemon;
  const classeTipo = `card--tipo-${slugTipo(tipo)}`;
  const iconeTipo = iconeDoTipo(tipo);

  return (
    <li className={`card ${classeTipo} ${favoritado ? "card--favorito" : ""}`}>
      <img src={imagem} alt={`Imagem oficial do pokémon ${nome}`} className="card__img" />

      <div className="card__conteudo">
        <div className="card__cabecalho">
          <h3>{nome}</h3>
          <span className="card__tipo">
            <span aria-hidden="true">{iconeTipo}</span> {tipo}
          </span>
        </div>

        <p className="card__descricao">{descricao}</p>

        <button
          type="button"
          className="card__botao"
          onClick={() => onToggleFavorito(pokemon.id)}
          aria-pressed={favoritado}
        >
          {favoritado ? "★ Favoritado" : "☆ Favoritar"}
        </button>
      </div>
    </li>
  );
}