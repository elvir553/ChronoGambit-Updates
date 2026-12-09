import * as engine42 from "./engine42.mjs";
export const STAND_CHANCE = 0.30;
export const STANDS = {
  shadowOath: { name: 'ВОССТАНЬ', power: 'Армия теней · Solo Leveling', color: '#b889ff', copy: 'Обрати соседнюю вражескую пешку в свою тень прямо на её клетке. Цель должна стоять по прямой от носителя, без щита и защиты другими фигурами. Тень теряет старый заряд и не пробуждает новый.', target: 'Выбери вражескую пешку без защиты рядом по прямой.' },
  arise: { name: 'ТЕНЕВОЙ ВЫЗОВ', power: 'Архивная техника', color: '#bf9ff5', copy: 'Верни свою взятую пешку как тень на свободную клетку на расстоянии хода коня со 2-й по 7-ю горизонталь.', target: 'Выбери пустую клетку на расстоянии хода коня.' },
  stormVault: { name: 'ГРОЗОВОЙ ПРЫЖОК', power: 'Реликтовая техника', color: '#91d9ff', copy: 'Прыгни ходом коня на свободную клетку. Фигура получает щит до конца ответа соперника. Король не может использовать технику.', target: 'Выбери пустую клетку на расстоянии хода коня.' },
  moonSeal: { name: 'ЛУННАЯ ПЕЧАТЬ', power: 'Реликтовая техника', color: '#dfb7ff', copy: 'Останься на месте и поставь стену на свободную клетку на расстоянии хода коня. Стена перекрывает линии атаки на один ответ.', target: 'Выбери свободную клетку для стены.' },
  world: { name: 'THE WORLD', power: 'Остановка времени', color: '#ffc16e', copy: 'После первого хода получи ещё один обычный ход той же фигурой. При шахе соперник отвечает сразу. Бонуса нет и тогда, когда единственный ход — вернуться на исходную клетку.', target: 'Выбери клетку для первого хода.' },
  crimson: { name: 'KING CRIMSON', power: 'Вырезание ответа', color: '#ff759b', copy: 'После твоего хода сопернику остаётся обычный ход без взятия. При шахе или отсутствии тихого хода он отвечает как обычно.', target: 'Выбери ход, после которого вырежешь ответ.' },
  platinum: { name: 'STAR PLATINUM', power: 'Звёздный рывок', color: '#c4afff', copy: 'Возьми врага в двух клетках по горизонтали или вертикали. Фигуру между вами можно перепрыгнуть.', target: 'Выбери врага для взятия.' },
  diamond: { name: 'CRAZY DIAMOND', power: 'Алмазный щит', color: '#80e9cc', copy: 'Защити соседнюю свою фигуру от взятия на ближайший ход соперника. Щит можно дать любой фигуре, кроме короля.', target: 'Выбери союзника для щита.' },
  hand: { name: 'THE HAND', power: 'Стирание пространства', color: '#81bbff', copy: 'Подтяни врага в двух клетках по горизонтали или вертикали на свободную клетку между вами. Король защищён от притягивания.', target: 'Выбери врага для притягивания.' },
  d4c: { name: 'D4C', power: 'Смена измерения', color: '#ffaedb', copy: 'Поменяй носителя стенда местами с соседней союзной фигурой.', target: 'Выбери союзника для обмена клетками.' },
  zipper: { name: 'STICKY FINGERS', power: 'Молния', color: '#a2d8ff', copy: 'Прыгни на две клетки по диагонали. Клетка приземления должна быть свободна.', target: 'Выбери свободную клетку для прыжка.' },
  echoes: { name: 'ECHOES ACT 3', power: 'Тяжесть', color: '#ede38d', copy: 'На один ход лиши соседнюю вражескую фигуру возможности самой ходить и применять стенд. Можно выбрать любую фигуру, кроме короля.', target: 'Выбери соседа, которого хочешь задержать.' },
  gold: { name: 'GOLD EXPERIENCE', power: 'Возвращение пешки', color: '#ffc47a', copy: 'Верни свою взятую пешку на соседнюю свободную клетку со 2-й по 7-ю горизонталь. Вернувшаяся пешка уже не пробуждает стенд.', target: 'Выбери, куда вернуть пешку.' },
  hierophant: { name: 'HIEROPHANT GREEN', power: 'Изумрудная стена', color: '#9de6a2', copy: 'Поставь стену на соседнюю свободную клетку до конца ближайшего хода соперника. Она перекрывает линии ладей, слонов и ферзей, так что ею можно закрыться от шаха.', target: 'Выбери клетку для стены.' },
  shadow: { name: 'ТЕНЕВОЙ РЫВОК', power: 'Техника чакры', color: '#9fb6ff', copy: 'Прыгни на две клетки по горизонтали или вертикали на свободную клетку. Фигура посередине прыжку не мешает.', target: 'Выбери свободную клетку для рывка.' },
  smoke: { name: 'ДЫМОВАЯ ПОДМЕНА', power: 'Техника чакры', color: '#ccd2ee', copy: 'Уйди на соседнюю свободную клетку и получи щит от взятия до следующего хода соперника. Техника доступна всем фигурам, кроме короля.', target: 'Выбери клетку для отхода под щитом.' },
  shadowSwap: { name: 'ТЕНЕВАЯ СВЯЗКА', power: 'Техника чакры', color: '#b7a3ff', copy: 'Поменяйся местами с союзником в двух клетках по горизонтали или вертикали. Целью может быть любая своя фигура, кроме короля.', target: 'Выбери союзника для подмены.' },
  recall: { name: 'ПЕЧАТЬ ВОЗВРАТА', power: 'Техника чакры', color: '#8fdde1', copy: 'Верни фигуру на её стартовую клетку с любого места доски. Для возвращения клетка должна быть свободна.', target: 'Выбери свою стартовую клетку.' },
  repulsion: { name: 'ОБРАТНЫЙ ИМПУЛЬС', power: 'Проклятая техника', color: '#ff9db7', copy: 'Оттолкни соседнюю вражескую фигуру на одну свободную клетку от себя. Можно выбрать любую фигуру, кроме короля.', target: 'Выбери фигуру для отталкивания.' },
  domain: { name: 'ЗАЩИТНЫЙ ДОМЕН', power: 'Проклятая техника', color: '#cba7ed', copy: 'Дай щит всем соседним союзным фигурам, кроме короля. Щиты действуют на ближайший ход соперника.', target: 'Нажми на носителя техники, чтобы открыть домен.' },
  mirror: { name: 'ОТЗЕРКАЛИВАНИЕ', power: 'Проклятая техника', color: '#e5afff', copy: 'Забери неиспользованную способность соседней фигуры соперника. Украденную способность можно применить один раз. Другого «Отзеркаливания» взять нельзя.', target: 'Выбери соседа с готовой способностью.' },
  reforge: { name: 'ПЕРЕКОВКА', power: 'Алхимическая техника', color: '#ffcb91', copy: 'Преврати соседнюю союзную пешку в коня на той же клетке. Для «Гонки пешек» засчитывается превращение на последней горизонтали.', target: 'Выбери союзную пешку.' },
  stone: { name: 'КАМЕННАЯ ПРЕГРАДА', power: 'Алхимическая техника', color: '#badbb7', copy: 'Закрой две свободные клетки подряд по горизонтали или вертикали. Соперник может пройти через них, но не может закончить там ближайший ход.', target: 'Выбери первую из двух клеток для преграды.' },
  spring: { name: 'ТРАМПЛИН', power: 'Новая техника', color: '#83edd1', copy: 'Перепрыгни через союзника на свободную клетку сразу за ним по горизонтали или вертикали.', target: 'Выбери свободную клетку за союзником.' },
  retreat: { name: 'АРЬЕРГАРД', power: 'Новая техника', color: '#a9dbff', copy: 'Отойди ровно на две клетки назад по своей линии и получи щит. Обе клетки должны быть свободны. Король не может использовать эту технику.', target: 'Выбери клетку в двух шагах к своей стороне.' },
  trail: { name: 'ПЕПЕЛЬНЫЙ СЛЕД', power: 'Новая техника', color: '#ffbb9b', copy: 'Сделай обычный ход без взятия. Старая клетка станет стеной на ближайший ход соперника. Рокировка и порталы не подходят.', target: 'Выбери тихий ход и оставь стену позади.' },
  anchor: { name: 'ЯКОРЬ', power: 'Новая техника', color: '#88d5ed', copy: 'Останься на месте и защити свою фигуру от взятия на ближайший ход соперника. Король не может использовать эту технику.', target: 'Нажми на носителя техники.' },
  relay: { name: 'ЭСТАФЕТА', power: 'Новая техника', color: '#f5dc8c', copy: 'Отдай заряд соседней союзной фигуре. Она получит «Трамплин», если у неё ещё не было способности. Король заряд не принимает.', target: 'Выбери союзника без заряда, который ещё не тратил способность.' },
  silence: { name: 'РАЗРЯД', power: 'Новая техника', color: '#cdadff', copy: 'Сними заряд с вражеской фигуры на расстоянии двух клеток по диагонали. Фигура остаётся на месте и больше не пробуждает заряд.', target: 'Выбери заряженную фигуру противника.' },
  evacuate: { name: 'ЭВАКУАЦИЯ', power: 'Новая техника', color: '#a0e3c9', copy: 'Передвинь соседнего союзника на одну клетку дальше от носителя, даже если обычный ход так сделать нельзя. Короля перемещать нельзя.', target: 'Выбери союзника со свободной клеткой за ним.' },
  sentry: { name: 'ДАЛЬНИЙ ЗАСЛОН', power: 'Новая техника', color: '#c4e6a3', copy: 'Поставь временную стену в двух или трёх клетках по прямой. Все клетки до цели включительно должны быть свободны.', target: 'Выбери свободную клетку на прямой линии.' },
  falcon: { name: 'СОКОЛИНЫЙ УДАР', power: 'Новая техника', color: '#ff9e9d', copy: 'Возьми вражескую пешку прыжком коня. Щит защищает пешку от взятия.', target: 'Выбери пешку на расстоянии хода коня.' },
  latch: { name: 'ДАЛЬНИЙ ЗАХВАТ', power: 'Новая техника', color: '#aebfff', copy: 'Останови вражескую фигуру на один ход в трёх клетках по горизонтали или вертикали. Между вами должно быть пусто. Король защищён.', target: 'Выбери вражескую фигуру в конце открытой линии.' },
  greenLattice: { name: 'ИЗУМРУДНАЯ РЕШЁТКА', power: 'Ремикс Hierophant Green', color: '#8de8b0', copy: 'Поставь две стены в ряд рядом с собой. Обе перекрывают линии атаки до конца ближайшего хода соперника.', target: 'Выбери ближнюю клетку для двух стен.' },
  prism: { name: 'АЛМАЗНАЯ ПРИЗМА', power: 'Ремикс Crazy Diamond', color: '#9cf3f1', copy: 'Выбери союзника на соседней клетке. Ты и союзник получите щиты на ближайший ход соперника. Король не может получить щит.', target: 'Выбери союзника, кроме короля.' },
  corridor: { name: 'ЗИП-КОРИДОР', power: 'Ремикс Sticky Fingers', color: '#b3c8ff', copy: 'Прыгни на две клетки по диагонали. Свободная клетка посередине станет временной стеной.', target: 'Выбери пустую клетку в двух шагах по открытой диагонали.' },
  gravity: { name: 'ГРАВИТАЦИОННОЕ КОЛЬЦО', power: 'Ремикс Echoes', color: '#f2dcbc', copy: 'Останься на месте и удержи всех соседних врагов на один ход. На короля кольцо не действует.', target: 'Нажми на носителя. Удержанные фигуры останутся на своих клетках.' },
};

const workshopPowers = ['spring', 'retreat', 'trail', 'anchor', 'relay', 'silence', 'evacuate', 'sentry', 'falcon', 'latch', 'greenLattice', 'prism', 'corridor', 'gravity'];
export const RELICS = {
  worldCase: { name: 'Часы THE WORLD', cost: 30, kind: 'Кейс стендов', power: 'world', source: 'stands', glyph: '◷', color: '#ffcf88',
    copy: 'Оба коня на линии b начинают со стендом THE WORLD. Активируй его, чтобы сделать два хода одной фигурой, если первый ход не дал шах.' },
  storm: { name: 'Грозовой прыжок', cost: 30, kind: 'Техника', power: 'stormVault', glyph: 'ϟ', color: '#91d9ff', copy: STANDS.stormVault.copy },
  moon: { name: 'Лунная печать', cost: 60, kind: 'Техника', power: 'moonSeal', glyph: '☾', color: '#dfb7ff', copy: STANDS.moonSeal.copy },
  gates: { name: 'Благословение врат', cost: 90, kind: 'Благословение', glyph: '◇', color: '#ffc98a', copy: 'Две пары порталов открыты всю партию. Обе стороны могут проходить через них и атаковать с другой стороны доски.' },
};
export const SIGILS_PER_WIN = 30;

export const POWER_SETS = {
  shadowArmy: { name: 'Владыка теней', copy: 'Набор в духе Solo Leveling. Обращай вражеские пешки в тени и перемещайся теневым рывком.', powers: ['shadowOath', 'shadow'], starters: ['shadowOath'] },
  monarch: { name: 'Владыка теней · архив', copy: 'Набор для сохранённых партий. Призывай взятых пешек и перемещайся теневым рывком.', powers: ['arise', 'shadow'], starters: ['arise'] },
  stands: { name: 'Стенды', copy: 'Десять способностей в духе JoJo, от остановки времени до возврата пешки.', powers: ['world', 'crimson', 'platinum', 'diamond', 'hand', 'd4c', 'zipper', 'echoes', 'gold', 'hierophant'], starters: ['world', 'crimson', 'diamond', 'd4c', 'zipper'] },
  chakra: { name: 'Чакра', copy: 'Техники в духе «Наруто». Прыгай через фигуры, меняйся с союзником или возвращайся к старту.', powers: ['shadow', 'smoke', 'shadowSwap', 'recall'], starters: ['shadow'] },
  curses: { name: 'Проклятые техники', copy: 'Техники в духе «Магической битвы». Отталкивай фигуры, прикрывай союзников доменом и забирай способности.', powers: ['repulsion', 'domain', 'mirror'], starters: ['domain'] },
  alchemy: { name: 'Алхимия', copy: 'Две техники в духе «Стального алхимика». Перекуй пешку в коня или закрой две клетки.', powers: ['reforge', 'stone'], starters: ['reforge'] },
  mixed: { name: 'Классический микс', copy: 'Стенды, чакра, проклятые техники и алхимия в одной партии.', powers: Object.keys(STANDS).filter(id => !workshopPowers.includes(id) && !['stormVault', 'moonSeal', 'arise', 'shadowOath'].includes(id)), starters: ['world', 'crimson', 'diamond', 'd4c', 'zipper', 'shadow', 'domain', 'reforge'] },
  workshop: { name: 'Новые техники и ремиксы', copy: 'Десять новых техник и четыре переработанные способности. Заряжай союзников, ставь стены и вытаскивай фигуры из-под удара.', powers: workshopPowers, starters: ['spring', 'trail', 'anchor', 'relay', 'prism'] },
  guards: { name: 'Гвардия', copy: 'Щиты и спасение союзников.', powers: ['diamond', 'domain', 'anchor', 'evacuate', 'prism'], starters: ['anchor', 'domain'] },
  scouts: { name: 'Разведчики', copy: 'Прыжки, подмена и коридоры, чтобы обойти оборону.', powers: ['zipper', 'shadow', 'shadowSwap', 'spring', 'corridor'], starters: ['zipper', 'spring'] },
  builders: { name: 'Архитекторы', copy: 'Стены и заслоны перекраивают маршруты на доске.', powers: ['hierophant', 'stone', 'trail', 'greenLattice', 'corridor'], starters: ['trail', 'greenLattice'] },
  disruption: { name: 'Перехватчики', copy: 'Оттолкни, задержи или вымани фигуру с её клетки.', powers: ['hand', 'repulsion', 'echoes', 'latch', 'gravity'], starters: ['hand', 'latch'] },
};

export const deckSize = source => Math.min(5, POWER_SETS[source].powers.length - 1);

export const VARIANTS = {
  resonance: { name: 'Резонанс', color: '#c4afff', copy: 'На четырёх выделенных клетках в центре шанс пробуждения 55%. На остальных — 25%.' },
  opening: { name: 'Стартовый заряд', color: '#ffc98a', copy: 'По одному коню с одинаковой способностью у каждой стороны с первого хода.' },
  open: { name: 'Открытые карты', color: '#91dfda', copy: 'Оба коня с первого хода показывают готовые техники. Один прыгает через портал, другой — через союзника. Новые заряды не пробуждаются.' },
  draft: { name: 'Драфт техник', color: '#b7aaff', copy: 'Белые и чёрные по очереди распределяют по два разных заряда на своих коней. Дальше техника доступна один раз.' },
  prepared: { name: 'Готовые заряды', color: '#90e9f2', copy: 'У обеих сторон по два одинаково заряженных коня со старта. Новые способности во время партии не пробуждаются.' },
  trophy: { name: 'Первый трофей', color: '#ffab92', copy: 'Первое обычное взятие на новой для фигуры клетке гарантирует пробуждение, если у неё ещё не было способности. У каждой стороны свой трофей.' },
  deck: { name: 'Колода способностей', color: '#85e3d3', copy: 'Для партии доступна ограниченная колода способностей. Колода общая для обеих сторон.' },
  remix: { name: 'Нестандартный дебют', color: '#a5beff', copy: 'Кони, слоны и ферзи меняют стартовые места у обеих сторон. Короли и ладьи стоят как обычно.' },
  flank: { name: 'Фланговый заряд', color: '#80e9cc', copy: 'На вертикалях a и h шанс пробуждения 65%. На остальных — 15%.' },
  capture: { name: 'Охота за зарядом', color: '#ff9db7', copy: 'При взятии шанс пробуждения 70%. Тихие ходы зарядов не дают.' },
  quiet: { name: 'Тихий манёвр', color: '#a5beff', copy: 'После хода без взятия шанс пробуждения 50%. Взятия зарядов не дают.' },
  vanguard: { name: 'За линией фронта', color: '#ffc98a', copy: 'На половине соперника шанс пробуждения 65%. На своей — 10%.' },
  pawn: { name: 'Пешечная искра', color: '#ede38d', copy: 'Пешки пробуждают способности с шансом 75%. Остальные фигуры — 15%. Ход с превращением считается ходом пешки.' },
};

export const RESONANCE_SQUARES = [27, 28, 35, 36];
export const MODES = {
  classic: { name: 'Классический режим', color: '#ffc98a', copy: 'Обычная очередь ходов. Победа по мату или сдаче.' },
  double: { name: 'Двойной темп', color: '#85e3d3', copy: 'Два хода за очередь разными фигурами. При шахе очередь сразу переходит сопернику. Способности времени меняют выбор второй фигуры.' },
  summit: { name: 'Захват центра', color: '#ffe0a6', copy: 'Побеждает тот, кто первым приведёт короля на одну из четырёх выделенных клеток центра. Мат тоже приносит победу.' },
  race: { name: 'Гонка пешек', color: '#b5c5ff', copy: 'Первое превращение пешки приносит победу. Мат также завершает партию.' },
  checks: { name: 'Три шаха', color: '#ffbf93', copy: 'Побеждает игрок, который первым поставит три шаха. Мат также приносит победу.' },
  bastion: { name: 'Два бастиона', color: '#bde0a8', copy: 'Возьми обе отмеченные стартовые ладьи соперника или поставь мат. Ладьи сохраняют метки при перемещении.' },
  light: { name: 'Лёгкая армия', color: '#a9d8e6', copy: 'Обе стороны начинают без ферзей и пешек на линиях b и g. За победу по-прежнему отвечает мат.' },
};

export const ARENAS = {
  ordinary: { name: 'Обычная доска', color: '#a9bec6', copy: 'Свободное поле без дополнительных правил арены.' },
  gates: { name: 'Парные порталы', color: '#adcbff', copy: 'Фигура на портале может отдельным ходом перейти на свободный портал того же цвета. Переход не берёт фигуры.' },
  maze: { name: 'Лабиринт', color: '#b9c9ae', copy: 'Четыре стены перекрывают линии движения и атаки дальнобойных фигур. Кони и прыгающие техники могут их перепрыгивать.' },
  reserve: { name: 'Подкрепления', color: '#facf96', copy: 'Впервые взятые кони, слоны, ладьи и ферзи попадают в твой запас. За всю очередь можно выставить одну такую фигуру на пустую клетку своей половины. Она выходит с потраченным зарядом.' },
};

export const DEFAULT_CONFIG = { mode: 'classic', rule: 'random', source: 'stands', arena: 'ordinary' };
export const RANKED_CONFIG = { mode: 'classic', source: 'mixed', rule: 'opening', arena: 'ordinary' };
export const ARENA_PRESETS = {
  open: { name: 'Открытые карты', config: { ...RANKED_CONFIG, source: 'scouts', rule: 'open' } },
  draft: { name: 'Драфт техник', config: { ...RANKED_CONFIG, rule: 'draft' } },
};
export const DRAFT_POOL = ['world', 'diamond', 'hand', 'zipper', 'platinum', 'shadowSwap', 'smoke', 'hierophant'];
const challengeBoards = [
  ['Штурм через порталы', 'summit', 'gates', 'opening'],
  ['Король в лабиринте', 'summit', 'maze', 'resonance'],
  ['Резерв для короля', 'summit', 'reserve', 'trophy'],
  ['Блиц через стены', 'double', 'maze', 'opening'],
  ['Двойная высадка', 'double', 'reserve', 'resonance'],
  ['Два хода до портала', 'double', 'gates', 'remix'],
  ['Пешечная эстафета', 'race', 'gates', 'trophy'],
  ['Гонка в лабиринте', 'race', 'maze', 'remix'],
  ['Путь до превращения', 'race', 'ordinary', 'opening'],
  ['Портальный шах', 'checks', 'gates', 'deck'],
  ['Шах из резерва', 'checks', 'reserve', 'opening'],
  ['Третий удар', 'checks', 'ordinary', 'resonance'],
  ['Осада лабиринта', 'bastion', 'maze', 'deck'],
  ['Последние гарнизоны', 'bastion', 'reserve', 'trophy'],
  ['Охота за ладьями', 'bastion', 'gates', 'opening'],
  ['Малый отряд', 'light', 'ordinary', 'deck'],
  ['Лёгкая армия сквозь стены', 'light', 'maze', 'opening'],
  ['Лёгкая армия с резервом', 'light', 'reserve', 'remix'],
  ['Дебют из портала', 'classic', 'gates', 'remix'],
  ['Контрудар из резерва', 'classic', 'reserve', 'resonance'],
];

export const CHALLENGES = ['stands', 'chakra', 'curses', 'alchemy', 'mixed'].flatMap(source =>
  challengeBoards.map(([name, mode, arena, rule]) => ({
    name: `${name} · ${POWER_SETS[source].name}`,
    config: { mode, arena, rule, source },
  })),
);

// The list order is part of the IDs stored in saves and shared playlists.
const experimentSources = ['stands', 'chakra', 'curses', 'alchemy', 'mixed', 'workshop', 'guards', 'scouts', 'builders', 'disruption'];
export const EXPERIMENTS = challengeBoards.flatMap(([name, mode, arena]) =>
  experimentSources.flatMap(source =>
    ['flank', 'capture', 'quiet', 'vanguard', 'pawn'].map(rule => ({
      name, config: { mode, arena, rule, source },
    })),
  ),
).map((experiment, index) => ({ ...experiment, id: index + 1 }));
export const RECRUIT_KINDS = ['N', 'B', 'R', 'Q'];
const backRank = 'RNBQKBNR';
const promos = ['Q', 'R', 'B', 'N'];
const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const leaps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const originalStands = ['world', 'crimson', 'platinum', 'diamond', 'hand', 'd4c'];
const timeStand = id => id === 'world' || id === 'crimson';
const stationaryPowers = new Set(['arise', 'shadowOath', 'moonSeal', 'diamond', 'echoes', 'hierophant', 'gold', 'hand', 'repulsion', 'domain', 'reforge', 'stone', 'mirror',
  'anchor', 'relay', 'silence', 'evacuate', 'sentry', 'latch', 'greenLattice', 'prism', 'gravity']);
const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const opposite = side => side === 'w' ? 'b' : 'w';
const fileOf = index => index % 8;
const rankOf = index => index >> 3;
const shielded = (position, piece) => position.shield?.id === piece.id || position.shield?.ids?.includes(piece.id);
const jammed = (position, piece) => position.jam?.id === piece.id || position.jam?.ids?.includes(piece.id);
const wallAt = (position, square) => position.arena?.walls?.includes(square) ||
  (position.barrier?.solid && (position.barrier.square === square || position.barrier.squares?.includes(square)));
const canLand = (position, square) => !wallAt(position, square) && (
  !position.barrier || position.barrier.side === position.turn ||
  (position.barrier.square !== square && !position.barrier.squares?.includes(square)));
const erasedReply = position => !!position.erased && position.turn !== position.erased;
const ownRank = piece => piece.side === 'w' ? 0 : 7;
export const squareName = index => `${'abcdefgh'[fileOf(index)]}${rankOf(index) + 1}`;
export const squareIndex = name => 'abcdefgh'.indexOf(name[0]) + (Number(name[1]) - 1) * 8;

function indexAt(file, rank) {
  return file >= 0 && file < 8 && rank >= 0 && rank < 8 ? file + rank * 8 : -1;
}

export function newPosition(startingRank = backRank) {
  const board = Array(64).fill(null);
  for (const [rank, side, row] of [[0, 'w', startingRank], [1, 'w', 'PPPPPPPP'], [6, 'b', 'PPPPPPPP'], [7, 'b', startingRank]]) {
    for (let file = 0; file < 8; file++) {
      const id = indexAt(file, rank);
      board[id] = { side, kind: row[file], id };
    }
  }
  return { board, turn: 'w', halfmove: 0 };
}

export function attacked(board, square, enemy, position = {}) {
  const x = fileOf(square), y = rankOf(square);
  for (const dx of [-1, 1]) {
    const p = board[indexAt(x + dx, y + (enemy === 'w' ? -1 : 1))];
    if (p?.side === enemy && p.kind === 'P') return true;
  }
  for (const [dx, dy] of leaps) {
    const p = board[indexAt(x + dx, y + dy)];
    if (p?.side === enemy && p.kind === 'N') return true;
  }
  for (const [ray, [dx, dy]] of directions.entries()) {
    for (let step = 1; step <= 7; step++) {
      const to = indexAt(x + dx * step, y + dy * step);
      if (to < 0 || wallAt(position, to)) break;
      const p = board[to];
      if (!p) continue;
      if (p.side === enemy && (p.kind === 'Q' || p.kind === (ray < 4 ? 'R' : 'B') || (p.kind === 'K' && step === 1))) return true;
      break;
    }
  }
  return false;
}

function checkSquare(position, side) {
  const { board } = position;
  const king = board.findIndex(p => p?.kind === 'K' && p.side === side);
  return king >= 0 && attacked(board, king, opposite(side), position) ? king : null;
}

function addMove(list, piece, move) {
  if (piece.kind === 'P' && rankOf(move.to) === 7 - ownRank(piece)) {
    for (const promotion of promos) list.push({ ...move, promotion });
  } else {
    list.push(move);
  }
}

function castle(position, from, side, flank) {
  const { board } = position;
  const rank = rankOf(from);
  const rookFile = flank === 1 ? 7 : 0;
  const rookFrom = indexAt(rookFile, rank);
  const rook = board[rookFrom];
  if (rook?.side !== side || rook.kind !== 'R' || rook.moved || jammed(position, rook) || attacked(board, from, opposite(side), position)) return null;
  for (let file = 4 + flank; file !== rookFile; file += flank) {
    if (board[indexAt(file, rank)] || wallAt(position, indexAt(file, rank))) return null;
  }
  const rookTo = from + flank;
  if (!canLand(position, rookTo) || !canLand(position, from + 2 * flank)) return null;
  const transit = board.slice();
  transit[rookTo] = transit[from];
  transit[from] = null;
  if (attacked(transit, rookTo, opposite(side), position)) return null;
  return { from, to: from + 2 * flank, rookFrom, rookTo };
}

function pseudo(position, from) {
  const { board, ep } = position;
  const p = board[from], x = fileOf(from), y = rankOf(from);
  const moves = [];
  function add(to, capture) {
    const target = board[to];
    if (to < 0 || !canLand(position, to) || (erasedReply(position) && (target || capture !== undefined)) ||
        (target && (target.side === p.side || target.kind === 'K' || shielded(position, target)))) return;
    addMove(moves, p, capture === undefined ? { from, to } : { from, to, capture });
  }
  if (p.kind === 'P') {
    const dy = p.side === 'w' ? 1 : -1;
    const forward = indexAt(x, y + dy);
    if (forward >= 0 && !board[forward] && !wallAt(position, forward)) {
      add(forward);
      if (!p.moved && y === ownRank(p) + dy && !board[indexAt(x, y + dy * 2)]) add(indexAt(x, y + dy * 2));
    }
    for (const dx of [-1, 1]) {
      const to = indexAt(x + dx, y + dy);
      if (board[to]) add(to);
      else if (to === ep) {
        const victim = indexAt(x + dx, y);
        const target = board[victim];
        if (target?.kind === 'P' && target.side !== p.side && !shielded(position, target)) add(to, victim);
      }
    }
  } else if (p.kind === 'N') {
    for (const [dx, dy] of leaps) add(indexAt(x + dx, y + dy));
  } else if (p.kind === 'K') {
    for (const [dx, dy] of directions) add(indexAt(x + dx, y + dy));
    if (!p.moved && x === 4 && y === ownRank(p)) {
      for (const flank of [-1, 1]) {
        const move = castle(position, from, p.side, flank);
        if (move) moves.push(move);
      }
    }
  } else {
    const rays = p.kind === 'B' ? directions.slice(4) : p.kind === 'R' ? directions.slice(0, 4) : directions;
    for (const [dx, dy] of rays) {
      for (let step = 1; step <= 7; step++) {
        const to = indexAt(x + dx * step, y + dy * step);
        if (to < 0 || wallAt(position, to)) break;
        add(to);
        if (board[to]) break;
      }
    }
  }
  if (!erasedReply(position)) {
    const pair = position.arena?.gates?.find(link => link.includes(from));
    if (pair) {
      const to = pair[0] === from ? pair[1] : pair[0];
      if (!board[to] && canLand(position, to) && !moves.some(move => move.to === to)) moves.push({ from, to, portal: true });
    }
  }
  return moves;
}

export function apply(position, move) {
  const { from, to, power } = move;
  const board = position.board.slice();
  const source = board[from], target = board[to];
  const moved = { ...source };
  const next = { board, turn: opposite(position.turn), halfmove: position.halfmove + 1 };
  if (position.arena) next.arena = position.arena;
  if (position.techniqueRules) next.techniqueRules = position.techniqueRules;
  if (position.recruits) next.recruits = position.recruits;
  if (position.nextPieceId) next.nextPieceId = position.nextPieceId;
  if (position.erased === position.turn) next.erased = position.erased;
  if (position.shield?.side === position.turn) next.shield = position.shield;
  if (position.jam?.side === position.turn) next.jam = position.jam;
  if (position.barrier?.side === position.turn) next.barrier = position.barrier;
  if (position.reserve) next.reserve = position.reserve;
  if (move.recruit) {
    const id = position.nextPieceId ?? 64;
    const available = position.recruits[position.turn];
    const slot = available.indexOf(move.recruit);
    const reinforcement = { side: position.turn, kind: move.recruit, id, moved: true, spent: true, recruited: true };
    board[to] = reinforcement;
    next.recruits = { ...position.recruits, [position.turn]: available.filter((_, index) => index !== slot) };
    next.nextPieceId = id + 1;
    next.halfmove = 0;
    return { position: next, moved: reinforcement };
  }
  if (stationaryPowers.has(power)) {
    board[from] = moved;
    if (power === 'diamond') next.shield = { id: target.id, side: source.side };
    if (power === 'domain') next.shield = { ids: move.guardIds, side: source.side };
    if (power === 'echoes') next.jam = { id: target.id, side: source.side };
    if (power === 'hierophant' || power === 'moonSeal') next.barrier = { square: to, side: source.side, solid: true };
    if (power === 'stone') next.barrier = { squares: [to, move.wallTo], side: source.side };
    if (power === 'anchor') next.shield = { id: source.id, side: source.side };
    if (power === 'prism') next.shield = { ids: move.guardIds, side: source.side };
    if (power === 'sentry') next.barrier = { square: to, side: source.side, solid: true };
    if (power === 'greenLattice') next.barrier = { squares: [to, move.wallTo], side: source.side, solid: true };
    if (power === 'latch') next.jam = { id: target.id, side: source.side };
    if (power === 'gravity') next.jam = { ids: move.jamIds, side: source.side };
    if (power === 'relay') board[to] = { ...target, stand: 'spring' };
    if (power === 'silence') board[to] = { ...target, stand: undefined, spent: true };
    if (power === 'shadowOath') {
      board[to] = { ...target, side: source.side, stand: undefined, moved: true, spent: true, shadow: true };
      next.halfmove = 0;
    }
    if (power === 'reforge') {
      board[to] = { ...target, kind: 'N', moved: true };
      next.halfmove = 0;
    }
    if (power === 'mirror') {
      moved.stand = target.stand;
      board[to] = { ...target, stand: undefined, spent: true };
    }
    if (power === 'gold' || power === 'arise') {
      const pawns = position.reserve[source.side];
      board[to] = { side: source.side, kind: 'P', id: pawns[0], moved: true, spent: true };
      if (power === 'arise') board[to].shadow = true;
      next.reserve = { ...position.reserve, [source.side]: pawns.slice(1) };
      next.halfmove = 0;
    }
    if (move.pullTo !== undefined) {
      board[to] = null;
      board[move.pullTo] = { ...target, moved: true };
      if (target.kind === 'P') next.halfmove = 0;
    }
  } else if (power === 'd4c' || power === 'shadowSwap') {
    moved.moved = true;
    board[from] = { ...target, moved: true };
    board[to] = moved;
    if (source.kind === 'P' || target.kind === 'P') next.halfmove = 0;
  } else {
    const captured = board[move.capture ?? to];
    board[from] = null;
    if (move.capture !== undefined) board[move.capture] = null;
    moved.kind = move.promotion ?? moved.kind;
    moved.moved = true;
    board[to] = moved;
    if (power === 'smoke' || power === 'retreat' || power === 'stormVault') next.shield = { id: moved.id, side: source.side };
    if (power === 'trail' || power === 'corridor') next.barrier = { square: move.wallTo, side: source.side, solid: true };
    if (move.rookFrom !== undefined) {
      board[move.rookTo] = { ...board[move.rookFrom], moved: true };
      board[move.rookFrom] = null;
    }
    if (captured || source.kind === 'P') next.halfmove = 0;
    if (captured?.kind === 'P') {
      next.reserve = { ...position.reserve, [captured.side]: [...(position.reserve?.[captured.side] ?? []), captured.id] };
    }
    if (position.arena?.id === 'reserve' && captured && !captured.recruited && RECRUIT_KINDS.includes(captured.kind)) {
      next.recruits = { ...position.recruits, [source.side]: [...(position.recruits?.[source.side] ?? []), captured.kind] };
    }
    if (!move.portal && (!power || timeStand(power)) && !captured && source.kind === 'P' && Math.abs(from - to) === 16) next.ep = (from + to) / 2;
    return { position: next, moved, captured };
  }
  return { position: next, moved };
}

export function legal(position, onlyFrom) {
  const moves = [];
  const start = onlyFrom ?? 0, end = onlyFrom ?? 63;
  for (let from = start; from <= end; from++) {
    const piece = position.board[from];
    if (piece?.side !== position.turn || jammed(position, piece)) continue;
    for (const move of pseudo(position, from)) {
      const after = apply(position, move).position;
      if (checkSquare(after, position.turn) === null) moves.push(move);
    }
  }
  return moves;
}

const pawnCanLand = (piece, sq) => piece.kind !== 'P' || (rankOf(sq) > 0 && rankOf(sq) < 7);

function workshopMoves(position, from, piece, normal) {
  const { board } = position;
  const power = piece.stand;
  const x = fileOf(from), y = rankOf(from);
  const at = (dx, dy) => indexAt(x + dx, y + dy);
  const open = to => to >= 0 && !board[to] && canLand(position, to);
  const friendly = p => p?.side === piece.side;
  const enemy = p => p && !friendly(p) && p.kind !== 'K';
  const moves = [];
  const add = (to, extras) => moves.push({ from, to, power, ...extras });
  if (power === 'shadowOath') {
    for (const [dx, dy] of directions.slice(0, 4)) {
      const to = at(dx, dy), target = board[to];
      if (target?.kind === 'P' && enemy(target) && !shielded(position, target) && !attacked(board, to, target.side, position)) add(to);
    }
    return moves;
  }
  if (power === 'arise') {
    if (!position.reserve?.[piece.side]?.length) return moves;
    for (const [dx, dy] of leaps) {
      const to = at(dx, dy);
      if (open(to) && rankOf(to) > 0 && rankOf(to) < 7) add(to);
    }
    return moves;
  }
  if (power === 'anchor' && piece.kind !== 'K') add(from);
  if (power === 'moonSeal' || (power === 'stormVault' && piece.kind !== 'K')) {
    for (const [dx, dy] of leaps) {
      const to = at(dx, dy);
      if (open(to) && (power === 'moonSeal' || pawnCanLand(piece, to))) add(to);
    }
    return moves;
  }
  if (power === 'trail') {
    for (const move of normal) {
      if (move.from === from && !board[move.to] && move.capture === undefined && !move.portal && move.rookFrom === undefined) {
        add(move.to, { ...move, power, wallTo: from });
      }
    }
  }
  if (power === 'retreat' && piece.kind !== 'K') {
    const back = piece.side === 'w' ? -1 : 1;
    const to = at(0, back * 2);
    if (open(at(0, back)) && open(to) && pawnCanLand(piece, to)) add(to);
  }
  const offsets = power === 'falcon' ? leaps : ['silence', 'corridor'].includes(power) ? directions.slice(4) : directions;
  const held = [];
  for (const [dx, dy] of offsets) {
    const near = at(dx, dy), far = at(2 * dx, 2 * dy);
    const adjacent = board[near];
    if (power === 'spring' && !(dx && dy) && friendly(adjacent) && open(far) && pawnCanLand(piece, far)) add(far);
    if (power === 'evacuate' && friendly(adjacent) && adjacent.kind !== 'K' && open(far) && pawnCanLand(adjacent, far)) add(near, { pullTo: far });
    if (power === 'relay' && friendly(adjacent) && adjacent.kind !== 'K' && !adjacent.stand && !adjacent.spent) add(near);
    if (power === 'silence' && enemy(board[far]) && board[far].stand) add(far);
    if (power === 'falcon' && enemy(adjacent) && adjacent.kind === 'P' && !shielded(position, adjacent) && canLand(position, near)) {
      addMove(moves, piece, { from, to: near, power });
    }
    if (power === 'corridor' && open(near) && open(far) && pawnCanLand(piece, far)) add(far, { wallTo: near });
    if (power === 'greenLattice' && !(dx && dy) && open(near) && open(far)) add(near, { wallTo: far });
    if (power === 'prism' && friendly(adjacent) && adjacent.kind !== 'K' && (!position.techniqueRules || (dx && dy))) {
      add(near, { guardIds: piece.kind === 'K' ? [adjacent.id] : [piece.id, adjacent.id] });
    }
    if (power === 'gravity' && enemy(adjacent)) held.push(adjacent.id);
    if ((power === 'sentry' || power === 'latch') && !(dx && dy) && open(near) && open(far)) {
      const end = at(3 * dx, 3 * dy);
      if (power === 'sentry') {
        add(far);
        if (open(end)) add(end);
      } else if (enemy(board[end])) add(end);
    }
  }
  if (held.length) add(from, { jamIds: held });
  return moves;
}

function specialMoves(position, normal) {
  if (erasedReply(position)) return [];
  const moves = normal.flatMap(move => {
    const power = position.board[move.from].stand;
    return timeStand(power) && !move.portal ? [{ ...move, power }] : [];
  });
  for (const [from, piece] of position.board.entries()) {
    if (piece?.side !== position.turn || !piece.stand || timeStand(piece.stand) || jammed(position, piece)) continue;
    const power = piece.stand;
    if (workshopPowers.includes(power) || ['stormVault', 'moonSeal', 'arise', 'shadowOath'].includes(power)) {
      moves.push(...workshopMoves(position, from, piece, normal)
        .filter(move => checkSquare(apply(position, move).position, position.turn) === null));
      continue;
    }
    if (power === 'recall') {
      const to = piece.id;
      if (to < 64 && !position.board[to] && canLand(position, to)) {
        const move = { from, to, power };
        if (checkSquare(apply(position, move).position, position.turn) === null) moves.push(move);
      }
      continue;
    }
    const adjacent = ['diamond', 'd4c', 'echoes', 'gold', 'hierophant', 'smoke', 'repulsion', 'domain', 'reforge', 'stone', 'mirror'].includes(power);
    const distance = adjacent ? 1 : 2;
    const candidates = [];
    const guardIds = [];
    const steps = power === 'zipper' || (power === 'smoke' && position.techniqueRules) ? directions.slice(4) : adjacent && power !== 'stone' ? directions : directions.slice(0, 4);
    for (const [dx, dy] of steps) {
      const x = fileOf(from), y = rankOf(from);
      const to = indexAt(x + dx * distance, y + dy * distance);
      const target = position.board[to];
      const move = { from, to, power };
      if (to < 0) continue;
      if (!target) {
        const jumps = power === 'zipper' || power === 'shadow' || (power === 'smoke' && piece.kind !== 'K');
        if (jumps && canLand(position, to) && (piece.kind !== 'P' || rankOf(to) !== ownRank(piece))) addMove(candidates, piece, move);
        if (power === 'hierophant' && canLand(position, to)) candidates.push(move);
        if (power === 'gold' && canLand(position, to) && rankOf(to) > 0 && rankOf(to) < 7 && position.reserve?.[piece.side]?.length) candidates.push(move);
        if (power === 'stone') {
          const wallTo = indexAt(x + dx * 2, y + dy * 2);
          if (wallTo >= 0 && !position.board[wallTo] && canLand(position, to) && canLand(position, wallTo)) candidates.push({ ...move, wallTo });
        }
        continue;
      }
      const ally = target.side === piece.side;
      if (power === 'diamond' && ally && target.kind !== 'K') candidates.push(move);
      if (power === 'domain' && ally && target.kind !== 'K') guardIds.push(target.id);
      if (power === 'reforge' && ally && target.kind === 'P') candidates.push(move);
      const swaps = power === 'd4c' || (power === 'shadowSwap' && target.kind !== 'K');
      if (swaps && ally && pawnCanLand(piece, to) && pawnCanLand(target, from)) candidates.push(move);
      if (power === 'mirror' && !ally && target.stand && target.stand !== 'mirror') candidates.push(move);
      if (ally || target.kind === 'K') continue;
      if (power === 'echoes') candidates.push(move);
      if (power === 'platinum' && !shielded(position, target) && (piece.kind !== 'P' || rankOf(to) !== ownRank(piece))) addMove(candidates, piece, move);
      if (power === 'hand' || power === 'repulsion') {
        const offset = power === 'hand' ? 1 : 2;
        const pullTo = indexAt(x + dx * offset, y + dy * offset);
        if (pullTo >= 0 && !position.board[pullTo] && canLand(position, pullTo) && pawnCanLand(target, pullTo)) candidates.push({ ...move, pullTo });
      }
    }
    if (guardIds.length) candidates.push({ from, to: from, power, guardIds });
    for (const move of candidates) {
      if (checkSquare(apply(position, move).position, position.turn) === null) moves.push(move);
    }
  }
  return moves;
}

function positionKey(position, moves) {
  const ep = moves.some(move => move.capture !== undefined) ? position.ep : '-';
  const squares = position.board.map(p => {
    if (!p) return '-';
    const rights = 'KRP'.includes(p.kind) && !p.moved ? '+' : '';
    return `${p.side}${p.kind}${rights}${p.stand ?? ''}${p.spent ? '!' : ''}${shielded(position, p) ? '*' : ''}${jammed(position, p) ? '~' : ''}${p.recruited ? '^' : ''}`;
  });
  if (position.barrier) squares.push(`${position.barrier.solid ? 'wall' : 'block'}${position.barrier.squares?.slice().sort((a, b) => a - b).join(',') ?? position.barrier.square}`);
  const whitePawns = position.reserve?.w?.length ?? 0;
  const blackPawns = position.reserve?.b?.length ?? 0;
  if (whitePawns || blackPawns) squares.push(`pawns${whitePawns},${blackPawns}`);
  if (position.recruits?.w?.length || position.recruits?.b?.length) {
    squares.push(`recruits${['w', 'b'].map(side => (position.recruits[side] ?? []).slice().sort().join('')).join(',')}`);
  }
  if (erasedReply(position)) squares.push('erased');
  return [position.turn, ep, ...squares].join('/');
}

function recordVisits(visited, board) {
  const all = { ...visited };
  for (const [square, piece] of board.entries()) {
    if (piece && !all[piece.id]?.includes(square)) all[piece.id] = [...(all[piece.id] ?? []), square];
  }
  return all;
}

export function newMatch(position = newPosition(), rule) {
  return { position, rule, visited: recordVisits({}, position.board), seen: { [positionKey(position, legal(position))]: 1 }, rev: 0, log: [] };
}

const choose = (items, random) => items[Math.min(items.length - 1, Math.floor(random() * items.length))];

function alternateBackRanks() {
  const open = [1, 2, 3, 5, 6];
  const layouts = [];
  for (const queen of open) {
    const remaining = open.filter(x => x !== queen);
    for (const light of remaining.filter(x => x % 2 === 0)) {
      for (const dark of remaining.filter(x => x % 2 === 1)) {
        const row = Array.from(backRank);
        for (const file of remaining) row[file] = file === light || file === dark ? 'B' : 'N';
        row[queen] = 'Q';
        const rank = row.join('');
        if (rank !== backRank) layouts.push(rank);
      }
    }
  }
  return layouts;
}

const alternateRanks = alternateBackRanks();
const mazeLayouts = [[18, 21, 42, 45], [17, 22, 41, 46], [26, 29, 34, 37]];
const portalLayouts = [
  [[17, 46], [22, 41]],
  [[19, 44], [20, 43]],
  [[26, 37], [29, 34]],
];

export function normalizeConfig(input) {
  if (input !== undefined && (!input || typeof input !== 'object' || Array.isArray(input))) return null;
  const mode = input?.mode ?? DEFAULT_CONFIG.mode;
  const rule = input?.rule ?? DEFAULT_CONFIG.rule;
  const source = input?.source ?? DEFAULT_CONFIG.source;
  const arena = input?.arena ?? DEFAULT_CONFIG.arena;
  if (typeof mode !== 'string' || (mode !== 'random' && !hasOwn(MODES, mode))) return null;
  if (typeof rule !== 'string' || (!['random', 'none'].includes(rule) && !hasOwn(VARIANTS, rule))) return null;
  if (typeof source !== 'string' || !hasOwn(POWER_SETS, source)) return null;
  if (rule === 'open' && source !== 'scouts') return null;
  if (rule === 'draft' && (source !== 'mixed' || mode !== 'classic' || arena !== 'ordinary' || input?.relic != null)) return null;
  if (typeof arena !== 'string' || (arena !== 'random' && !hasOwn(ARENAS, arena))) return null;
  const config = { mode, rule, source, arena };
  if (input?.relic != null) {
    if (typeof input.relic !== 'string' || !hasOwn(RELICS, input.relic)) return null;
    config.relic = input.relic;
  }
  if (input?.deck != null) {
    const deck = input.deck;
    const size = deckSize(source);
    const pool = POWER_SETS[source].powers;
    if (rule !== 'deck' || !Array.isArray(deck) || deck.length !== size || new Set(deck).size !== size || deck.some(id => !pool.includes(id))) return null;
    config.deck = pool.filter(id => deck.includes(id));
  }
  return config;
}

export function newVariantMatch(previousId, random = Math.random, requested = 'random', chosenDeck, source = 'stands') {
  if (requested === 'none') return newMatch();
  const id = requested === 'random' ? choose(Object.keys(VARIANTS).filter(candidate => candidate !== previousId && !['open', 'draft'].includes(candidate)), random) : requested;
  const rule = { id };
  const rank = id === 'remix' ? choose(alternateRanks, random) : backRank;
  const position = newPosition(rank);
  if (id === 'draft') {
    rule.draft = { w: [], b: [], turn: 'w' };
  } else if (id === 'opening') {
    const file = choose([1, 6], random);
    const stand = choose(POWER_SETS[source].starters, random);
    position.board[file].stand = stand;
    position.board[file + 56].stand = stand;
    rule.opening = { stand, file };
  } else if (id === 'prepared' || id === 'open') {
    rule.charges = [1, 6].map((file, index) => {
      const stand = POWER_SETS[source].starters[id === 'open' ? index : 0];
      position.board[file].stand = stand;
      position.board[file + 56].stand = stand;
      return { file, stand };
    });
  } else if (id === 'deck') {
    const deck = chosenDeck ? chosenDeck.slice() : source === 'stands' ? [
      choose(['world', 'crimson'], random),
      choose(['d4c', 'hand', 'zipper'], random),
      choose(['diamond', 'echoes', 'hierophant'], random),
    ] : [];
    while (deck.length < deckSize(source)) deck.push(choose(POWER_SETS[source].powers.filter(stand => !deck.includes(stand)), random));
    rule.deck = deck;
  } else if (id === 'trophy') {
    rule.claimed = {};
  }
  return newMatch(position, rule);
}

export function newConfiguredMatch(input = DEFAULT_CONFIG, previous = {}, random = Math.random, techniqueRules = 0) {
  const config = normalizeConfig(input);
  if (!config) throw new RangeError('Unsupported match configuration');
  const mode = config.mode === 'random' ? choose(Object.keys(MODES).filter(id => id !== previous.mode), random) : config.mode;
  const match = newVariantMatch(previous.rule?.id, random, config.rule, config.deck, config.source);
  const available = ['gates', 'maze', 'reserve'].filter(id => id !== previous.position?.arena?.id);
  const id = config.relic === 'gates' ? 'gates' : config.arena === 'random' ? choose(available, random) : config.arena;
  const arena = id === 'gates' ? { id, gates: choose(portalLayouts, random) } :
    id === 'maze' ? { id, walls: choose(mazeLayouts, random) } :
    id === 'reserve' ? { id } : undefined;
  let position = { ...match.position, arena, ...(techniqueRules ? { techniqueRules } : {}) };
  const relicPower = config.relic && RELICS[config.relic].power;
  if (relicPower) {
    for (const square of [1, 57]) position.board[square].stand = relicPower;
    if (match.rule?.opening?.file === 1) match.rule.opening.stand = relicPower;
    const starter = match.rule?.charges?.find(charge => charge.file === 1);
    if (starter) starter.stand = relicPower;
  }
  if (mode === 'light') {
    const leftOut = [9, 14, 49, 54];
    const board = position.board.map((piece, index) => piece?.kind === 'Q' || leftOut.includes(index) ? null : piece);
    position = { ...position, board };
  }
  return { ...match, position, mode, config, visited: recordVisits({}, position.board), seen: { [positionKey(position, legal(position))]: 1 } };
}

export function pickDraft(match, side, power) {
  const draft = match.rule?.draft;
  if (!draft || draft.turn !== side || !DRAFT_POOL.includes(power) || [...draft.w, ...draft.b].includes(power)) return null;
  const picks = { ...draft, [side]: [...draft[side], power] };
  picks.turn = picks.w.length === 2 && picks.b.length === 2 ? null : opposite(side);
  if (picks.turn) return { ...match, rule: { ...match.rule, draft: picks } };
  const board = match.position.board.slice();
  for (const [color, offset] of [['w', 0], ['b', 56]]) {
    for (const [index, file] of [1, 6].entries()) board[offset + file] = { ...board[offset + file], stand: picks[color][index] };
  }
  const position = { ...match.position, board };
  const core = position.techniqueRules >= 2 ? engine42 : { positionKey, legal };
  return { ...match, position, rule: { ...match.rule, draft: picks }, seen: { [core.positionKey(position, core.legal(position))]: 1 } };
}

function awakeningChance(rule, square, captured, source) {
  if (['draft', 'open', 'prepared'].includes(rule?.id)) return 0;
  if (rule?.id === 'resonance') return RESONANCE_SQUARES.includes(square) ? .55 : .25;
  if (rule?.id === 'trophy' && captured && !rule.claimed?.[source.side]) return 1;
  if (rule?.id === 'flank') return [0, 7].includes(fileOf(square)) ? .65 : .15;
  if (rule?.id === 'capture') return captured ? .7 : 0;
  if (rule?.id === 'quiet') return captured ? 0 : .5;
  if (rule?.id === 'vanguard') return (rankOf(square) >= 4) === (source.side === 'w') ? .65 : .1;
  if (rule?.id === 'pawn') return source.kind === 'P' ? .75 : .15;
  return STAND_CHANCE;
}

function bonusMoves(position, phase) {
  return legal(position, phase.from).filter(move => {
    if (phase.excludeId !== undefined) return position.board[move.from].id !== phase.excludeId;
    return move.from !== phase.firstTo || move.to !== phase.firstFrom;
  });
}

export function choices(match) {
  if (match.result || match.rule?.draft?.turn) return { normal: [], powers: [], recruits: [] };
  if (match.extra) return { normal: bonusMoves(match.position, match.extra), powers: [], recruits: [] };
  const normal = legal(match.position);
  return { normal, powers: specialMoves(match.position, normal), recruits: recruitMoves(match.position) };
}

function recruitMoves(position) {
  const { turn, board } = position;
  if (erasedReply(position) || !position.recruits?.[turn]?.length) return [];
  const moves = [];
  const start = turn === 'w' ? 0 : 32;
  for (const kind of new Set(position.recruits[turn])) {
    for (let to = start; to < start + 32; to++) {
      if (board[to] || !canLand(position, to)) continue;
      const move = { to, recruit: kind };
      if (checkSquare(apply(position, move).position, turn) === null) moves.push(move);
    }
  }
  return moves;
}

function resultFor(position, mode) {
  const normal = legal(position);
  if (!normal.length && !specialMoves(position, normal).length && !recruitMoves(position).length) {
    return checkSquare(position, position.turn) !== null ? { reason: 'mate', winner: opposite(position.turn) } : { reason: 'stalemate' };
  }
  if (position.halfmove >= 100) return { reason: 'quiet' };
  if (mode !== 'summit' && !position.recruits?.w?.length && !position.recruits?.b?.length && position.board.every(piece => !piece || piece.kind === 'K') &&
      !position.board.some(piece => ['gold', 'arise'].includes(piece?.stand) && position.reserve?.[piece.side]?.length)) return { reason: 'bare' };
  return null;
}

function startBonus(position, phase) {
  const sameSide = { ...position, turn: opposite(position.turn), ep: undefined };
  return bonusMoves(sameSide, phase).length ? { position: sameSide, phase } : null;
}

function timeBonus(position, move) {
  return startBonus(position, { stand: move.power, firstFrom: move.from, firstTo: move.to, from: move.to });
}

function bastionSquares(board) {
  return board.flatMap((piece, index) => piece?.kind === 'R' && [0, 7, 56, 63].includes(piece.id) ? [index] : []);
}

function countChecks(match, side, check) {
  return match.mode === 'checks' && check ? { ...match.checks, [side]: (match.checks?.[side] ?? 0) + 1 } : match.checks;
}

function modeVictory(position, move, mode, checks) {
  const winner = opposite(position.turn);
  if (mode === 'race' && move.promotion) return { reason: 'race', winner };
  if (mode === 'summit' && RESONANCE_SQUARES.some(square => position.board[square]?.kind === 'K' && position.board[square].side === winner)) {
    return { reason: 'summit', winner };
  }
  if (mode === 'checks' && checks?.[winner] >= 3) return { reason: 'checks', winner };
  if (mode === 'bastion' && !bastionSquares(position.board).some(square => position.board[square].side === position.turn)) return { reason: 'bastion', winner };
  return null;
}

export function play(match, action, random = Math.random) {
  const available = choices(match);
  const move = action.recruit ? available.recruits.find(candidate => candidate.recruit === action.recruit && candidate.to === action.to) :
    (action.activate ? available.powers : available.normal).find(candidate =>
      candidate.from === action.from && candidate.to === action.to && candidate.promotion === (action.promotion ?? undefined));
  if (!move || match.rule?.draft?.turn) return null;
  const { from, to, power, pullTo, wallTo } = move;
  const side = match.position.turn;
  const source = match.position.board[from];
  let { position, moved, captured } = apply(match.position, move);
  if (power) {
    if (power !== 'mirror') delete moved.stand;
    moved.spent = true;
  }
  const check = checkSquare(position, position.turn) !== null;
  if (erasedReply(position) && (check || !legal(position).length)) delete position.erased;
  const checks = countChecks(match, side, check);
  let result = modeVictory(position, move, match.mode, checks) ?? resultFor(position, match.mode);
  let extra, rule = match.rule;
  const entry = { from, to, power, pullTo, wallTo, side, captured: captured?.kind, promotion: move.promotion, recruit: move.recruit, portal: move.portal, castle: move.rookFrom !== undefined, number: match.rev + 1 };
  if (power && checkSquare(match.position, side) !== null) entry.escapedCheck = true;
  const affected = move.guardIds ?? move.jamIds;
  if (affected) entry.affected = match.position.board.flatMap((piece, index) => piece && affected.includes(piece.id) ? [index] : []);
  if (power === 'world') {
    const bonus = !check && !result && timeBonus(position, move);
    if (bonus) ({ position, phase: extra } = bonus);
    entry.protected = check && !result;
    entry.bonus = !!bonus;
  } else if (power === 'crimson' && !check && !result) {
    const limited = { ...position, erased: side };
    if (legal(limited).length) {
      position = limited;
      entry.erased = true;
    }
  } else if (!power && !move.recruit && !match.extra && !moved.stand && !moved.spent && !result && !match.visited[source.id]?.includes(to)) {
    const chance = awakeningChance(rule, to, captured, source);
    if (chance === 1 || random() < chance) {
      const pool = match.config || rule ? POWER_SETS[match.config?.source ?? 'stands'].powers : originalStands;
      moved.stand = choose(rule?.deck ?? pool, random);
      entry.awaken = moved.stand;
      if (chance === 1) rule = { ...rule, claimed: { ...rule.claimed, [side]: true } };
    }
  }
  if (!extra && !match.extra && match.mode === 'double' && !check && !result && power !== 'world' && !move.recruit) {
    const bonus = startBonus(position, { excludeId: source.id });
    if (bonus) ({ position, phase: extra } = bonus);
  }
  const seen = { ...match.seen };
  if (!extra && !result) {
    const checkSuffix = checks ? `/checks${checks.w ?? 0},${checks.b ?? 0}` : '';
    const key = positionKey(position, legal(position)) + checkSuffix;
    seen[key] = (seen[key] ?? 0) + 1;
    if (seen[key] >= 3) result = { reason: 'repeat' };
  }
  const taken = match.taken ?? match.log.reduce((counts, move) =>
    move.captured ? { ...counts, [move.side]: [...counts[move.side], move.captured] } : counts, { w: [], b: [] });
  const captures = captured ? { ...taken, [side]: [...taken[side], captured.kind] } : taken;
  return { ...match, position, rule, seen, checks, taken: captures, visited: recordVisits(match.visited, position.board), extra, result, rev: match.rev + 1, log: [entry, ...match.log].slice(0, 8) };
}

function targetMap(moves, board) {
  const map = {};
  for (const move of moves) {
    const targets = map[move.from] ??= [];
    if (targets[targets.length - 1]?.to === move.to) continue;
    const mark = stationaryPowers.has(move.power) || ['d4c', 'shadowSwap'].includes(move.power);
    const effects = [move.pullTo, move.wallTo].filter(square => square !== undefined);
    const affected = move.guardIds || move.jamIds;
    if (affected) {
      for (const [square, piece] of board.entries()) if (piece && affected.includes(piece.id)) effects.push(square);
    }
    targets.push({ to: move.to, capture: !mark && (move.capture !== undefined || !!board[move.to]), mark, portal: move.portal, pullTo: move.pullTo, wallTo: move.wallTo, effects: effects.length ? effects : undefined, promotion: !!move.promotion });
  }
  return map;
}

export function snapshot(match, side, ready = true, controlsTurn = true) {
  const { board, turn, shield, jam, barrier, arena } = match.position;
  const canMove = ready && controlsTurn && side === turn && !match.result && !match.rule?.draft?.turn;
  const { normal, powers, recruits } = canMove ? choices(match) : { normal: [], powers: [], recruits: [] };
  const recruitTargets = {};
  for (const move of recruits) (recruitTargets[move.recruit] ??= []).push(move.to);
  return {
    board, turn, side, canMove, ready, techniqueRules: match.position.techniqueRules,
    log: match.log, taken: match.taken, check: checkSquare(match.position, turn),
    shield: shield?.id !== undefined ? board.findIndex(p => p?.id === shield.id) : null,
    warded: shield?.ids ? board.flatMap((p, index) => p && shield.ids.includes(p.id) ? [index] : []) : undefined,
    jam: jam ? board.findIndex(p => p?.id === jam.id) : null,
    jammed: jam?.ids ? board.flatMap((p, index) => p && jam.ids.includes(p.id) ? [index] : []) : undefined,
    barrier: barrier?.square ?? null,
    barriers: barrier?.squares,
    solidBarrier: barrier?.solid ? barrier.square : undefined,
    solidBarriers: barrier?.solid ? barrier.squares : undefined,
    arena,
    erased: erasedReply(match.position),
    recruits: match.position.recruits,
    recruitTargets,
    reserves: { w: match.position.reserve?.w?.length ?? 0, b: match.position.reserve?.b?.length ?? 0 },
    rule: match.rule,
    mode: match.mode ?? 'classic',
    config: normalizeConfig(match.config) ?? DEFAULT_CONFIG,
    checks: match.mode === 'checks' ? { w: 0, b: 0, ...match.checks } : undefined,
    bastions: match.mode === 'bastion' ? bastionSquares(board) : undefined,
    extra: match.extra, result: match.result,
    targets: targetMap(normal, board), powerTargets: targetMap(powers, board), rev: match.rev,
  };
}

const value = { P: 1, N: 3.2, B: 3.3, R: 5, Q: 9, K: 0 };
export const BOT_LEVELS = {
  easy: { name: 'Лёгкий', copy: 'Бот выбирает из нескольких похожих ходов и оставляет больше шансов на ошибку.' },
  normal: { name: 'Средний', copy: 'Бот оценивает взятия, безопасность фигур и условия победы.' },
  hard: { name: 'Сложный', copy: 'Бот сравнивает сильные ходы и просчитывает вероятный ответ соперника.' },
};

function forecast(match, side) {
  if (!match) return -10000;
  if (match.result) return match.result.winner ? (match.result.winner === side ? 10000 : -10000) : 0;
  let score = 0;
  for (const piece of match.position.board) {
    if (piece) score += (piece.side === side ? 1 : -1) * (value[piece.kind] + (piece.stand ? .65 : 0));
  }
  for (const color of ['w', 'b']) {
    const sign = color === side ? 1 : -1;
    score += sign * (match.checks?.[color] ?? 0) * 2;
    score += sign * (match.position.recruits?.[color] ?? []).reduce((total, kind) => total + value[kind] * .6, 0);
  }
  return score;
}

export const BOT_STYLES = {
  balanced: { name: 'Сбалансированный', capture: 2, risk: 1.45, power: -.8, check: .7 },
  aggressive: { name: 'Агрессивный', capture: 2.8, risk: 1.05, power: -.8, check: 1.6 },
  cautious: { name: 'Осторожный', capture: 1.7, risk: 2.25, power: -.8, check: .5 },
  technique: { name: 'Любитель техник', capture: 2, risk: 1.45, power: 1.8, check: .7 },
};

export function botMove(match, random = Math.random, level = 'normal', style = 'balanced', allowed = () => true) {
  const { normal, powers, recruits } = choices(match);
  const weights = hasOwn(BOT_STYLES, style) ? BOT_STYLES[style] : BOT_STYLES.balanced;
  const ranked = [];
  for (const move of [...normal, ...powers, ...recruits]) {
    if (!allowed(move)) continue;
    const { position, moved, captured } = apply(match.position, move);
    const stationary = stationaryPowers.has(move.power);
    const end = stationary ? move.from : move.to;
    const center = 7 - Math.abs(fileOf(end) - 3.5) - Math.abs(rankOf(end) - 3.5);
    const check = checkSquare(position, position.turn) !== null;
    const underAttack = attacked(position.board, end, position.turn, position);
    let score = center * .16 + random() * (level === 'easy' ? 3.2 : 1.25);
    if (modeVictory(position, move, match.mode, countChecks(match, moved.side, check))) score += 2000;
    if (match.mode === 'checks' && check) score += 2;
    if (match.mode === 'bastion' && captured?.kind === 'R' && [0, 7, 56, 63].includes(captured.id)) score += 4;
    if (match.mode === 'summit' && moved.kind === 'K' && !stationary) score += center * .35;
    if (match.mode === 'race' && moved.kind === 'P' && !stationary) score += (moved.side === 'w' ? rankOf(end) : 7 - rankOf(end)) * .28;
    if (captured) score += value[captured.kind] * weights.capture + (captured.stand ? 1.5 : 0);
    if (underAttack) score -= value[moved.kind] * weights.risk;
    if (move.recruit) score += value[move.recruit] * .38 + 1.35;
    if (move.promotion) score += value[move.promotion];
    if (move.rookFrom !== undefined) score += 1.7;
    if (check) score += resultFor(position, match.mode)?.reason === 'mate' ? 1000 : weights.check;
    if (move.power) {
      score += weights.power;
      if (move.power === 'world' && !check && timeBonus(position, move)) score += 2.4;
      if (move.power === 'crimson' && !check && legal({ ...position, erased: moved.side }).length) score += underAttack ? 2.7 : 1.2;
      if (move.power === 'diamond' && attacked(position.board, move.to, position.turn, position)) score += value[position.board[move.to].kind] * .53;
      if (move.pullTo !== undefined && attacked(position.board, move.pullTo, match.position.turn, position)) score += value[position.board[move.pullTo].kind] * .43;
      if (move.power === 'echoes') score += value[position.board[move.to].kind] * .32;
      if (['gold', 'arise'].includes(move.power) && !attacked(position.board, move.to, position.turn, position)) score += 1.8;
      if (move.power === 'shadowOath') score += 2.4;
      if (move.power === 'reforge') score += 2;
      if (move.power === 'domain') score += .22 * move.guardIds.length;
      if (move.power === 'mirror') score += 1.75;
      if (move.power === 'hierophant' || move.power === 'stone') {
        const blocked = legal({ ...position, barrier: undefined }).filter(reply => !canLand(position, reply.to)).length;
        score += Math.min(1.7, blocked * .65);
      }
    }
    ranked.push({ action: { from: move.from, to: move.to, promotion: move.promotion, activate: !!move.power, recruit: move.recruit }, score });
  }
  ranked.sort((a, b) => b.score - a.score);
  const best = ranked[0];
  if (!best || best.score >= 900) return best?.action;
  if (level === 'easy') {
    const options = ranked.slice(0, 7).filter(candidate => candidate.score >= best.score - 5);
    return choose(options, random).action;
  }
  if (level !== 'hard') return best.action;
  const side = match.position.turn;
  let selected = best.action, highest = -Infinity;
  const noAwakening = () => 1;
  for (const { action, score } of ranked.slice(0, 6)) {
    let next = play(match, action, noAwakening);
    for (let reply = 0; reply < 2 && next && !next.result; reply++) {
      const answer = botMove(next, () => .5);
      if (!answer) break;
      const ownBonus = next.position.turn === side;
      next = play(next, answer, noAwakening);
      if (!ownBonus) break;
    }
    const estimate = forecast(next, side) + score * .42;
    if (estimate > highest) {
      selected = action;
      highest = estimate;
    }
  }
  return selected;
}

export const ROOM_REACTIONS = {
  nice: 'Хороший ход!',
  oops: 'Вот это поворот!',
  thanks: 'Спасибо за игру!',
  rematch: 'Сыграем ещё?',
};

export function normalizeRoomFormat(input) {
  if (input === undefined) return { minutes: 0, increment: 0, wins: 1 };
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const { minutes, increment, wins } = input;
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 60 ||
    !Number.isInteger(increment) || increment < 0 || increment > 60 ||
    (!minutes && increment) || ![1, 2, 3].includes(wins)) return null;
  return { minutes, increment, wins };
}

export function roomClock(format, since = null) {
  const base = format.minutes * 60000;
  return base ? { remaining: { w: base, b: base }, since } : undefined;
}

export function clockRemaining(clock, side, now) {
  const elapsed = clock.since === null ? 0 : Math.max(0, now - clock.since);
  return Math.max(0, clock.remaining[side] - elapsed);
}

export function settleInviteRound(game, hostSide) {
  const series = game.series;
  if (!series) return game;
  const winner = game.result.winner;
  const host = series.host + Number(winner === hostSide);
  const guest = series.guest + Number(!!winner && winner !== hostSide);
  return { ...game, series: { host, guest, rounds: series.rounds + 1,
    winner: host >= game.format.wins ? 'host' : guest >= game.format.wins ? 'guest' : undefined } };
}

export function nextInviteRound(before, after, hostSide, now) {
  if (before.clock) {
    const side = before.position.turn;
    const passed = after.position.turn !== side;
    const increment = !after.result && passed ? before.format.increment * 1000 : 0;
    after.clock = {
      remaining: { ...before.clock.remaining, [side]: clockRemaining(before.clock, side, now) + increment },
      since: after.result ? null : Math.max(before.clock.since, now),
    };
  }
  return after.result ? settleInviteRound(after, hostSide) : after;
}

export const TEAM_SIDES = ['w', 'b'];
export const MAX_TEAM_SIZE = 4;

export function normalizeTeamSetup(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const { w, b, hostSide = 'w' } = input;
  const validSize = size => Number.isInteger(size) && size >= 1 && size <= MAX_TEAM_SIZE;
  return validSize(w) && validSize(b) && TEAM_SIDES.includes(hostSide) ? { w, b, hostSide } : null;
}

export function createTeams(setup, host) {
  const players = { w: Array(setup.w).fill(null), b: Array(setup.b).fill(null) };
  players[setup.hostSide][0] = host;
  return { players, next: { w: 0, b: 0 } };
}

export function teamSeat(teams, key) {
  for (const side of TEAM_SIDES) {
    const index = teams.players[side].findIndex(player => player?.key === key);
    if (index >= 0) return { side, index };
  }
  return null;
}

export function teamsReady(teams) {
  return teams.players.w.every(Boolean) && teams.players.b.every(Boolean);
}

export function teamAvailability(teams) {
  return Object.fromEntries(TEAM_SIDES.map(side => {
    const players = teams.players[side];
    return [side, { size: players.length, open: players.filter(player => !player).length }];
  }));
}

export function publicTeams(teams, self, hostSide) {
  return {
    self: self.index,
    hostSide,
    next: teams.next,
    players: Object.fromEntries(TEAM_SIDES.map(side => [side,
      teams.players[side].map(member => member && { name: member.name, avatar: member.avatar }),
    ])),
  };
}

export function rotateTeam(teams, side) {
  const next = (teams.next[side] + 1) % teams.players[side].length;
  return { ...teams, next: { ...teams.next, [side]: next } };
}

export const TROPHIES_PER_WIN = 10;
export const FAME_AVATARS = {
  knight: '♞', crown: '♛', tower: '♜', moon: '☾', comet: '✦', lotus: '❋',
};
export const FAME_SLOTS = {
  move: 'След хода', selection: 'Выбор фигуры', board: 'Рамка доски', badge: 'Знак игрока', capture: 'Эффект взятия', rift: 'Тема «Разлома»',
};
export const FAME_REWARDS = [
  { id: 'mint', slot: 'move', trophies: 10, name: 'Мятный след', copy: 'Бирюзовый след на клетках твоего последнего хода.' },
  { id: 'ember-sand', slot: 'board', trophies: 10, name: 'Тёплый базальт', copy: 'Янтарный обод и более глубокие цвета доски.' },
  { id: 'pulse', slot: 'selection', trophies: 20, name: 'Пульс', copy: 'Бирюзовая пунктирная рамка на клетке выбранной фигуры.' },
  { id: 'ember', slot: 'move', trophies: 30, name: 'Янтарные искры', copy: 'Тёплая вспышка под фигурой после твоего хода.' },
  { id: 'ripple', slot: 'move', trophies: 30, name: 'Волна времени', copy: 'Голубая дуга на исходной и целевой клетках хода.' },
  { id: 'shard-capture', slot: 'capture', trophies: 30, name: 'Кристальный удар', copy: 'При взятии вокруг цели разлетаются холодные осколки. В конце остаётся контур клетки.' },
  { id: 'rift-dawn', slot: 'rift', trophies: 30, name: 'Рассвет в Разломе', copy: 'Розовый камень и сливовые клетки на активной доске «Разлома», в том числе в 3D.' },
  { id: 'orbit', slot: 'selection', trophies: 60, name: 'Орбита', copy: 'Фиолетовое кольцо вокруг выбранной фигуры.' },
  { id: 'crescent', slot: 'badge', trophies: 60, name: 'Полумесяц', copy: 'Светлый серп рядом с аватаром. Его видно и сопернику.' },
  { id: 'sunset', slot: 'board', trophies: 80, name: 'Закатная рамка', copy: 'Розовое свечение по краям доски.' },
  { id: 'glacier', slot: 'board', trophies: 100, name: 'Ледяная рамка', copy: 'Холодное свечение по краям доски.' },
  { id: 'comet-mark', slot: 'badge', trophies: 130, name: 'Кометный знак', copy: 'Голубая звезда рядом с аватаром. Её видно и сопернику.' },
  { id: 'royal', slot: 'badge', trophies: 160, name: 'Королевская печать', copy: 'Золотая метка вокруг аватара. Её видно и сопернику.' },
  { id: 'nova', slot: 'move', trophies: 250, name: 'Новая звезда', copy: 'Радужное свечение под фигурой после твоего хода.' },
];
export const trophyCount = wins => wins * TROPHIES_PER_WIN;
export function fameMilestones(trophies, gain = 0) {
  const unlocked = FAME_REWARDS.filter(reward => reward.trophies <= trophies && reward.trophies > trophies - gain);
  const target = FAME_REWARDS.find(reward => reward.trophies > trophies)?.trophies;
  return { unlocked, next: target ? FAME_REWARDS.filter(reward => reward.trophies === target) : [], remaining: target ? target - trophies : 0 };
}

const fameById = new Map(FAME_REWARDS.map(reward => [reward.id, reward]));
const blankWardrobe = { move: 'none', selection: 'none', board: 'none', badge: 'none' };

function normalizeWardrobe(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const wardrobe = { ...blankWardrobe };
  for (const [slot, reward] of Object.entries(value)) {
    if (!Object.prototype.hasOwnProperty.call(FAME_SLOTS, slot) || (reward !== 'none' && fameById.get(reward)?.slot !== slot)) return null;
    if (reward !== 'none' || slot in blankWardrobe) wardrobe[slot] = reward;
  }
  return wardrobe;
}

export function readFameWardrobe(value, legacyEffect) {
  if (typeof value === 'string') {
    try { value = JSON.parse(value); } catch { value = null; }
  }
  const saved = normalizeWardrobe(value);
  if (saved) return saved;
  const wardrobe = { ...blankWardrobe };
  const legacy = fameById.get(legacyEffect);
  if (legacy) wardrobe[legacy.slot] = legacy.id;
  return wardrobe;
}

export function normalizeFameProfile(input) {
  if (typeof input?.name !== 'string' || input.name.length > 100 || typeof input.avatar !== 'string') return null;
  const name = input.name.normalize('NFKC').trim().replace(/ +/g, ' ');
  if (!/^[\p{L}\p{N}][\p{L}\p{N}_ -]{1,19}$/u.test(name) ||
      !Object.prototype.hasOwnProperty.call(FAME_AVATARS, input.avatar)) return null;
  if (Object.prototype.hasOwnProperty.call(input, 'wardrobe')) {
    const wardrobe = normalizeWardrobe(input.wardrobe);
    if (!wardrobe) return null;
    const effect = Object.values(wardrobe).find(reward => reward !== 'none') ?? 'none';
    return { name, avatar: input.avatar, effect, wardrobe };
  }
  if (input.effect !== 'none' && !fameById.has(input.effect)) return null;
  return { name, avatar: input.avatar, effect: input.effect };
}

export function canEquipFame(effect, trophies) {
  return effect === 'none' || trophies >= (fameById.get(effect)?.trophies ?? Infinity);
}

export const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });
export const error = (code, status) => json({ error: code }, status);

const inviteAlphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const keyPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
export const codePattern = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/;
export const createCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), n => inviteAlphabet[n & 31]).join('');
export const uuidFrom = request => request.headers.get('authorization')?.replace(/^Bearer /, '');

export async function hash(key) {
  if (typeof key !== 'string' || !keyPattern.test(key)) return null;
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  return Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('');
}

export async function payload(request, limit = 2048) {
  if (!request.headers.get('content-type')?.startsWith('application/json') || !request.body) return null;
  const reader = request.body.getReader();
  const utf8 = new TextDecoder();
  let body = '', bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return null;
      }
      body += utf8.decode(value, { stream: true });
    }
    const parsed = JSON.parse(body + utf8.decode());
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}


const relicWallet = `SELECT p.wins, COALESCE(SUM(r.cost), 0) AS spent,
  group_concat(r.relic) AS unlocked, EXISTS (SELECT 1 FROM creator_rewards WHERE player = p.id) AS creatorRewards
  FROM rating_players AS p
  LEFT JOIN relic_unlocks AS r ON r.player = p.id WHERE p.id = ? GROUP BY p.id`;

export async function ownsRelic(db, profileKey, relic) {
  const player = await hash(profileKey);
  if (!player || !Object.hasOwn(RELICS, relic)) return false;
  const { owned } = await db.prepare(`SELECT EXISTS (SELECT 1 FROM relic_unlocks WHERE player = ? AND relic = ?)
    OR EXISTS (SELECT 1 FROM creator_rewards WHERE player = ?) AS owned`).bind(player, relic, player).first();
  return !!owned;
}

export async function relicApi(db, request) {
  if (!['GET', 'POST'].includes(request.method)) return error('method_not_allowed', 405);
  const player = await hash(uuidFrom(request));
  if (!player) return error('rating_profile_required', 400);
  let opened = null;
  if (request.method === 'POST') {
    const body = await payload(request, 128);
    const relic = body?.relic;
    if (typeof relic !== 'string' || !Object.hasOwn(RELICS, relic)) return error('bad_request', 400);
    const cost = RELICS[relic].cost;
    await db.prepare(`INSERT INTO relic_unlocks (player, relic, cost)
      SELECT id, ?, ? FROM rating_players WHERE id = ? AND wins * ? >= ? + (
        SELECT COALESCE(SUM(cost), 0) FROM relic_unlocks WHERE player = ?
      ) AND NOT EXISTS (SELECT 1 FROM creator_rewards WHERE player = rating_players.id)
      ON CONFLICT(player, relic) DO NOTHING`).bind(relic, cost, player, SIGILS_PER_WIN, cost, player).run();
    opened = relic;
  }
  const wallet = await db.prepare(relicWallet).bind(player).first();
  const unlocked = wallet?.creatorRewards ? Object.keys(RELICS) : wallet?.unlocked?.split(',') ?? [];
  if (opened && !unlocked.includes(opened)) return error('insufficient_sigils', 409);
  return json({ balance: (wallet?.wins ?? 0) * SIGILS_PER_WIN - (wallet?.spent ?? 0), unlocked });
}


const onlineSeconds = 75;
const minimumUpdateSeconds = 12;
const presenceActivities = new Set(['menu', 'training', 'arena', 'rift', 'waiting']);
let lastPresenceSweep = 0;

async function listPresence(request, env, cutoff) {
  const denied = await feedbackOwnerError(request, env);
  if (denied) return denied;
  const { results } = await env.DB.prepare(`SELECT profiles.name, presence.activity, count(*) OVER () AS total
    FROM player_presence AS presence LEFT JOIN rating_players AS profiles ON profiles.id = presence.profile_id
    WHERE presence.seen > ? ORDER BY presence.seen DESC, presence.id LIMIT 100`).bind(cutoff).all();
  return json({ total: results[0]?.total ?? 0, entries: results.map(({ name, activity }) => ({ name, activity })) });
}

export async function presenceApi(request, url, env, context) {
  const db = env.DB;
  if (!db) return error('service_unavailable', 503);
  if (request.headers.has('origin') && request.headers.get('origin') !== url.origin) return error('bad_origin', 403);
  if (request.method !== 'GET' && request.method !== 'POST') return error('method_not_allowed', 405);

  const now = Math.floor(Date.now() / 1000);
  const cutoff = now - onlineSeconds;
  if (url.pathname === '/api/presence/online') {
    return request.method === 'GET' ? listPresence(request, env, cutoff) : error('method_not_allowed', 405);
  }
  if (request.method === 'POST') {
    const body = await payload(request, 256);
    const id = await hash(body?.key);
    if (!id) return error('bad_request', 400);
    const profileId = await hash(body.profileKey);
    const activity = presenceActivities.has(body.activity) ? body.activity : 'unknown';
    await db.prepare(`INSERT INTO player_presence (id, seen, profile_id, activity)
      VALUES (?, ?, (SELECT id FROM rating_players WHERE id = ?), ?)
      ON CONFLICT(id) DO UPDATE SET seen = excluded.seen,
        profile_id = CASE WHEN excluded.activity = 'unknown' THEN player_presence.profile_id ELSE excluded.profile_id END,
        activity = CASE WHEN excluded.activity = 'unknown' THEN player_presence.activity ELSE excluded.activity END
      WHERE excluded.seen >= player_presence.seen + ? OR (
        excluded.activity <> 'unknown' AND excluded.seen >= player_presence.seen AND (
          excluded.profile_id IS NOT player_presence.profile_id OR excluded.activity <> player_presence.activity
        )
      )`).bind(id, now, profileId, activity, minimumUpdateSeconds).run();
  }

  const { players } = await db.prepare('SELECT count(*) AS players FROM player_presence WHERE seen > ?').bind(cutoff).first();
  if (context?.waitUntil && now - lastPresenceSweep >= 60) {
    lastPresenceSweep = now;
    context.waitUntil(db.prepare(`DELETE FROM player_presence WHERE id IN (
      SELECT id FROM player_presence WHERE seen <= ? ORDER BY seen LIMIT 250
    )`).bind(cutoff).run().catch(() => { lastPresenceSweep = 0; }));
  }
  return json({ players });
}


export const FEEDBACK_TOPICS = {
  modes: 'Режимы игры', abilities: 'Способности и баланс', interface: 'Интерфейс и удобство', other: 'Другое',
};
export const FEEDBACK_MIN = 6;
export const FEEDBACK_MAX = 600;
const feedbackRequestId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const feedbackWindow = 10 * 60 * 1000;
const feedbackPageSize = 20;

const feedbackTopic = topic => typeof topic === 'string' && Object.hasOwn(FEEDBACK_TOPICS, topic);
const feedbackEncoder = new TextEncoder();
const feedbackHex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');

export async function feedbackOwnerError(request, env) {
  const owner = env.FEEDBACK_OWNER_EMAIL_SHA256;
  if (!/^[a-f0-9]{64}$/.test(owner ?? '')) return error('feedback_inbox_unavailable', 503);
  const id = request.headers.get('oai-authenticated-user-id');
  const email = request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
  if (!id || !email) return error('feedback_signin', 401);
  const digest = await crypto.subtle.digest('SHA-256', feedbackEncoder.encode(email));
  if (feedbackHex(digest) !== owner) return error('feedback_owner_only', 403);
}

async function creatorRewards(request, env) {
  const denied = await feedbackOwnerError(request, env);
  if (denied) return denied;
  if (!['GET', 'POST'].includes(request.method)) return error('method_not_allowed', 405);
  const id = await hash(uuidFrom(request));
  const db = env.DB;
  const player = id && await db.prepare('SELECT name FROM rating_players WHERE id = ?').bind(id).first();
  if (!player) return error('rating_profile_required', 400);
  if (request.method === 'POST') {
    if (!request.headers.get('content-type')?.startsWith('application/json')) return error('bad_request', 400);
    await db.prepare('INSERT OR IGNORE INTO creator_rewards (player) VALUES (?)').bind(id).run();
  }
  const hasRewards = !!await db.prepare('SELECT 1 FROM creator_rewards WHERE player = ?').bind(id).first();
  return json({ name: player.name, hasRewards });
}

async function feedbackRateTag(request, env) {
  const ip = request.headers.get('cf-connecting-ip');
  if (!ip || !env.FEEDBACK_RATE_SECRET) return null;
  const key = await crypto.subtle.importKey('raw', feedbackEncoder.encode(env.FEEDBACK_RATE_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return feedbackHex(await crypto.subtle.sign('HMAC', key, feedbackEncoder.encode(ip)));
}

async function saveFeedback(request, env, context) {
  const body = await payload(request, 4096);
  const { id, topic } = body ?? {};
  const message = typeof body?.message === 'string' ? body.message.replace(/\r\n?/g, '\n').trim() : '';
  if (typeof id !== 'string' || !feedbackRequestId.test(id) || !feedbackTopic(topic) ||
      message.length < FEEDBACK_MIN || message.length > FEEDBACK_MAX || !/[\p{L}\p{N}]/u.test(message) ||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)) return error('bad_feedback', 400);

  const db = env.DB;
  const now = Date.now();
  const cutoff = now - feedbackWindow;
  const rateTag = await feedbackRateTag(request, env);
  const inserted = await db.prepare(`INSERT INTO feedback_suggestions (request_id, topic, message, submitted_at, rate_tag)
    SELECT ?, ?, ?, ?, ?
    WHERE (SELECT COUNT(*) FROM feedback_suggestions WHERE submitted_at > ?) < 150
      AND (? IS NULL OR (SELECT COUNT(*) FROM feedback_suggestions WHERE rate_tag = ? AND submitted_at > ?) < 5)
    ON CONFLICT(request_id) DO NOTHING`).bind(id, topic, message, now, rateTag, cutoff, rateTag, rateTag, cutoff).run();
  if (inserted.meta.changes) {
    context?.waitUntil?.(db.prepare(`UPDATE feedback_suggestions SET rate_tag = NULL
      WHERE id IN (SELECT id FROM feedback_suggestions WHERE rate_tag IS NOT NULL AND submitted_at <= ? LIMIT 100)`)
      .bind(cutoff).run().catch(() => {}));
    return json({ accepted: true }, 201);
  }

  const existing = await db.prepare('SELECT topic, message FROM feedback_suggestions WHERE request_id = ?').bind(id).first();
  if (existing) return existing.topic === topic && existing.message === message ? json({ accepted: true }) : error('feedback_conflict', 409);
  return json({ error: 'rate_limited' }, 429, { 'retry-after': String(feedbackWindow / 1000) });
}

async function listFeedback(request, url, env) {
  const denied = await feedbackOwnerError(request, env);
  if (denied) return denied;
  const topic = url.searchParams.get('topic');
  const before = url.searchParams.get('before');
  if ((topic !== null && !feedbackTopic(topic)) ||
      (before !== null && (!/^[1-9]\d*$/.test(before) || !Number.isSafeInteger(Number(before))))) return error('bad_request', 400);
  const conditions = [], values = [];
  if (topic !== null) {
    conditions.push('topic = ?');
    values.push(topic);
  }
  if (before !== null) {
    conditions.push('id < ?');
    values.push(Number(before));
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { results } = await env.DB.prepare(`SELECT id, topic, message, submitted_at AS submittedAt
    FROM feedback_suggestions ${where} ORDER BY id DESC LIMIT ?`).bind(...values, feedbackPageSize + 1).all();
  const suggestions = results.slice(0, feedbackPageSize);
  return json({ suggestions, next: results.length > feedbackPageSize ? suggestions[suggestions.length - 1].id : null });
}

export async function feedbackApi(request, url, env, context) {
  if (!env.DB) return error('service_unavailable', 503);
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return error('bad_origin', 403);
  if (url.pathname === '/api/feedback') {
    return request.method === 'POST' ? saveFeedback(request, env, context) : error('method_not_allowed', 405);
  }
  if (url.pathname === '/api/feedback/inbox') {
    return request.method === 'GET' ? listFeedback(request, url, env) : error('method_not_allowed', 405);
  }
  if (url.pathname === '/api/feedback/creator-rewards') return creatorRewards(request, env);
  return error('not_found', 404);
}


const lifetime = 7 * 86400;
const queueLease = 25;
const time = () => Math.floor(Date.now() / 1000);
const inviteOnly = room => !room.rank_round && !room.host_profile && !room.guest_profile;
const initialSeries = () => ({ host: 0, guest: 0, rounds: 0 });

function seat(room, key, teams) {
  if (teams) return teamSeat(teams, key);
  if (key === room.host_key) return 'host';
  if (key === room.guest_key) return 'guest';
  return null;
}

function sideOf(room, role) {
  if (typeof role === 'object') return role.side;
  return role === 'host' ? room.host_side : room.host_side === 'w' ? 'b' : 'w';
}

const roomReady = (room, teams) => teams ? teamsReady(teams) : !!room.guest_key;

async function ensureRankProfile(db, key) {
  const id = await hash(key);
  if (!id) return null;
  await db.prepare('INSERT OR IGNORE INTO rating_players (id, name) VALUES (?, ?)')
    .bind(id, `Игрок ${id.slice(0, 8).toUpperCase()}`).run();
  return id;
}

async function teamMember(db, key, profileKey) {
  const profile = await hash(profileKey);
  const style = profile && await db.prepare('SELECT name, avatar FROM rating_players WHERE id = ?').bind(profile).first();
  return { ...style, key };
}

async function leaderboard(db, request) {
  const id = await hash(uuidFrom(request));
  const board = db.prepare('SELECT name, rating, games, wins, avatar FROM rating_players WHERE games >= 3 ORDER BY rating DESC, games DESC, name LIMIT 20').all();
  const profile = id ? db.prepare(`SELECT name, rating, games, wins, draws, avatar, effect, wardrobe,
    EXISTS (SELECT 1 FROM creator_rewards WHERE player = rating_players.id) AS creatorRewards
    FROM rating_players WHERE id = ?`).bind(id).first() : null;
  const [{ results: leaders }, player] = await Promise.all([board, profile]);
  if (player) {
    if (player.creatorRewards) player.creatorRewards = true;
    else delete player.creatorRewards;
  }
  return json({ leaders: leaders.map(entry => ({ ...entry, trophies: trophyCount(entry.wins) })),
    player: player && { ...player, wardrobe: readFameWardrobe(player.wardrobe, player.effect), trophies: trophyCount(player.wins) } });
}

async function saveFame(db, request) {
  const profile = normalizeFameProfile(await payload(request));
  if (!profile) return error('bad_profile', 400);
  const id = await ensureRankProfile(db, uuidFrom(request));
  if (!id) return error('rating_profile_required', 400);
  const player = await db.prepare(`SELECT wins, EXISTS (SELECT 1 FROM creator_rewards WHERE player = rating_players.id) AS creatorRewards
    FROM rating_players WHERE id = ?`).bind(id).first();
  const trophies = trophyCount(player.wins);
  const equipped = profile.wardrobe ? Object.values(profile.wardrobe) : [profile.effect];
  if (!player.creatorRewards && equipped.some(effect => !canEquipFame(effect, trophies))) return error('reward_locked', 409);
  const wardrobe = profile.wardrobe && JSON.stringify(profile.wardrobe);
  await db.prepare(`UPDATE rating_players SET name = ?, avatar = ?,
    wardrobe = CASE WHEN ? IS NOT NULL THEN ? WHEN effect = ? THEN wardrobe ELSE NULL END,
    effect = ? WHERE id = ?`)
    .bind(profile.name, profile.avatar, wardrobe ?? null, wardrobe ?? null, profile.effect, profile.effect, id).run();
  return json({ ...profile, trophies, ...(player.creatorRewards ? { creatorRewards: true } : {}) });
}

async function rankView(db, room, role, game) {
  const isHost = role === 'host';
  const self = isHost ? room.host_profile : room.guest_profile;
  const rival = isHost ? room.guest_profile : room.host_profile;
  const view = await db.prepare(`SELECT me.name, me.rating, me.wins, me.avatar, me.effect, me.wardrobe,
    p.name AS rival_name, p.rating AS rival_rating, p.avatar AS rival_avatar, p.effect AS rival_effect, p.wardrobe AS rival_wardrobe,
    result.host_delta, result.host_score,
    (SELECT finished FROM rating_results WHERE pair_first = min(me.id, p.id)
       AND pair_second = max(me.id, p.id) ORDER BY finished DESC LIMIT 1) AS previous
    FROM rating_players AS me LEFT JOIN rating_players AS p ON p.id = ?
    LEFT JOIN rating_results AS result ON result.game_id = ?
    WHERE me.id = ?`).bind(rival, room.rank_round, self).first();
  const nextAt = view.previous === null ? 0 : view.previous + 86400;
  return {
    name: view.name, points: view.rating, opponent: view.rival_name, opponentPoints: view.rival_rating,
    avatar: view.avatar, effect: view.effect, wardrobe: readFameWardrobe(view.wardrobe, view.effect),
    opponentAvatar: view.rival_avatar, opponentBadge: readFameWardrobe(view.rival_wardrobe, view.rival_effect).badge, trophies: trophyCount(view.wins),
    trophyGain: (isHost ? view.host_score === 1 : view.host_score === 0) ? TROPHIES_PER_WIN : 0,
    blockedUntil: !game.result && nextAt > time() ? nextAt : undefined,
    status: !game.result ? 'playing' : view.host_delta !== null ? 'scored' :
      game.result.reason === 'resign' && game.rev < 6 ? 'early_resign' : 'same_opponent',
    delta: view.host_delta === null ? undefined : isHost ? view.host_delta : -view.host_delta,
  };
}

const roomEngine = game => game.position.techniqueRules >= 2 ? engine42 : { play, snapshot };

async function display(db, room, role, game = JSON.parse(room.state)) {
  const teams = game.teams;
  const side = sideOf(room, role);
  const roomRole = side === room.host_side ? 'host' : 'guest';
  const rivalRole = roomRole === 'host' ? 'guest' : 'host';
  const rivalId = game.inviteProfiles?.[rivalRole] ?? room[`${rivalRole}_profile`];
  const rival = !teams && !room.rank_round && rivalId ? await db.prepare('SELECT name, avatar, effect, wardrobe FROM rating_players WHERE id = ?').bind(rivalId).first() : undefined;
  const badge = rival && readFameWardrobe(rival.wardrobe, rival.effect).badge;
  const now = Date.now();
  const clock = game.clock && {
    remaining: { ...game.clock.remaining, [game.position.turn]: clockRemaining(game.clock, game.position.turn, now) },
    running: game.clock.since === null ? null : game.position.turn,
  };
  const reactionView = reaction => reaction && { ...reaction, age: Math.max(0, now - reaction.at) };
  return json({
    ...roomEngine(game).snapshot(game, side, roomReady(room, teams), !teams || teams.next[side] === role.index),
    code: room.code,
    rev: room.revision,
    actionRev: game.actionRev ?? room.revision,
    isHost: roomRole === 'host' && (!teams || role.index === 0),
    rematchConfig: game.rematchConfig,
    rematchRequested: !!room[`${roomRole}_ready`],
    opponentRequestsRematch: !!room[`${rivalRole}_ready`],
    ranking: room.rank_round ? await rankView(db, room, role, game) : undefined,
    rival: rival && { name: rival.name, avatar: rival.avatar, ...(badge !== 'none' && { badge }) },
    matched: !!(room.host_profile && room.guest_profile),
    format: inviteOnly(room) ? game.format ?? normalizeRoomFormat() : undefined,
    clock,
    series: game.series,
    teams: teams && publicTeams(teams, role, room.host_side),
    reactions: !teams && inviteOnly(room) && room.guest_key ? {
      self: reactionView(game.reactions?.[roomRole]),
      opponent: reactionView(game.reactions?.[rivalRole]),
    } : undefined,
  });
}

const lookup = (db, code) => db.prepare('SELECT * FROM rooms WHERE code = ?').bind(code).first();
const byHost = (db, key) => db.prepare('SELECT * FROM rooms WHERE host_key = ?').bind(key).first();
const expired = room => !room || room.updated <= time() - lifetime;

function displayHost(db, room) {
  const game = JSON.parse(room.state);
  const role = game.teams ? { side: room.host_side, index: 0 } : 'host';
  return display(db, room, role, game);
}

async function queueMatch(db, player, key, timestamp, mode) {
  const active = timestamp - queueLease;
  const ranked = mode === 'ranked';
  const roll = Math.random();
  const config = ranked ? engine42.RANKED_CONFIG : roll < .25 ? ARENA_PRESETS.open.config :
    roll < .50 ? ARENA_PRESETS.draft.config : CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)].config;
  await db.prepare(`INSERT OR IGNORE INTO rooms (code, host_key, guest_key, host_side, state, updated, host_profile, guest_profile, rank_round)
    SELECT ?, other.seat_key, me.seat_key, ?, ?, ?, other.player, me.player, ?
    FROM rating_queue AS me JOIN rating_players AS self ON self.id = me.player
    JOIN rating_queue AS other ON other.player <> me.player
    JOIN rating_players AS rival ON rival.id = other.player
    WHERE me.player = ? AND me.seat_key = ? AND me.room_code IS NULL AND me.cancelled = 0 AND me.seen >= ?
        AND me.mode = ? AND other.mode = me.mode AND other.room_code IS NULL AND other.cancelled = 0 AND other.seen >= ?
        AND (me.mode = 'casual' OR (
            abs(self.rating - rival.rating) <= 150 + 30 * min(60, ? - min(me.joined, other.joined))
            AND NOT EXISTS (
            SELECT 1 FROM rating_results WHERE pair_first = min(me.player, other.player)
                AND pair_second = max(me.player, other.player) AND finished > ? - 86400
        )))
    ORDER BY CASE WHEN me.mode = 'ranked' THEN abs(self.rating - rival.rating) ELSE 0 END, other.joined, other.player LIMIT 1`)
    .bind(createCode(), Math.random() < 0.5 ? 'w' : 'b', JSON.stringify(engine42.newConfiguredMatch(config, {}, Math.random, 10)),
      timestamp, ranked ? crypto.randomUUID() : null, player, key, active, mode, active, timestamp, timestamp).run();
}

async function matchmaking(db, request, context, cancel) {
  const body = await payload(request);
  const mode = body?.mode ?? 'ranked';
  if (mode !== 'ranked' && mode !== 'casual') return error('bad_request', 400);
  const token = uuidFrom(request);
  const key = await hash(body?.key);
  if (!key) return error('bad_request', 400);
  const player = cancel || body?.start === true ? await ensureRankProfile(db, token) : await hash(token);
  if (!player) return error('bad_request', 400);
  const timestamp = time();
  const selection = db.prepare('SELECT seat_key, room_code, seen, cancelled, mode FROM rating_queue WHERE player = ?').bind(player);
  if (cancel) {
    await db.prepare(`INSERT INTO rating_queue (player, seat_key, joined, seen, cancelled, mode) VALUES (?, ?, ?, ?, 1, ?)
      ON CONFLICT(player) DO UPDATE SET cancelled = 1, seen = excluded.seen
      WHERE rating_queue.seat_key = excluded.seat_key AND rating_queue.mode = excluded.mode AND rating_queue.room_code IS NULL`)
      .bind(player, key, timestamp, timestamp, mode).run();
  } else {
    if (body.start === true) {
      await db.prepare(`INSERT INTO rating_queue (player, seat_key, joined, seen, mode) VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(player) DO UPDATE SET seat_key = excluded.seat_key, joined = excluded.joined,
          seen = excluded.seen, cancelled = 0, room_code = NULL, mode = excluded.mode
        WHERE rating_queue.seat_key <> excluded.seat_key
          AND (rating_queue.cancelled = 1 OR rating_queue.seen < excluded.seen - ? OR EXISTS (
              SELECT 1 FROM rooms WHERE code = rating_queue.room_code AND json_extract(state, '$.result.reason') IS NOT NULL
          ))`).bind(player, key, timestamp, timestamp, mode, queueLease).run();
      if (context?.waitUntil) {
        context.waitUntil(db.prepare('DELETE FROM rating_queue WHERE player IN (SELECT player FROM rating_queue WHERE seen < ? LIMIT 24)')
          .bind(timestamp - 600).run().catch(() => {}));
      }
    }
    await db.prepare('UPDATE rating_queue SET seen = ? WHERE player = ? AND seat_key = ? AND mode = ? AND room_code IS NULL AND cancelled = 0 AND (seen >= ? OR ?)')
      .bind(timestamp, player, key, mode, timestamp - queueLease, body.start === true ? 1 : 0).run();
    await queueMatch(db, player, key, timestamp, mode);
  }
  const ticket = await selection.first();
  if (ticket?.seat_key === key && ticket.mode === mode && ticket.room_code) {
    const room = await lookup(db, ticket.room_code);
    const role = room && seat(room, key);
    if (role && !expired(room)) return display(db, room, role);
  }
  if (cancel) return json({ queue: 'idle' });
  if (!ticket) return error('queue_expired', 409);
  if (ticket.seat_key !== key || ticket.mode !== mode) return error('queue_other_tab', 409);
  if (ticket.cancelled || ticket.room_code || ticket.seen < timestamp - queueLease) return error('queue_expired', 409);
  return json({ queue: 'waiting' });
}

async function create(db, request, context) {
  const body = await payload(request);
  const key = await hash(body?.key);
  const ranked = body?.ranked === true;
  const config = ranked ? engine42.RANKED_CONFIG : engine42.normalizeConfig(body?.config);
  const format = ranked ? undefined : normalizeRoomFormat(body?.format);
  const teamSetup = body?.team === undefined ? undefined : normalizeTeamSetup(body.team);
  if (!key || !config || format === null || teamSetup === null || (ranked && teamSetup) ||
      (config.rule === 'draft' && (teamSetup || format?.wins > 1))) return error('bad_request', 400);
  const existing = await byHost(db, key);
  if (existing) return expired(existing) ? error('room_expired', 410) : displayHost(db, existing);
  if (config.relic && !await ownsRelic(db, body.profileKey, config.relic)) return error('relic_locked', 403);
  const hostProfile = ranked ? await ensureRankProfile(db, body.profileKey) : null;
  if (ranked && !hostProfile) return error('rating_profile_required', 400);
  const rankRound = ranked ? crypto.randomUUID() : null;
  const teams = teamSetup && createTeams(teamSetup, await teamMember(db, key, body.profileKey));
  const inviteProfiles = !teams && !ranked && body.profileKey ? { host: await hash(body.profileKey) } : undefined;
  const state = JSON.stringify({ ...engine42.newConfiguredMatch(config, {}, Math.random, 10), teams, inviteProfiles, format, clock: format && roomClock(format),
    series: format?.wins > 1 ? initialSeries() : undefined });
  for (let attempt = 0; attempt < 4; attempt++) {
    const code = createCode();
    const created = await db.prepare('INSERT OR IGNORE INTO rooms (code, host_key, host_side, state, updated, host_profile, rank_round) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(code, key, teamSetup?.hostSide ?? 'w', state, time(), hostProfile, rankRound).run();
    if (created.meta.changes) {
      if (context?.waitUntil) {
        context.waitUntil(db.prepare('DELETE FROM rooms WHERE code IN (SELECT code FROM rooms WHERE updated < ? LIMIT 24)').bind(time() - lifetime).run().catch(() => {}));
      }
      return displayHost(db, await lookup(db, code));
    }
    const raced = await byHost(db, key);
    if (raced) return displayHost(db, raced);
  }
  return error('try_again', 503);
}

async function joinTeams(db, room, game, key, body) {
  const { side } = body;
  let member;
  for (let attempt = 0; attempt < 2 * MAX_TEAM_SIZE; attempt++) {
    const teams = game.teams;
    const seated = teamSeat(teams, key);
    if (seated) return display(db, room, seated, game);
    if (side === undefined) return json({ error: 'choose_team', teams: teamAvailability(teams) }, 409);
    if (!TEAM_SIDES.includes(side)) return error('bad_request', 400);
    const players = teams.players[side];
    const index = players.indexOf(null);
    if (index < 0) return json({ error: 'team_full', teams: teamAvailability(teams) }, 409);
    member ??= await teamMember(db, key, body.profileKey);
    players[index] = member;
    if (teamsReady(teams) && game.clock) game.clock.since = Date.now();
    game.actionRev = room.revision + 1;
    const updated = await writeGame(db, room, game);
    if (updated) return display(db, updated, { side, index }, game);
    room = await lookup(db, room.code);
    if (expired(room)) return error('room_expired', 404);
    game = JSON.parse(room.state);
  }
  return error('stale', 409);
}

async function join(db, room, request) {
  const body = await payload(request);
  const key = await hash(body?.key);
  if (!key) return error('bad_request', 400);
  const current = JSON.parse(room.state);
  if (current.teams) return joinTeams(db, room, current, key, body);
  const role = seat(room, key);
  if (role) return display(db, room, role);
  if (room.guest_key) return error('room_full', 409);
  if (room.rank_round && body.ranked !== true) return error('ranked_join', 409);
  const guestProfile = room.rank_round ? await ensureRankProfile(db, body.profileKey) : null;
  if (room.rank_round && !guestProfile) return error('rating_profile_required', 400);
  if (guestProfile && guestProfile === room.host_profile) return error('rating_same_player', 409);
  const guestIdentity = !room.rank_round && body.profileKey ? await hash(body.profileKey) : null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const game = JSON.parse(room.state);
    if (guestIdentity) game.inviteProfiles = { ...game.inviteProfiles, guest: guestIdentity };
    if (game.clock && !game.rule?.draft?.turn) game.clock.since = Date.now();
    game.actionRev = room.revision + 1;
    await db.prepare('UPDATE rooms SET guest_key = ?, guest_profile = ?, state = ?, revision = revision + 1, updated = ? WHERE code = ? AND guest_key IS NULL AND revision = ?')
      .bind(key, guestProfile, JSON.stringify(game), time(), room.code, room.revision).run();
    room = await lookup(db, room.code);
    if (expired(room)) return error('room_expired', 404);
    if (room.guest_key) return room.guest_key === key ? display(db, room, 'guest') : error('room_full', 409);
  }
  return error('stale', 409);
}

const validSquare = square => Number.isInteger(square) && square >= 0 && square < 64;

const writeGame = (db, room, game, waiting = false) => db.prepare(
  `UPDATE rooms SET state = ?, revision = revision + 1, updated = ? WHERE code = ? AND revision = ?${waiting ? ' AND guest_key IS NULL' : ''}
   RETURNING *`)
  .bind(JSON.stringify(game), time(), room.code, room.revision).first();

async function settleTimeout(db, room, now) {
  for (let attempt = 0; attempt < 4 && room; attempt++) {
    const game = JSON.parse(room.state);
    const side = game.position.turn;
    if (game.result || !game.clock || game.clock.since === null || clockRemaining(game.clock, side, now) > 0) break;
    game.result = { reason: 'timeout', winner: side === 'w' ? 'b' : 'w' };
    game.clock = { remaining: { ...game.clock.remaining, [side]: 0 }, since: null };
    game.actionRev = room.revision + 1;
    const updated = await writeGame(db, room, settleInviteRound(game, room.host_side));
    if (updated) return updated;
    room = await lookup(db, room.code);
  }
  return room;
}

async function applyRoomAction(db, room, role, body, method, attempt = 0) {
  const game = JSON.parse(room.state);
  const teams = game.teams;
  const ready = roomReady(room, teams);
  const side = sideOf(room, role);
  const hostSide = room.host_side;
  const isHostTeam = side === hostSide;
  const captain = !teams || role.index === 0;
  const actionRevision = game.actionRev ?? room.revision;
  const respond = async (updated, next) => {
    if (updated) return display(db, updated, role, next);
    if (attempt >= 3) return error('stale', 409);
    const latest = await lookup(db, room.code);
    if (!latest) return error('room_expired', 404);
    return applyRoomAction(db, latest, role, body, method, attempt + 1);
  };
  if (method === 'reaction') {
    if (teams || !inviteOnly(room)) return error('invite_only', 409);
    if (!room.guest_key) return error('waiting', 409);
    if (typeof body.reaction !== 'string' || !Object.prototype.hasOwnProperty.call(ROOM_REACTIONS, body.reaction)) return error('bad_request', 400);
    const now = Date.now();
    if (now - (game.reactions?.[role]?.at ?? -Infinity) < 2000) return error('reaction_cooldown', 409);
    game.reactions = { ...game.reactions, [role]: { key: body.reaction, at: now } };
    game.actionRev = actionRevision;
    return respond(await writeGame(db, room, game), game);
  }
  if (body.actionRev === undefined ? body.rev !== room.revision : body.actionRev !== actionRevision) return error('stale', 409);
  const nextRevision = room.revision + 1;
  if (method === 'settings') {
    if (room.rank_round) return error('ranked_settings', 409);
    if (!isHostTeam || !captain) return error('host_only', 403);
    if (ready) return error('active_game', 409);
    const config = engine42.normalizeConfig(body.config);
    const format = inviteOnly(room) ? normalizeRoomFormat(body.format === undefined ? game.format : body.format) : undefined;
    if (!config || format === null || (config.rule === 'draft' && (teams || format?.wins > 1))) return error('bad_request', 400);
    if (config.relic && config.relic !== game.config?.relic) return error('relic_locked', 403);
    const next = { ...engine42.newConfiguredMatch(config, game, Math.random, 10), teams, inviteProfiles: game.inviteProfiles, format, clock: format && roomClock(format), actionRev: nextRevision,
      series: format?.wins > 1 ? initialSeries() : undefined };
    const update = await writeGame(db, room, next, true);
    return update ? display(db, update, role, next) : error('stale', 409);
  }
  if (!ready) return error('waiting', 409);
  const now = Date.now();
  if (method === 'draft') {
    const next = !game.result && pickDraft(game, side, body.power);
    if (!next) return error('draft_choice', 409);
    next.actionRev = nextRevision;
    if (!next.rule.draft.turn && next.clock) next.clock = { ...next.clock, since: now };
    return respond(await writeGame(db, room, next), next);
  }
  if (!game.result && game.rule?.draft?.turn && method !== 'resign') return error('draft_pending', 409);
  if (!game.result && game.clock && game.clock.since !== null && !clockRemaining(game.clock, game.position.turn, now)) {
    const settled = await settleTimeout(db, room, now);
    return settled ? display(db, settled, role) : error('room_expired', 404);
  }
  if (method === 'move' || method === 'pass') {
    if (game.result || game.position.turn !== side || (teams && teams.next[side] !== role.index)) return error('wrong_turn', 409);
    if (method === 'pass') {
      if (!teams || teams.players[side].length < 2 || game.extra) return error('cannot_pass', 409);
      game.teams = rotateTeam(teams, side);
      game.actionRev = nextRevision;
      return respond(await writeGame(db, room, game), game);
    }
    const originValid = body.recruit === undefined ? validSquare(body.from) : RECRUIT_KINDS.includes(body.recruit);
    if (!originValid || !validSquare(body.to)) return error('bad_request', 400);
    const after = roomEngine(game).play(game, { from: body.from, to: body.to, activate: body.activate === true, promotion: body.promotion, recruit: body.recruit, intent: body.intent, taunt: body.taunt === true, diamondStone: body.diamondStone === true });
    if (!after) return error('illegal_move', 422);
    if (teams) {
      after.log[0].teamSeat = role.index;
      if (after.position.turn !== side) after.teams = rotateTeam(teams, side);
    }
    after.actionRev = nextRevision;
    const next = nextInviteRound(game, after, room.host_side, now);
    return respond(await writeGame(db, room, next), next);
  }
  if (!captain) return error('captain_only', 403);
  if (method === 'resign') {
    if (game.result) return display(db, room, role);
    game.result = { reason: 'resign', winner: side === 'w' ? 'b' : 'w' };
    game.actionRev = nextRevision;
    const next = nextInviteRound(game, game, room.host_side, now);
    return respond(await writeGame(db, room, next), next);
  }
  if (!game.result) return error('active_game', 409);
  if (room.rank_round && body.config !== undefined) return error('ranked_settings', 409);
  if (!isHostTeam && body.config !== undefined) return error('host_only', 403);
  if (game.series && body.config !== undefined) return error('series_settings', 409);
  const previous = engine42.normalizeConfig(game.rematchConfig ?? game.config) ?? DEFAULT_CONFIG;
  const proposed = body.config === undefined ? previous : engine42.normalizeConfig(body.config);
  if (!proposed || (proposed.rule === 'draft' && (teams || game.format?.wins > 1))) return error('bad_request', 400);
  if (proposed.relic && proposed.relic !== game.config?.relic) return error('relic_locked', 403);
  const changed = JSON.stringify(proposed) !== JSON.stringify(previous);
  const hostReady = isHostTeam || !!room.host_ready;
  const guestReady = !isHostTeam || (!!room.guest_ready && !changed);
  const restart = hostReady && guestReady;
  const nextHostSide = restart && !teams ? (hostSide === 'w' ? 'b' : 'w') : hostSide;
  const beforeRematch = room.rank_round ? game : { ...game, rematchConfig: proposed };
  const next = restart ? { ...engine42.newConfiguredMatch(room.rank_round ? engine42.RANKED_CONFIG : proposed, game, Math.random, 10), teams: teams && { ...teams, next: { w: 0, b: 0 } },
    inviteProfiles: game.inviteProfiles, format: game.format,
    clock: game.format && roomClock(game.format, proposed.rule === 'draft' ? null : now),
    series: game.series?.winner ? initialSeries() : game.series } : beforeRematch;
  next.actionRev = nextRevision;
  const rankRound = room.rank_round && restart ? crypto.randomUUID() : room.rank_round;
  const updated = await db.prepare(`UPDATE rooms SET state = ?, host_side = ?, host_ready = ?, guest_ready = ?, rank_round = ?,
    revision = revision + 1, updated = ? WHERE code = ? AND revision = ? RETURNING *`)
    .bind(JSON.stringify(next), nextHostSide, Number(hostReady && !restart), Number(guestReady && !restart), rankRound, time(), room.code, room.revision).first();
  return respond(updated, next);
}

export async function roomApi(request, url, env, context) {
  const db = env.DB;
  if (!db) return error('service_unavailable', 503);
  if (request.headers.has('origin') && request.headers.get('origin') !== url.origin) return error('bad_origin', 403);
  if (url.pathname === '/api/relics') return relicApi(db, request);
  if (request.method === 'GET' && url.pathname === '/api/rating') return leaderboard(db, request);
  if (request.method === 'POST' && url.pathname === '/api/profile') return saveFame(db, request);
  if (request.method === 'POST' && url.pathname === '/api/matchmaking') return matchmaking(db, request, context, false);
  if (request.method === 'POST' && url.pathname === '/api/matchmaking/cancel') return matchmaking(db, request, context, true);
  const segments = url.pathname.split('/');
  if (request.method === 'POST' && url.pathname === '/api/rooms') return create(db, request, context);
  const [, , section, code, method] = segments;
  if (section !== 'rooms' || !codePattern.test(code ?? '') || segments.length > 5) return error('not_found', 404);
  let room = await lookup(db, code);
  if (expired(room)) return error('room_expired', room ? 410 : 404);
  if (request.method === 'POST' && method === 'join') return join(db, room, request);
  const key = await hash(uuidFrom(request));
  const game = JSON.parse(room.state);
  const role = key && seat(room, key, game.teams);
  if (!role) return error('invalid_seat', 403);
  const now = Date.now();
  const before = room;
  if (!game.result && game.clock?.since != null && !clockRemaining(game.clock, game.position.turn, now)) {
    room = await settleTimeout(db, room, now);
  }
  if (!room) return error('room_expired', 404);
  if (request.method === 'GET' && !method) {
    if (url.searchParams.get('after') === String(room.revision)) return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
    return display(db, room, role, room === before ? game : undefined);
  }
  if (request.method === 'POST' && ['move', 'pass', 'rematch', 'resign', 'settings', 'reaction', 'draft'].includes(method)) {
    const body = await payload(request);
    return body ? applyRoomAction(db, room, role, body, method) : error('bad_request', 400);
  }
  return error('not_found', 404);
}


const noAwakening = () => 1;
const timelinePieceValue = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
const sameTimelineMove = (a, b) => a.from === b.from && a.to === b.to && a.promotion === b.promotion;
export const present = game => game.history[game.history.length - 1];

export const TIMELINE_VARIANTS = {
  duel: { name: 'Дуэль веток', detail: 'По одному прыжку на сторону. Сразу после прыжка можно потратить свой заряд и переписать ответ в прежней ветке.', distances: [2, 4], charge: 1 },
  classic: { name: 'Разлом', detail: 'По одному прыжку на сторону. Можно вернуться на один или два полных хода.', distances: [2, 4], charge: true },
  cascade: { name: 'Каскад', detail: 'По два прыжка. Можно вернуться на один, два или три полных хода и переписать партию снова.', distances: [2, 4, 6], charge: 2 },
  echo: { name: 'Эхо', detail: 'По одному прыжку. Клетка отменённого хода закрывается на ответ соперника. Он может обойти её прыжком или встать на неё, если других ходов нет.', distances: [2, 4], charge: true },
  paradox: { name: 'Парадокс', detail: 'По два прыжка. Вернись в своё прошлое или оживи одну из последних позиций архива, где ход был за тобой.', distances: [2, 4], charge: 2 },
};

export function newTimeline(variant = 'classic') {
  const { charge } = TIMELINE_VARIANTS[variant];
  return { variant, id: 1, history: [newMatch()], archives: [], charges: { w: charge, b: charge }, echo: null };
}

export function timelineJumpPoints(game) {
  const { position: { turn }, result } = present(game);
  if (result || !game.charges[turn]) return [];
  return TIMELINE_VARIANTS[game.variant].distances.map(distance => game.history.length - 1 - distance).filter(index => index >= 0);
}

export function archiveJumpPoints(game) {
  const { position: { turn }, result } = present(game);
  if (result || !game.charges[turn]) return new Map();
  if (game.variant === 'duel') {
    const reply = game.counterJump;
    return reply?.side === turn ? new Map([[reply.branch, [reply.index]]]) : new Map();
  }
  if (game.variant !== 'paradox') return new Map();
  return new Map(game.archives.map(({ id, history, fork }) => {
    const points = [];
    for (let index = history.length - 1; index > fork && points.length < 2; index--) {
      const match = history[index];
      if (match.position.turn === turn && !match.result && !game.history.includes(match)) points.push(index);
    }
    return [id, points];
  }));
}

export function timelineChoices(game, jump = null, branch = null) {
  if (jump === null) {
    const normal = choices(present(game)).normal;
    if (game.echo === null) return normal;
    const unblocked = normal.filter(move => move.to !== game.echo);
    return unblocked.length ? unblocked : normal;
  }
  const past = branch === null
    ? (timelineJumpPoints(game).includes(jump) ? game.history : null)
    : (archiveJumpPoints(game).get(branch)?.includes(jump) ? game.archives.find(archive => archive.id === branch).history : null);
  if (!past) return [];
  const pastMove = past[jump + 1]?.log[0];
  return choices(past[jump]).normal.filter(move => !pastMove || !sameTimelineMove(move, pastMove));
}

export function playTimeline(game, action, jump = null, branch = null) {
  const move = timelineChoices(game, jump, branch).find(move => sameTimelineMove(move, action));
  if (!move) return null;
  if (jump === null) {
    const next = play(present(game), move, noAwakening);
    return { ...game, history: [...game.history, next], echo: null, counterJump: null };
  }
  const source = branch === null ? game.history : game.archives.find(archive => archive.id === branch).history;
  const past = source[jump];
  const next = play(past, move, noAwakening);
  const side = past.position.turn;
  let fork = Math.min(jump, game.history.length - 1);
  while (game.history[fork] !== source[fork]) fork--;
  const nextTurn = next.position.turn;
  const replyIndex = jump + 1;
  const canCounter = game.variant === 'duel' && branch === null && game.charges[nextTurn] && !next.result &&
    choices(game.history[replyIndex]).normal.some(reply => !sameTimelineMove(reply, game.history[replyIndex + 1]?.log[0] ?? {}));
  return {
    ...game,
    id: game.id + 1,
    history: [...source.slice(0, jump + 1), next],
    archives: [...game.archives, { id: game.id, match: present(game), history: game.history, fork }],
    charges: { ...game.charges, [side]: Number(game.charges[side]) - 1 || false },
    echo: game.variant === 'echo' && !next.result ? game.history[jump + 1].log[0].to : null,
    counterJump: canCounter ? { side: nextTurn, branch: game.id, index: replyIndex } : null,
    lastFork: { from: branch ?? game.id, archived: game.id, to: game.id + 1, index: jump, fork },
  };
}

export function previewTimelineJump(game, action, jump, branch = null) {
  if (!Number.isInteger(jump)) return null;
  const next = playTimeline(game, action, jump, branch);
  return next ? { match: present(next), charges: next.charges, route: next.lastFork, counter: next.counterJump } : null;
}

export function replayTimeline(variant, moves) {
  let game = newTimeline(variant);
  for (const move of moves) {
    if (!move || typeof move !== 'object') return null;
    if (move.branch != null && (!Number.isInteger(move.jump) || !Number.isInteger(move.branch))) return null;
    game = playTimeline(game, move, move.jump, move.branch);
    if (!game) return null;
  }
  return game;
}

function timelineBalance(match, side) {
  if (match.result) return match.result.winner ? (match.result.winner === side ? 100 : -100) : 0;
  return match.position.board.reduce((sum, piece) => piece ? sum + (piece.side === side ? 1 : -1) * timelinePieceValue[piece.kind] : sum, 0);
}

export function timelineBot(game, random = Math.random) {
  const current = present(game);
  const action = botMove(current, random, 'normal', 'balanced', move => game.echo === null || move.to !== game.echo)
    ?? botMove(current, random);
  if (!action) return null;
  const side = current.position.turn;
  let best = { action, jump: null };
  let score = timelineBalance(play(current, action, noAwakening), side) + 3;
  const candidates = timelineJumpPoints(game).map(jump => ({ jump, branch: null, source: game.history }));
  const archivePoints = archiveJumpPoints(game);
  for (const { id, history } of game.archives) {
    for (const jump of archivePoints.get(id) ?? []) candidates.push({ jump, branch: id, source: history });
  }
  for (const { jump, branch, source } of candidates) {
    const past = source[jump];
    const cancelled = source[jump + 1]?.log[0];
    const alternative = botMove(past, random, 'normal', 'balanced', move => !cancelled || !sameTimelineMove(move, cancelled));
    if (!alternative) continue;
    const gain = timelineBalance(play(past, alternative, noAwakening), side);
    if (gain <= score) continue;
    best = { action: alternative, jump, branch };
    score = gain;
  }
  return best;
}


const riftLifetime = 7 * 86400;
const riftMoveLimit = 300;
const riftTime = () => Math.floor(Date.now() / 1000);
const otherRiftSide = side => side === 'w' ? 'b' : 'w';
const riftExpired = room => room.updated <= riftTime() - riftLifetime;
const getRift = (db, code) => db.prepare('SELECT * FROM rift_rooms WHERE code = ?').bind(code).first();
const riftCache = new Map();
const riftVariant = room => room.variant_override ?? room.variant;

function cacheRift(room, game) {
  riftCache.delete(room.code);
  if (riftCache.size >= 8) riftCache.delete(riftCache.keys().next().value);
  riftCache.set(room.code, { round: room.round, moves: room.moves, game });
}

function riftView(room, side) {
  return json({
    code: room.code, side, variant: riftVariant(room), ready: Boolean(room.guest_key),
    revision: room.revision, round: room.round, moves: JSON.parse(room.moves),
    result: room.result && JSON.parse(room.result), rematch: room.rematch_side,
  });
}

async function createRift(db, key, body, context) {
  if (typeof body.variant !== 'string' || !Object.prototype.hasOwnProperty.call(TIMELINE_VARIANTS, body.variant)) {
    return error('bad_request', 400);
  }
  const now = riftTime();
  const override = body.variant === 'duel' ? body.variant : null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const created = await db.prepare(`INSERT OR IGNORE INTO rift_rooms (code, host_key, variant, variant_override, updated)
      VALUES (?, ?, ?, ?, ?) RETURNING *`).bind(createCode(), key, override ? 'classic' : body.variant, override, now).first();
    if (created) {
      if (context?.waitUntil) {
        context.waitUntil(db.prepare(`DELETE FROM rift_rooms WHERE code IN
          (SELECT code FROM rift_rooms WHERE updated <= ? LIMIT 48)`).bind(now - riftLifetime).run());
      }
      return riftView(created, 'w');
    }
    const existing = await db.prepare('SELECT * FROM rift_rooms WHERE host_key = ?').bind(key).first();
    if (existing) return riftExpired(existing) ? error('room_expired', 410) : riftView(existing, existing.host_side);
  }
  return error('service_unavailable', 503);
}

async function joinRift(db, room, key) {
  if (room.host_key === key) return riftView(room, room.host_side);
  if (room.guest_key === key) return riftView(room, otherRiftSide(room.host_side));
  const joined = await db.prepare(`UPDATE rift_rooms SET guest_key = ?, revision = revision + 1, updated = ?
    WHERE code = ? AND guest_key IS NULL RETURNING *`).bind(key, riftTime(), room.code).first();
  if (joined) return riftView(joined, otherRiftSide(joined.host_side));
  const latest = await getRift(db, room.code);
  return latest?.guest_key === key ? riftView(latest, otherRiftSide(latest.host_side)) : error('room_full', 409);
}

async function updateRift(db, room, side, body, method) {
  if (body.revision !== room.revision) return error('stale', 409);
  if (!room.guest_key) return error('waiting', 409);
  const now = riftTime();
  let updated, next;
  if (method === 'rematch') {
    if (!room.result) return error('unfinished', 409);
    if (room.rematch_side === side) return riftView(room, side);
    if (!room.rematch_side) {
      updated = await db.prepare(`UPDATE rift_rooms SET rematch_side = ?, revision = revision + 1, updated = ?
        WHERE code = ? AND revision = ? RETURNING *`).bind(side, now, room.code, room.revision).first();
    } else {
      updated = await db.prepare(`UPDATE rift_rooms SET rematch_side = NULL, revision = revision + 1, updated = ?,
        round = round + 1, host_side = ?, turn = 'w', moves = '[]', result = NULL
        WHERE code = ? AND revision = ? RETURNING *`).bind(now, otherRiftSide(room.host_side), room.code, room.revision).first();
      side = otherRiftSide(side);
    }
  } else {
    if (room.result) return error('finished', 409);
    let result, moves = JSON.parse(room.moves), turn = room.turn;
    if (method === 'resign') {
      result = { reason: 'resign', winner: otherRiftSide(side) };
    } else {
      if (room.turn !== side) return error('wrong_turn', 409);
      const { from, to, promotion, jump = null, branch = null } = body;
      if (![from, to].every(square => Number.isInteger(square) && square >= 0 && square < 64) ||
          (promotion !== undefined && !['Q', 'R', 'B', 'N'].includes(promotion)) ||
          (jump !== null && (!Number.isInteger(jump) || jump < 0)) ||
          (branch !== null && (jump === null || !Number.isInteger(branch) || branch < 1))) return error('illegal_move', 422);
      const action = { from, to, promotion, jump, ...(branch === null ? {} : { branch }) };
      const cached = riftCache.get(room.code);
      const variant = riftVariant(room);
      const game = cached?.round === room.round && cached.moves === room.moves && cached.game.variant === variant
        ? cached.game : replayTimeline(variant, moves);
      next = playTimeline(game, action, jump, branch);
      if (!next) return error('illegal_move', 422);
      moves.push(action);
      ({ result, position: { turn } } = present(next));
      if (!result && moves.length >= riftMoveLimit) result = { reason: 'limit', winner: null };
    }
    updated = await db.prepare(`UPDATE rift_rooms SET moves = ?, turn = ?, result = ?, revision = revision + 1, updated = ?
      WHERE code = ? AND revision = ? RETURNING *`).bind(JSON.stringify(moves), turn, result ? JSON.stringify(result) : null,
      now, room.code, room.revision).first();
  }
  if (updated && next) cacheRift(updated, next);
  return updated ? riftView(updated, side) : error('stale', 409);
}

export async function riftApi(request, url, env, context) {
  const db = env.DB;
  if (!db) return error('service_unavailable', 503);
  if (request.headers.has('origin') && request.headers.get('origin') !== url.origin) return error('bad_origin', 403);
  const path = url.pathname.match(/^\/api\/rift(?:\/([23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8})(?:\/(join|move|resign|rematch))?)?$/);
  if (!path) return error('not_found', 404);
  const [, code, method] = path;
  const post = request.method === 'POST';
  if (!(post ? (!code || method) : request.method === 'GET' && code && !method)) return error('not_found', 404);
  const key = await hash(uuidFrom(request));
  if (!key) return error('invalid_seat', 403);
  if (!code) {
    const body = await payload(request);
    return body ? createRift(db, key, body, context) : error('bad_request', 400);
  }
  const room = await getRift(db, code);
  if (!room) return error('not_found', 404);
  if (riftExpired(room)) return error('room_expired', 410);
  if (method === 'join') return joinRift(db, room, key);
  const side = room.host_key === key ? room.host_side : room.guest_key === key ? otherRiftSide(room.host_side) : null;
  if (!side) return error('invalid_seat', 403);
  if (!post) {
    if (url.searchParams.get('after') === String(room.revision)) return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
    return riftView(room, side);
  }
  const body = await payload(request);
  return body ? updateRift(db, room, side, body, method) : error('bad_request', 400);
}


import assets from "./worker-assets.json" with { type: "json" };
const buildId = "d680e9ebc7f5";
const security = {
  'x-content-type-options': 'nosniff',
  'x-chrono-build': buildId,
  'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'self'; frame-ancestors 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; worker-src 'self'; child-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
};

const leagueStages = new Set(['visit','lesson','move','finish','again','invite','ranked','casual','lost','restored','share','open','try']);
async function leagueMetrics(request, url, env) {
  if (request.method === 'POST' && url.pathname === '/api/league/event') {
    if (request.headers.get('origin') && request.headers.get('origin') !== url.origin) return error('bad_origin',403);
    const value = await payload(request,512);
    const player = await hash(value?.key);
    if (!player || !leagueStages.has(value.event) || !['browser','android','windows'].includes(value.platform)) return error('bad_request',400);
    const linked = ['share','open','try'].includes(value.event);
    if (linked && !/^[a-f0-9-]{36}$/.test(value.link)) return error('bad_request',400);
    const ms = ['ranked','casual'].includes(value.event) && Number.isFinite(value.ms) ? Math.min(3600000,Math.max(0,Math.round(value.ms))) : 0;
    await env.DB.prepare(`INSERT INTO league_events(day,player,platform,event,link,total_ms) VALUES(date('now'),?,?,?,?,?)
      ON CONFLICT(day,player,platform,event,link) DO UPDATE SET count=count+1,total_ms=total_ms+excluded.total_ms`)
      .bind(player,value.platform,value.event,linked ? value.link : '',ms).run();
    return json({ok:true});
  }
  if (request.method !== 'GET' || url.pathname !== '/api/league/summary') return error('not_found',404);
  const scope = "day >= date('now','-29 days')";
  const rows = await env.DB.prepare(`SELECT platform,event,count(distinct player) players,sum(count) events,
    round(sum(total_ms)*1.0/sum(count)) mean_ms FROM league_events WHERE ${scope} GROUP BY platform,event`).all();
  const completion = await env.DB.prepare(`WITH starts AS (
    SELECT player,platform,min(day) first FROM league_events WHERE event='visit' GROUP BY player,platform)
    SELECT platform,count(*) entrants,sum(EXISTS(SELECT 1 FROM league_events f WHERE f.player=s.player
    AND f.platform=s.platform AND f.event='finish' AND f.day>=s.first)) finished FROM starts s
    WHERE first>=date('now','-29 days') GROUP BY platform`).all();
  const retention = await env.DB.prepare(`WITH starts AS (SELECT player,min(day) first FROM league_events WHERE event='visit' GROUP BY player),
    offsets AS (SELECT 1 n UNION ALL SELECT 7) SELECT n,count(s.player) eligible,count(v.player) returned FROM offsets
    LEFT JOIN starts s ON s.first BETWEEN date('now','-29 days') AND date('now','-'||n||' days')
    LEFT JOIN (SELECT DISTINCT day,player FROM league_events WHERE event='visit') v ON v.player=s.player AND v.day=date(s.first,'+'||n||' days') GROUP BY n`).all();
  const shares = await env.DB.prepare(`SELECT count(distinct s.link) sent,
    count(distinct CASE WHEN o.event='open' THEN s.link END) opened,count(distinct CASE WHEN o.event='try' THEN s.link END) tried
    FROM league_events s LEFT JOIN league_events o ON o.link=s.link AND o.player<>s.player AND o.day>=s.day WHERE s.event='share' AND s.${scope}`).first();
  return json({source:'События клиентов Лиги времени', ending:new Date().toISOString().slice(0,10),days:30,completion:completion.results,rows:rows.results,retention:retention.results,shares});
}

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (url.pathname === '/api/client-version' && request.method === 'GET') {
      return Response.json({ build: buildId }, { headers: { 'cache-control': 'no-store' } });
    }
    if (url.pathname.startsWith('/api/')) {
      try {
        const api = url.pathname.startsWith('/api/league/') ? leagueMetrics : ['/api/presence', '/api/presence/online'].includes(url.pathname) ? presenceApi :
          /^\/api\/rift(?:\/|$)/.test(url.pathname) ? riftApi :
          /^\/api\/feedback(?:\/|$)/.test(url.pathname) ? feedbackApi : roomApi;
        return await api(request, url, env, context);
      } catch (error) {
        console.error('Room API failure', String(error));
        return Response.json({ error: 'service_unavailable' }, { status: 503, headers: { 'cache-control': 'no-store' } });
      }
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    let path = url.pathname;
    if (path === '/') path = url.searchParams.has('room') ? '/index.html' : '/modes.html';
    else if (path === '/play') path = '/index.html';
    else if (path === '/join') path = '/index.html';
    else if (path === '/timeline') path = '/timeline.html';
    else if (path === '/download') path = '/download.html';
    else if (path === '/feedback') path = '/feedback.html';
    else if (path === '/feedback/inbox') path = '/feedback-inbox.html';
    if (!Object.hasOwn(assets, path)) return new Response('Страница не найдена', { status: 404, headers: security });
    const asset = assets[path];
    let body = request.method === 'HEAD' ? null : asset.body;
    if (asset.binary && body !== null) {
      const decoded = atob(body);
      body = new Uint8Array(decoded.length);
      for (let index = 0; index < decoded.length; index++) body[index] = decoded.charCodeAt(index);
    }
    if (path.startsWith('/downloads/')) {
      return new Response(body, {
        headers: { ...security, 'content-type': asset.type, 'cache-control': 'no-cache', 'content-length': String(asset.size),
          'content-disposition': `attachment; filename="${path.split('/').pop()}"` },
      });
    }
    return new Response(body, {
      headers: { ...security, 'content-type': asset.type, 'cache-control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : path.endsWith('.png') ? 'public, max-age=86400' : 'no-store' },
    });
  },
};
