import { useState, useEffect } from "react";
import { pokemons } from "./data/pokemon";
import PokemonCard from "./components/PokemonCard";
import { iconeDoTipo, ICONE_TODOS } from "./data/tipos";
import "./styles/App.css";

// pega os favoritos salvos, se tiver algo la
function carregarFavoritosSalvos() {
  const salvo = localStorage.getItem("pokemon-favoritos");
  if (!salvo) return [];
  try {
    return JSON.parse(salvo);
  } catch {
    return [];
  }
}

export default function App() {
  const [favoritos, setFavoritos] = useState(carregarFavoritosSalvos);
  const [busca, setBusca] = useState("");
  const [tipoSelecionado, setTipoSelecionado] = useState("Todos");
  const [apenasFavoritos, setApenasFavoritos] = useState(false);
  const [tema, setTema] = useState("claro");

  useEffect(() => {
    localStorage.setItem("pokemon-favoritos", JSON.stringify(favoritos));
  }, [favoritos]);

  function toggleFavorito(id) {
    setFavoritos((atual) =>
      atual.includes(id) ? atual.filter((favId) => favId !== id) : [...atual, id]
    );
  }

  // lista de tipos unicos pra montar o select, sem precisar digitar na mao
  const tipos = ["Todos", ...new Set(pokemons.map((p) => p.tipo))];

  const pokemonsFiltrados = pokemons.filter((p) => {
    const bateBusca = p.nome.toLowerCase().includes(busca.toLowerCase());
    const bateTipo = tipoSelecionado === "Todos" || p.tipo === tipoSelecionado;
    const bateFavorito = !apenasFavoritos || favoritos.includes(p.id);
    return bateBusca && bateTipo && bateFavorito;
  });

  return (
    <div className={`app app--${tema}`}>
      <header className="topo">
        <div className="topo__linha">
          <h1>Catálogo Interativo de Pokémons Favoritos</h1>
          <button
            type="button"
            className="botao-tema"
            onClick={() => setTema(tema === "claro" ? "escuro" : "claro")}
          >
            {tema === "claro" ? "🌙 Modo escuro" : "☀️ Modo claro"}
          </button>
        </div>

        <p className="contador" aria-live="polite">
          {favoritos.length} de {pokemons.length} pokémons favoritados
        </p>
      </header>

      <section className="filtros">
        <div className="filtros__campo">
          <label htmlFor="busca">Buscar por nome</label>
          <input
            id="busca"
            type="text"
            placeholder="ex: Greninja"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="filtros__campo">
          <label htmlFor="tipo">Filtrar por tipo</label>
          <div className="select-embrulho">
            <select
              id="tipo"
              value={tipoSelecionado}
              onChange={(e) => setTipoSelecionado(e.target.value)}
            >
              {tipos.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo === "Todos" ? ICONE_TODOS : iconeDoTipo(tipo)} {tipo}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filtros__campo filtros__campo--favoritos">
          <label htmlFor="somente-favoritos">Favoritos</label>
          <button
            id="somente-favoritos"
            type="button"
            className="botao-favoritos"
            onClick={() => setApenasFavoritos((atual) => !atual)}
            aria-pressed={apenasFavoritos}
          >
            {apenasFavoritos ? "★ Mostrando favoritos" : "☆ Mostrar só favoritos"}
          </button>
        </div>
      </section>

      <main>
        {pokemonsFiltrados.length === 0 ? (
          <p className="vazio">
            {apenasFavoritos
              ? "Você ainda não favoritou nenhum Pokémon com esse filtro."
              : "Nenhum Pokémon encontrado."}
          </p>
        ) : (
          <ul className="lista-cards">
            {pokemonsFiltrados.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                favoritado={favoritos.includes(pokemon.id)}
                onToggleFavorito={toggleFavorito}
              />
            ))}
          </ul>
        )}
      </main>

      <footer className="rodape">
        <p>Catálogo feito em React para fins de estudo.</p>
      </footer>
    </div>
  );
}