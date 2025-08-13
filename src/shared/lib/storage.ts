export const fav = {
  all: (): number[] => JSON.parse(localStorage.getItem('fav') || '[]'),
  add: (id: number) =>
    localStorage.setItem('fav', JSON.stringify([...new Set([...fav.all(), id])])),
  remove: (id: number) =>
    localStorage.setItem('fav', JSON.stringify(fav.all().filter((x) => x !== id))),
};
