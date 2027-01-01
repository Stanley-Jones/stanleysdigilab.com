export type Lang = 'en' | 'bg';
export const langs: Lang[] = ['en', 'bg'];
export const base = (l: Lang) => (l === 'en' ? '/' : '/bg/');

const en = {
  title: 'Stanley’s DigiLab — Independent Creative Studio',
  description: 'Art direction, product imagery, brand films and web design.',
  skip: 'Skip to content',
  home: 'home',
  nav: { label: 'Main', work: 'Work', studio: 'Studio', services: 'Services' },
  langLabel: 'Language',
  start: 'Start a project',
  menu: 'Menu',
  close: 'Close',
  eyebrow: 'Independent creative studio',
  h1: ['Still life.', 'In motion.'],
  intro: ['Art direction, product imagery,', 'brand films and web design.'],
  explore: 'Explore the project',
  discover: 'Discover the studio',
  studio: {
    label: 'The studio',
    title: ['One product,', 'one point of view.'],
    text: 'I’m Stan, founder of Stanley’s DigiLab. I start by asking what people should notice first. That detail guides the lighting, the camera and the rhythm of the page.',
  },
  services: {
    label: 'Services',
    items: [
      ['Art direction', 'A visual concept, a palette and a shot list.'],
      ['Product imagery', 'Key visuals, packaging shots and close-ups.'],
      ['Brand films', 'Short films and edits for social channels.'],
      ['Web design', 'Product pages and portfolio sites.'],
    ],
  },
  contact: {
    label: 'Contact',
    title: ['What are you', 'launching?'],
    text: 'Tell me about the product, the audience and your launch date.',
    cta: 'Send a brief',
    subject: 'Project enquiry',
    copy: 'Copy',
    copyLabel: 'Copy the email address',
    copied: 'Copied',
    missing: 'Preview note: the studio’s public email address has not been confirmed yet. The “Send a brief” link will appear here.',
  },
  top: 'Back to top',
  film: 'Play film',
};

const bg: typeof en = {
  title: 'Stanley’s DigiLab — Независимо творческо студио',
  description: 'Арт дирекция, продуктови изображения, рекламни филми и уеб дизайн.',
  skip: 'Към съдържанието',
  home: 'начало',
  nav: { label: 'Основна навигация', work: 'Проекти', studio: 'Студио', services: 'Услуги' },
  langLabel: 'Език',
  start: 'Започнете проект',
  menu: 'Меню',
  close: 'Затвори',
  eyebrow: 'Независимо творческо студио',
  h1: ['Натюрморт.', 'В движение.'],
  intro: ['Арт дирекция, продуктови изображения,', 'рекламни филми и уеб дизайн.'],
  explore: 'Разгледайте проекта',
  discover: 'За студиото',
  studio: {
    label: 'Студиото',
    title: ['Един продукт,', 'една гледна точка.'],
    text: 'Аз съм Стан, основателят на Stanley’s DigiLab. Започвам с въпроса какво хората трябва да забележат първо. Този детайл определя светлината, гледната точка на камерата и ритъма на страницата.',
  },
  services: {
    label: 'Услуги',
    items: [
      ['Арт дирекция', 'Визуална концепция, цветова палитра и план на кадрите.'],
      ['Продуктови изображения', 'Водещи рекламни визии, опаковки и детайли.'],
      ['Рекламни филми', 'Кратки филми и версии за социалните мрежи.'],
      ['Уеб дизайн', 'Продуктови страници и сайтове за портфолио.'],
    ],
  },
  contact: {
    label: 'Контакт',
    title: ['Какво предстои', 'да представите?'],
    text: 'Разкажете ми за продукта, аудиторията и планираната дата за представяне.',
    cta: 'Изпратете задание',
    subject: 'Запитване за проект',
    copy: 'Копиране',
    copyLabel: 'Копиране на имейл адреса',
    copied: 'Копирано',
    missing: 'Бележка за прегледа: публичният имейл адрес на студиото още не е потвърден. Връзката „Изпратете задание“ ще се появи тук.',
  },
  top: 'Към началото',
  film: 'Гледайте филма',
};
export const t = { en, bg };
