import attractionNotes from './attraction-visit-notes.json';

export type AttractionSlug = keyof typeof attractionNotes;
export type AttractionNotes = (typeof attractionNotes)[AttractionSlug];

export { attractionNotes };

export function attractionMap(destination: string) {
  const target = encodeURIComponent(destination);
  return {
    search: 'https://www.google.com/maps/search/?api=1&query=' + target,
    directions: 'https://www.google.com/maps/dir/?api=1&destination=' + target,
  };
}
