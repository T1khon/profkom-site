/* =========================================================
   ДАННЫЕ САЙТА — редактируйте только этот файл,
   чтобы поменять контакты или добавить новость.
   ========================================================= */

window.SITE = {
  name: "Объединённая первичная профсоюзная организация Московского политехнического университета",
  shortName: "Профком Политеха",
  address: "ул. Большая Семёновская, д. 38",
  room: "Аудитории В-202 и В-203",
  hours: { days: "ПН–ПТ", time: "10:30–17:30" },
  phone: "+7 (495) 223-05-31",
  phone2: "+7 (495) 223-05-23 доб. 1396",
  vk: "https://vk.ru/profkommospolytech",
  tg: "https://t.me/profkommospolytech",
  tgStaff: "https://t.me/profkommospoly",        // Telegram-канал для работников
  maxStaff: "https://max.ru/join/YBoqL7xT1CBZCRp0JW3fLyBwgJ-lISiz4jVVv1XsB5M", // канал для работников в MAX
  joinStaff: "https://lk.eseur.ru/signup",      // онлайн-вступление для работников
  bot: "https://t.me/profcommospolytech_bot",   // чат-бот «Твой проф»: вступление, номер профбилета, калькулятор выплат
  email: "profkom@mospolytech.ru",
  lk: "https://e.mospolytech.ru/",              // личный кабинет студента
  join: "https://www.eseur.ru/",                // сайт Общероссийского Профсоюза образования (онлайн-вступление)
  mapQuery: "Москва, ул. Большая Семёновская, 38"
};

/* Ссылки на документы (используются через data-doc="ключ") */
window.DOCS = {
  matpomPolicy: "https://mospolytech.ru/upload/medialibrary/929/polozhenie-o-poryadke-okazaniya-materialnoj-podderzhki-nuzhdayushchimsya-obuchayushchimsya-22062023.pdf",
  matpomList: "https://disk.yandex.ru/i/TQfjH9T1ufhwaQ",
  dotationList: "https://disk.yandex.ru/i/UqcnobixO2z2wg",
  payGuide: "https://vk.ru/@profkommospolytech-putevoditel-po-vyplatam",
  joinGuide: "https://vk.ru/wall-5563729_33710"
};

/*
  Новости. Новые — добавляйте В НАЧАЛО списка.
  category: "Новости" | "Мероприятия" | "Выплаты" | "Льготы" | "Работникам"
  cover.style: "light" | "dark" | "blue"   (или cover.image: "img/news/файл.jpg")
  cover.title: текст на обложке, <span class="accent">…</span> — выделение цветом
  cover.mascot: "wave" | "wow" | "ok" | "" (персонаж на обложке)
*/
window.NEWS = [
  {
    date: "2026-11-29",
    category: "Новости",
    title: "«Лекториум»: наши активисты на форуме СКС Профсоюза",
    text: "С 27 по 29 ноября в Смоленске проходит ежегодный Всероссийский молодёжный форум СКС Профсоюза «Лекториум»: пять направлений и три дня работы.",
    cover: { style: "blue", title: 'Форум<br><span class="accent">«Лекториум»</span>', mascot: "wow" },
    link: "https://vk.ru/wall-5563729_36259"
  },
  {
    date: "2026-11-28",
    category: "Мероприятия",
    title: "«Ты — лидер»: битва профбюро",
    text: "Наши профбюро стали Великими домами Вестероса: семь королевств и один Железный трон. Судьбу королевств решит не меч, а сплочённость команды.",
    cover: { style: "dark", title: 'Битва<br><span class="accent">профбюро</span>', mascot: "wow" },
    link: "https://t.me/profkommospolytech/3634"
  },
  {
    date: "2026-11-26",
    category: "Новости",
    title: "Почётная грамота Московской федерации профсоюзов",
    text: "Профорганизация работников и обучающихся Московского Политеха награждена Почётной грамотой МФП за работу в интересах членов Профсоюза и развитие социального партнёрства.",
    cover: { style: "blue", title: 'Почётная<br><span class="accent">грамота МФП</span>', mascot: "ok" },
    link: "https://t.me/profkommospoly/2362"
  },
  {
    date: "2026-11-26",
    category: "Работникам",
    title: "Вебинары Профсоюзного онлайн-университета",
    text: "Стартует серия вебинаров «Саморегуляция для достижения поставленных целей». Первая тема — «Сила мысли и возможности саморегуляции».",
    cover: { style: "light", title: 'Онлайн-<br><span class="accent">университет</span>', mascot: "wave" },
    link: "https://t.me/profkommospoly/2363"
  },
  {
    date: "2026-11-26",
    category: "Работникам",
    title: "Куда поедем: итоги голосования",
    text: "В Telegram победила Тула, в MAX — Ижевск. Начинаем планировать организованный выезд и скоро расскажем о программе и датах.",
    cover: { style: "dark", title: 'Тула<br><span class="accent">и Ижевск</span>', mascot: "wow" },
    link: "https://t.me/profkommospoly/2361"
  },
  {
    date: "2026-11-24",
    category: "Новости",
    title: "Шорт-лист премии «Достояние»",
    text: "Юлия Федотова — номинант «Активист года», Диана Полюха — «Наставник года», а Школа «Стремление к совершенству» — финалист в номинации «Студенческое общественное мероприятие года».",
    cover: { style: "light", title: 'Премия<br><span class="accent">«Достояние»</span>', mascot: "wow" },
    link: "https://t.me/profkommospolytech/3631"
  },
  {
    date: "2026-11-23",
    category: "Выплаты",
    title: "Начинается выплата дотации за 4 квартал",
    text: "Дотация уже поступает на карты. С 25 ноября в В-202 — выдача для тех, кто выбрал наличный способ получения. При себе нужен паспорт.",
    cover: { style: "blue", title: 'Выплата<br><span class="accent">дотации</span>', mascot: "ok" },
    link: "https://t.me/profkommospolytech/3629"
  },
  {
    date: "2026-11-23",
    category: "Новости",
    title: "Победа на Премии СКС Профсоюза",
    text: "Профорганизация — победитель в номинации «Лучшая практика работы в общежитиях», Мария Нечаева и Иван Казаков — лауреаты. А ещё мы второе место в рейтинге ПРОЛидер 3.0.",
    cover: { style: "dark", title: 'Премия<br><span class="accent">СКС Профсоюза</span>', mascot: "ok" },
    link: "https://t.me/profkommospolytech/3630"
  },
  {
    date: "2026-11-23",
    category: "Работникам",
    title: "Скидка 30% на санатории «Профкурорта»",
    text: "Для членов Профсоюза до 15 марта 2027 года действует скидка на путёвки в здравницы Кавказских Минеральных Вод: Ессентуки, Кисловодск, Пятигорск, Железноводск.",
    cover: { style: "blue", title: 'Санатории<br><span class="accent">со скидкой</span>', mascot: "ok" },
    link: "https://t.me/profkommospoly/2355"
  },
  {
    date: "2026-11-22",
    category: "Работникам",
    title: "Конкурс «Созвездие талантов»",
    text: "Поэзия, проза, живопись, цифровой арт, фотография и декоративно-прикладное искусство. Работы принимаются до 1 декабря.",
    cover: { style: "light", title: 'Созвездие<br><span class="accent">талантов</span>', mascot: "wave" },
    link: "https://t.me/profkommospoly/2353"
  },
  {
    date: "2026-11-22",
    category: "Работникам",
    title: "МХАТ им. Горького: «Старший сын»",
    text: "Спектакль для работников со скидкой. Добрая и трогательная история о том, что настоящая семья рождается не по крови.",
    cover: { style: "dark", title: 'В театр<br>с Профсоюзом', mascot: "wave" },
    link: "https://t.me/profkommospoly/2352"
  },
  {
    date: "2026-11-21",
    category: "Работникам",
    title: "«Университет Магии и Волшебства» для детей",
    text: "Зимняя сессия для детей 7–15 лет с 4 по 8 января: 3D-печать, химия, роботы и нейросети. Бесплатный пробный день — 5 декабря.",
    cover: { style: "blue", title: 'Зимние<br><span class="accent">каникулы</span>', mascot: "wow" },
    link: "https://t.me/profkommospoly/2351"
  },
  {
    date: "2026-11-20",
    category: "Мероприятия",
    title: "Мастер-класс «Искусство расслабления»",
    text: "Профбюро ФИТ, УиГХ и Служба психологической помощи приглашают 28 ноября в «Доброцентр» порисовать и отдохнуть. Уметь рисовать не обязательно.",
    cover: { style: "light", title: 'Творчество<br><span class="accent">без правил</span>', mascot: "wave" },
    link: "https://t.me/profkommospolytech/3628"
  },
  {
    date: "2026-11-18",
    category: "Работникам",
    title: "Итоги чемпионата «Человек идущий»",
    text: "Поздравляем победителей Чемпионата России по фоновой ходьбе: Виктора Тимофеева, Александра Тенищева и Екатерину Хохлогорскую!",
    cover: { style: "dark", title: 'Человек<br><span class="accent">идущий</span>', mascot: "ok" },
    link: "https://t.me/profkommospoly/2347"
  },
  {
    date: "2026-11-17",
    category: "Мероприятия",
    title: "Помогаем приюту «Некрасовка»",
    text: "22 ноября вместе с профбюро ВШПиМ, ХТиБ и УиГХ едем выгуливать собак. Помочь можно и заочно — принеси корм или вещи в В-202.",
    cover: { style: "blue", title: 'Помогаем<br><span class="accent">приюту</span>', mascot: "wave" },
    link: "https://t.me/profkommospolytech/3622"
  },
  {
    date: "2026-11-11",
    category: "Льготы",
    title: "Скидки партнёров в «ПрофПлюс»",
    text: "В день больших скидок напоминаем: по номеру профбилета доступны скидки партнёров федеральной программы «ПрофПлюс».",
    cover: { style: "light", title: 'Скидки<br><span class="accent">«ПрофПлюс»</span>', mascot: "ok" },
    link: "https://t.me/profkommospolytech/3620"
  },
  {
    date: "2026-11-06",
    category: "Выплаты",
    title: "Итоги конкурса на ПГАС",
    text: "Повышенную государственную академическую стипендию будут получать более 200 студентов. Результаты конкурса на стипендию Московского Политеха для платников — позже.",
    cover: { style: "dark", title: 'Итоги<br><span class="accent">конкурса ПГАС</span>', mascot: "wow" },
    link: "https://t.me/profkommospolytech/3615"
  },
  {
    date: "2026-11-05",
    category: "Мероприятия",
    title: "Детский фестиваль «Умка — 2026»",
    text: "4 декабря — фестиваль творчества и спорта для детей и внуков работников и студентов от 3 до 14 лет. Тема года — «Прощай, осень».",
    cover: { style: "blue", title: 'Фестиваль<br><span class="accent">«Умка»</span>', mascot: "wave" },
    link: "https://t.me/profkommospolytech/3613"
  },
  {
    date: "2026-11-03",
    category: "Выплаты",
    title: "ГСС можно оформить очно",
    text: "Из-за сбоев в личном кабинете государственную социальную стипендию можно оформить лично в В-202 в будни с 10:30 до 17:30.",
    cover: { style: "light", title: 'ГСС<br><span class="accent">очно</span>', mascot: "ok" },
    link: "https://t.me/profkommospolytech/3610"
  },
  {
    date: "2026-11-01",
    category: "Мероприятия",
    title: "Школа организаторов",
    text: "Самый крутой проект осени: участники учатся создавать мероприятия, вести информационную кампанию и готовить документацию.",
    cover: { style: "dark", title: 'Школа<br><span class="accent">организаторов</span>', mascot: "wow" },
    link: "https://t.me/profkommospolytech/3609"
  },
  {
    date: "2026-10-22",
    category: "Работникам",
    title: "Компенсация за новогодние представления",
    text: "Компенсируем часть стоимости билетов на новогодние представления для детей и внуков членов Профсоюза. Документы — с 12 по 31 января в В-202 или В-203.",
    cover: { style: "light", title: 'Новогодние<br><span class="accent">представления</span>', mascot: "wow" },
    link: "https://t.me/profkommospoly/2336"
  }
];
