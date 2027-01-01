import type { Lang } from './i18n';
type L<T = string> = Record<Lang, T>;
export interface Image { src: string; width: number; height: number }
export interface View extends Image { id: string; name: L; alt: L; text: L }
export interface Project {
  published: boolean;
  slug: string;
  name: string;
  accent: { type: string; line: string; ground: string };
  status: L;
  scope: L;
  hero: { wide: Image; tall: Image; alt: L };
  study: { label: L; question: L<[string, string]>; views: View[] };
  note: L;
  /** Optional film. `poster` is separate from the campaign images. Captions are required when there is speech. */
  film?: { src: string; poster: Image; captions?: L };
}

const m = '/media/';
export const projects: Project[] = [
  {
    published: true,
    slug: 'noctis-aureum',
    name: 'Noctis Aureum',
    accent: { type: '#f2d7b3', line: '#eac392', ground: '#090807' },
    status: { en: 'Self-initiated fragrance concept', bg: 'Авторска концепция за парфюм' },
    scope: { en: 'Art direction, packaging, AI imagery', bg: 'Арт дирекция, опаковка, AI изображения' },
    hero: {
      wide: { src: m + 'Noctis-Campaign-Wide.webp', width: 1672, height: 941 },
      tall: { src: m + 'Noctis-Campaign-Tall.webp', width: 863, height: 1823 },
      alt: {
        en: 'A black Noctis Aureum bottle in rippling water, outlined by a sweep of gold light.',
        bg: 'Черен флакон Noctis Aureum сред вълнички във вода, очертан от дъга златна светлина.',
      },
    },
    study: {
      label: { en: 'The Light Table', bg: 'Изследване на светлината' },
      question: { en: ['How do you show a scent', 'after dark?'], bg: ['Как изглежда един', 'аромат след здрач?'] },
      views: [
        {
          id: 'packaging', src: m + 'M03-Packaging.webp', width: 1448, height: 1086,
          name: { en: 'Packaging', bg: 'Опаковка' },
          alt: { en: 'Black glass bottle and matching matte box with a thin gold border.', bg: 'Черен стъклен флакон и матова кутия с фина златна рамка.' },
          text: {
            en: 'A narrow rim of light traces the black glass. The same gold line frames the box. Together, they give the fragrance a silhouette.',
            bg: 'Тънък отблясък очертава черното стъкло. Същата златна линия обрамчва кутията. Така ароматът придобива силует.',
          },
        },
        {
          id: 'form', src: m + 'M01-Front.webp', width: 1254, height: 1254,
          name: { en: 'Form', bg: 'Форма' },
          alt: { en: 'Front view of the rectangular bottle and its thick smoked-glass base.', bg: 'Правоъгълният флакон в анфас с дебела основа от опушено стъкло.' },
          text: {
            en: 'The broad shoulders of the bottle echo the rectangular cap. A heavy glass base keeps the silhouette grounded.',
            bg: 'Правоъгълната капачка повтаря линията на широките рамене. Дебелата стъклена основа придава тежест на силуета.',
          },
        },
        {
          id: 'metal', src: m + 'M04-Metal.webp', width: 618, height: 618,
          name: { en: 'Metal', bg: 'Метал' },
          alt: { en: 'Horizontal brush marks on the champagne-gold cap above a slim black collar.', bg: 'Хоризонтални следи от шлифоване по златистата капачка над тънкото черно гърло.' },
          text: {
            en: 'Fine horizontal lines soften the gold. The cap catches a broad band of light while the glass holds a sharp edge.',
            bg: 'Фините хоризонтални линии омекотяват златния блясък. Върху капачката светлината се разлива, а върху стъклото остава тънък контур.',
          },
        },
        {
          id: 'glass', src: m + 'M04-Glass.webp', width: 618, height: 618,
          name: { en: 'Glass', bg: 'Стъкло' },
          alt: { en: 'Light passing through the rounded lower corner of the glass.', bg: 'Светлина през заобления долен ъгъл на стъклото.' },
          text: {
            en: 'A sliver of light passes through the smoked base. It reveals the thickness of the glass just above the reflection.',
            bg: 'Светлината прониква през опушената основа. Точно над отражението се вижда дебелината на стъклото.',
          },
        },
      ],
    },
    note: {
      en: 'A self-initiated study in fragrance packaging and art direction. The bottle, packaging and campaign images were developed with generative AI.',
      bg: 'Авторско изследване на опаковката и визуалния образ на парфюм. Визиите на флакона, кутията и кампанията са създадени с помощта на генеративен AI.',
    },
  },
];
export const published = projects.filter((p) => p.published);
export const featured = published[0]!;
