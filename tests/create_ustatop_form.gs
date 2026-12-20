// UstaTop: опрос клиентов (10 закрытых вопросов).
// Как запустить: откройте script.google.com → «Новый проект» → вставьте этот код →
// выберите функцию createUstaTopForm → «Выполнить» → разрешите доступ к Google Forms.
// Ссылки на форму появятся в журнале выполнения (Ctrl+Enter): первая — для респондентов, вторая — для редактирования.

function createUstaTopForm() {
  var form = FormApp.create('UstaTop: как вы искали мастера для ремонта в Ташкенте');
  form.setDescription('Опрос команды студентов Университета Пучон в Ташкенте (проект UstaTop). ' +
    '10 коротких вопросов, 2 минуты. Анонимно: имя и телефон не спрашиваем.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Спасибо! Ответ записан.');

  var CONT = FormApp.PageNavigationType.CONTINUE;
  var SUBMIT = FormApp.PageNavigationType.SUBMIT;

  // 1. Фильтр
  var q1 = form.addMultipleChoiceItem();
  q1.setTitle('1. Нужен ли был вам мастер для бытового ремонта за последние 12 месяцев?')
    .setChoices([q1.createChoice('Да', CONT), q1.createChoice('Нет', SUBMIT)])
    .setRequired(true);

  // 2
  var q2 = form.addMultipleChoiceItem();
  q2.setTitle('2. Какой мастер был нужен в последний раз?')
    .setChoices(['Сантехник', 'Электрик', 'Кондиционеры', 'Бытовая техника', 'Сборка мебели']
      .map(function (c) { return q2.createChoice(c); }))
    .showOtherOption(true).setRequired(true);

  // 3
  var q3 = form.addMultipleChoiceItem();
  q3.setTitle('3. Как вы нашли мастера в последний раз?')
    .setChoices(['Через знакомых', 'Telegram-чат', 'OLX', 'Ustabor', 'Сервисный центр']
      .map(function (c) { return q3.createChoice(c); }))
    .showOtherOption(true).setRequired(true);

  // 4
  form.addMultipleChoiceItem()
    .setTitle('4. Сколько времени прошло от поломки до прихода мастера?')
    .setChoiceValues(['В тот же день', '1–2 дня', '3–7 дней', 'Больше недели'])
    .setRequired(true);

  // 5
  form.addMultipleChoiceItem()
    .setTitle('5. Знали ли вы цену до визита мастера?')
    .setChoiceValues(['Точно', 'Примерно', 'Нет'])
    .setRequired(true);

  // 6
  form.addMultipleChoiceItem()
    .setTitle('6. Изменилась ли цена после осмотра на месте?')
    .setChoiceValues(['Нет', 'Выросла', 'Снизилась'])
    .setRequired(true);

  // 7. Не более двух ответов
  var q7 = form.addCheckboxItem();
  q7.setTitle('7. Что было самым трудным? (не более 2)')
    .setChoiceValues(['Найти мастера', 'Понять цену', 'Доверие', 'Дождаться', 'Качество работы'])
    .setValidation(FormApp.createCheckboxValidation()
      .setHelpText('Выберите не более двух вариантов')
      .requireSelectAtMost(2).build())
    .setRequired(true);

  // 8
  form.addMultipleChoiceItem()
    .setTitle('8. Оставляли ли вы когда-нибудь отзыв о мастере?')
    .setChoiceValues(['Да', 'Нет'])
    .setRequired(true);

  // 9
  form.addMultipleChoiceItem()
    .setTitle('9. Как вы расплатились с мастером в последний раз?')
    .setChoiceValues(['Наличные', 'Перевод Click или Payme', 'Карта'])
    .setRequired(true);

  // 10
  form.addListItem()
    .setTitle('10. В каком районе Ташкента вы живёте?')
    .setChoiceValues(['Алмазарский', 'Бектемирский', 'Мирабадский', 'Мирзо-Улугбекский',
      'Сергелийский', 'Учтепинский', 'Чиланзарский', 'Шайхантахурский', 'Юнусабадский',
      'Яккасарайский', 'Яшнабадский', 'Янгихаётский', 'Не в Ташкенте'])
    .setRequired(true);

  Logger.log('Ссылка для респондентов: ' + form.getPublishedUrl());
  Logger.log('Ссылка для редактирования: ' + form.getEditUrl());
}
