const rules = [
  {
    title: 'קחו אחריות',
    points: ['על עצמי', 'על העובדים שתחת אחריותי', 'על סביבת העבודה שלי', 'על הבית שלי'],
    images: [['73.jpg', 'שלט שעליו כתוב אחריות']],
  },
  {
    title: 'עבדו לפי הנהלים',
    points: ['פקודות ונהלים נכתבו מסיבה מסוימת.', 'הם מחייבים את כולם.', 'אין עיגולי פינות.'],
    images: [['91.jpg', 'מקש שעליו כתוב נהלים'], ['90.jpg', 'סימון סעיפים ברשימת בדיקה']],
    example: ['מכונת חיתוך', ['97.jpg', 'מכונת חיתוך בסדנה']],
  },
  {
    title: 'נהלו את הסיכונים',
    points: ['עצרו, חשבו והעריכו את הסיכונים.', 'נהלו את הסיכונים לפני ביצוע העבודה.'],
    images: [['102.png', 'קוביות ועליהן הכיתוב ניהול סיכונים'], ['100.png', 'תרשים להמחשת תהליך קבלת החלטות']],
    example: ['עבודה תחת ציוד מכני הנדסי (צמ״ה)', ['107.jpg', 'מחפר באתר עבודה']],
  },
  {
    title: 'עבדו רק עם הסמכה מתאימה',
    points: ['אין לבצע עבודה ללא הסמכה מתאימה.', 'שמרו על כשירות באמצעות ריענון והדרכה.', 'ודאו שהרישיונות הנדרשים בתוקף.'],
    images: [['110.png', 'חותמת הרשאה']],
    example: ['עבודה עם במת הרמה', ['114.jpg', 'במת הרמה בסמוך למבנה']],
  },
  {
    title: 'אל תעשו קיצורי דרך',
    points: ['אין קיצורי דרך בבטיחות.'],
    images: [['117.png', 'איור של אצבע מול לוח מקשים']],
    example: ['חשבו לפני הפעולה', ['121.jpg', 'אדם עובד סמוך לתקרה']],
  },
  {
    title: 'שמרו על סביבת העבודה',
    points: ['טפלו בסביבת העבודה ושמרו עליה.', 'דאגו לתחזוקה ולמיגון של המכונות.', 'סביבת עבודה ראויה מסייעת במניעת תאונות.'],
    images: [['126.jpg', 'חפצים מפוזרים על משטח עבודה']],
    example: ['מכונת השחזה', ['130.png', 'חלק ממכונת השחזה'], ['132.jpg', 'עבודה בסמוך למכונת השחזה']],
  },
  {
    title: 'שאלו שאלות',
    points: ['אם יש ספק, שאלו שאלות.', 'אל תסתמכו על המובן מאליו.'],
    images: [['137.png', 'דמות וסימני שאלה'], ['135.png', 'דמות בתוך סימן שאלה']],
    example: ['שימוש באטמי אוזניים', ['142.jpg', 'עובד בסדנה']],
  },
  {
    title: 'מנעו תאונות',
    points: ['כל תאונה ניתנת למניעה.'],
    images: [['147.jpg', 'אדם חבוש במסגרת טיפול רפואי']],
    example: ['סולמות במפעל', ['149.jpg', 'סביבת העבודה במפעל']],
  },
  {
    title: 'דווחו על כל אירוע',
    points: ['דווחו על כל אירוע.', 'אפשר ללמוד גם מתקרית.'],
    images: [['152.jpg', 'עובד מול מסכים במוקד']],
    example: ['עבודה עם פטישון', ['155.jpg', 'עבודה בתוך מבנה']],
  },
  {
    title: 'תחקרו ולמדו',
    points: ['למדו מאירועים שכבר קרו.', 'הפיקו לקחים כדי להימנע מחזרה על טעויות.'],
    images: [['162.jpg', 'צילום מתוך משדר תחקיר בטלוויזיה']],
  },
];

const slides = [
  {
    title: 'עשרת הדיברות בבטיחות',
    paragraphs: ['עשרה כללים שכדאי לזכור בכל יום עבודה.'],
    images: [
      ['180.png', 'דמות עם קסדת בטיחות וחרוטים'],
      ['34.jpg', 'לוח ספירה מתוך המצגת'],
      ['36.jpg', 'לוח עם הכיתוב בטיחות לפני הכול'],
    ],
  },
  ...rules.map((rule, index) => ({ ...rule, number: index + 1 })),
  {
    title: 'עשרה דברים שכדאי לזכור',
    summary: true,
    images: [['180.png', 'דמות עם קסדת בטיחות וחרוטי אזהרה']],
  },
  { title: 'תודה', paragraphs: ['תודה שקראתם את מדריך הבטיחות.'], images: [] },
];

const select = document.querySelector('#slide-select');
const title = document.querySelector('#slide-title');
const body = document.querySelector('#slide-body');
const images = document.querySelector('#slide-images');
const position = document.querySelector('#position');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
let current = 0;

slides.forEach((slide, index) => select.add(new Option(slide.title, index)));

function renderImage([file, alt]) {
  const image = document.createElement('img');
  image.src = `assets/${file}`;
  image.alt = alt;
  image.decoding = 'async';
  return image;
}

function renderList(items, linkToRule = false) {
  const list = document.createElement('ol');
  items.forEach((text, index) => {
    const item = document.createElement('li');
    if (linkToRule) {
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'rule-link';
      link.textContent = text;
      link.addEventListener('click', () => showSlide(index + 1, true));
      item.append(link);
    } else {
      item.textContent = text;
    }
    list.append(item);
  });
  return list;
}

function showSlide(index, focusTitle = false) {
  if (!Number.isInteger(index) || index < 0 || index >= slides.length) return;
  current = index;
  const slide = slides[index];
  select.value = String(index);
  title.textContent = slide.number ? `${slide.number}. ${slide.title}` : slide.title;
  body.replaceChildren(...(slide.paragraphs ?? []).map((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  if (slide.points) body.append(renderList(slide.points));
  if (slide.summary) body.append(renderList(rules.map((rule) => rule.title), true));
  if (slide.example) {
    const [caption, ...pictures] = slide.example;
    const example = document.createElement('figure');
    const label = document.createElement('figcaption');
    label.textContent = caption;
    example.append(label, ...pictures.map(renderImage));
    body.append(example);
  }
  images.replaceChildren(...slide.images.map(renderImage));
  images.hidden = slide.images.length === 0;
  position.textContent = `${index + 1} מתוך ${slides.length}`;
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  if (focusTitle) title.focus();
}

select.addEventListener('change', () => showSlide(Number(select.value)));
previous.addEventListener('click', () => showSlide(current - 1, true));
next.addEventListener('click', () => showSlide(current + 1, true));
showSlide(0);
