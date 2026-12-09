import data from './attraction-plans.json';
import type { AttractionSlug } from './attraction-visit';

export const attractionPlans = data satisfies Record<AttractionSlug, unknown>;
export type AttractionPlan = (typeof attractionPlans)[AttractionSlug];
export type GuideLocale = 'en' | 'fil';

const categories = {
  church: ['Historic parish church', 'Makasaysayang simbahan at parokya'],
  bridge: ['Pedestrian suspension bridges', 'Mga nakabiting tulay para sa naglalakad'],
  house: ['Ancestral house', 'Bahay na ninuno'],
  museum: ['Regional museum', 'Rehiyonal na museo'],
  waterfall: ['Waterfall and viewing trail', 'Talon at landas patungo sa tanawan'],
  tower: ['Historic watchtower or belfry', 'Makasaysayang bantayan o kampanaryo'],
  coast: ['Coastal conservation park', 'Parkeng nangangalaga sa baybayin'],
  spring: ['Natural spring', 'Likas na bukal'],
  pool: ['Limestone cave pool', 'Pool sa yungib na apog'],
  cave: ['Limestone cave', 'Yungib na apog'],
  ridge: ['Ridge hiking area', 'Pook ng paglalakad sa gulod'],
  geology: ['Geological site', 'Pook pangheolohiya'],
  heritage: ['Coastal archaeological site', 'Pook arkeolohikal sa baybayin'],
  marker: ['Historical marker and memorial', 'Pananda at bantayog pangkasaysayan'],
  forest: ['Protected forest landscape', 'Protektadong kagubatan'],
  island: ['Offshore island and reef', 'Isla at bahura sa laot'],
  mangrove: ['Mangrove reserve', 'Protektadong bakawan'],
} satisfies Record<string, [string, string]>;

export function attractionType(plan: AttractionPlan, locale: GuideLocale) {
  if (!Object.hasOwn(categories, plan.type)) throw new Error('Unknown attraction type: ' + plan.type);
  return categories[plan.type as keyof typeof categories][locale === 'fil' ? 1 : 0];
}
