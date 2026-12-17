// Gallery artworks. Files live in /public/gallery. Titles are in i18n (galleryTitles).
// To add an artwork: put the .jpg into public/gallery and add a line here (newest first is fine).
export type Artwork = { id: string; file: string; year: string };

export const artworks: Artwork[] = [
  { id: "not-that-girl", file: "gallery/not-that-girl.jpg", year: "2026" },
  { id: "j-veux", file: "gallery/j-veux.jpg", year: "2026" },
  { id: "are-you-listening", file: "gallery/are-you-listening.jpg", year: "2026" },
  { id: "do-not-cross", file: "gallery/do-not-cross.jpg", year: "2025" },
  { id: "accidental-coffee", file: "gallery/accidental-coffee.jpg", year: "2025" },
  { id: "christmas", file: "gallery/christmas.jpg", year: "2025" },
  { id: "halloween", file: "gallery/halloween.jpg", year: "2025" },
  { id: "know-my-name", file: "gallery/know-my-name.jpg", year: "2025" },
  { id: "birthday", file: "gallery/birthday.jpg", year: "2025" },
];
