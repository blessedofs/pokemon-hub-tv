// The generated catalog may contain a generic search URL for these movies.
// Match the provider's movie numbers so the homepage and Pokémon profiles agree.
const MOVIE_MEDIA_SLUGS = new Map([
  [
    2,
    "pokemon-movie-2000-power-of-one"
  ],
  [
    3,
    "pokemon-movie-3-spell-of-unown"
  ],
  [
    4,
    "pokemon-movie-4ever-celebi-voice-of-forest"
  ],
  [
    5,
    "pokemon-movie-heroes-laios-latias"
  ],
  [
    8,
    "pokemon-movie-lucario-mystery-of-mew"
  ],
  [
    10,
    "pokemon-movie-rise-of-darkrai"
  ],
  [
    11,
    "pokemon-movie-giratina-sky-warrior"
  ],
  [
    12,
    "pokemon-movie-arceus-jewel-of-life"
  ],
  [
    16,
    "pokemon-movie-genesect-legend-awakened"
  ],
  [
    17,
    "pokemon-movie-diancie-cocoon-of-destruction"
  ],
  [
    18,
    "pokemon-movie-hoopa-clash-of-ages"
  ],
  [
    19,
    "pokemon-movie-volcanion-mechanical-marvel"
  ],
  [
    23,
    "pokemon-movie-secrets-of-jungle"
  ]
]);

function withMovieMedia(item) {
  if ((item.type || item.category) !== "movie-special") return item;
  const number = /^M([0-9]+)$/.exec(item.episode || "");
  const slug = number ? MOVIE_MEDIA_SLUGS.get(Number(number[1])) : undefined;
  if (!slug) return item;

  const watchUrl = "https://www.pokeflix.tv/v/" + slug;
  // Preserve a newer direct mapping or an existing thumbnail from the catalog.
  if (item.watchUrl && item.watchUrl !== watchUrl) return item;
  return {
    ...item,
    watchUrl,
    thumbnail: item.thumbnail || "https://www.pokeflix.tv/static/thumbnails/movies/" + number[1] + ".jpg",
  };
}
