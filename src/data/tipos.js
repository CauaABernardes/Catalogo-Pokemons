// utilidades relacionadas ao "tipo" do pokemon, compartilhadas
// entre o PokemonCard (badge do card) e o App (select de filtro)

// emoji representando cada tipo, usado como ícone visual
export const ICONE_POR_TIPO = {
  Água: "💧",
  Fogo: "🔥",
  Grama: "🌿",
  Inseto: "🐛",
  Psíquico: "🔮",
  Sombrio: "🌑",
  Normal: "⚪",
  Dragão: "🐉",
  Fantasma: "👻",
  Pedra: "🪨",
  Voador: "🕊️",
  Terra: "🌍",
  Fada: "✨",
  Elétrico: "⚡",
  Lutador: "🥊",
};

// ícone genérico pra opção "Todos" do select
export const ICONE_TODOS = "🧩";

export function iconeDoTipo(tipo) {
  return ICONE_POR_TIPO[tipo] ?? "🔹";
}

// transforma "Água" em "agua", "Elétrico" em "eletrico" etc,
// pra virar um nome de classe CSS válido
export function slugTipo(tipo) {
  return tipo
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}