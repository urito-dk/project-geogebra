/**
 * ParamMath — translations, theory, practice (3 variants × 10 questions)
 */
window.PM = window.PM || {};

PM.UI = {
  'nav.theory': { ru: 'Теория', kz: 'Теория', en: 'Theory' },
  'nav.visualizer': { ru: 'Визуализация', kz: 'Визуализация', en: 'Visualization' },
  'nav.practice': { ru: 'Практика', kz: 'Тәжірибе', en: 'Practice' },
  'nav.about': { ru: 'О проекте', kz: 'Жоба туралы', en: 'About' },
  'hero.badge': { ru: 'ЕНТ · Олимпиады · 11 класс', kz: 'ҰБТ · Олимпиадалар · 11 сынып', en: 'UNT · Olympiads · Grade 11' },
  'hero.title': { ru: 'Неравенства с параметрами', kz: 'Параметрлі теңсіздіктер', en: 'Inequalities with parameters' },
  'hero.subtitle': {
    ru: 'Интерактивное изучение аналитических и графических методов решения',
    kz: 'Аналитикалық және графикалық шешу әдістерін интерактивті зерттеу',
    en: 'Interactive learning of analytical and graphical solution methods'
  },
  'hero.ctaTheory': { ru: 'Начать обучение', kz: 'Оқуды бастау', en: 'Start learning' },
  'hero.ctaViz': { ru: 'Попробовать визуализацию', kz: 'Визуализацияны байқау', en: 'Try visualization' },
  'hero.stat1': { ru: 'варианта практики', kz: 'тәжірибе нұсқасы', en: 'practice variants' },
  'hero.stat2': { ru: 'метода решения', kz: 'шешу әдісі', en: 'solution methods' },
  'hero.stat3': { ru: 'значений параметра', kz: 'параметр мәні', en: 'parameter values' },
  'theory.label': { ru: 'Раздел 1', kz: 'Бөлім 1', en: 'Section 1' },
  'theory.title': { ru: 'Теория', kz: 'Теория', en: 'Theory' },
  'theory.desc': {
    ru: '§1.1 — классификация и необходимые знания; §1.2 — простейшие неравенства с параметром.',
    kz: '§1.1 — жіктеу және қажетті білім; §1.2 — параметрлі қарапайым теңсіздіктер.',
    en: '§1.1 — classification and required knowledge; §1.2 — basic inequalities with a parameter.'
  },
  'theory.methods': { ru: 'Методы', kz: 'Әдістер', en: 'Methods' },
  'methods.block1': { ru: 'Методы решения', kz: 'Шешу әдістері', en: 'Solution methods' },
  'methods.block2': { ru: 'Работа с параметром', kz: 'Параметрмен жұмыс', en: 'Working with a parameter' },
  'methods.block3': { ru: 'Сложные методы решений неравенств с параметром', kz: 'Параметрлі теңсіздіктердің күрделі әдістері', en: 'Advanced methods for inequalities with a parameter' },
  'methods.example': { ru: 'Пример', kz: 'Мысал', en: 'Example' },
  'methods.cases': { ru: 'Рассматриваем:', kz: 'Қараймыз:', en: 'Consider:' },
  'methods.solution': { ru: 'Решение — точки, где', kz: 'Шешім — нүктелер, мұнда', en: 'Solution — points where' },
  'methods.key': { ru: 'Ключевая формула:', kz: 'Негізгі формула:', en: 'Key formula:' },
  'viz.label': { ru: 'Раздел 2', kz: 'Бөлім 2', en: 'Section 2' },
  'viz.title': { ru: 'Интерактивная визуализация', kz: 'Интерактивті визуализация', en: 'Interactive visualization' },
  'viz.desc': {
    ru: 'Введите своё неравенство (линейное, квадратное, кубическое, с модулем или систему) и двигайте параметр a.',
    kz: 'Өз теңсіздігіңізді енгізіңіз (сызықтық, квадрат, куб, модульді немесе жүйе) және a параметрін жылжытыңыз.',
    en: 'Enter your inequality (linear, quadratic, cubic, with absolute value, or a system) and move parameter a.'
  },
  'viz.expr': { ru: 'Своё неравенство', kz: 'Өз теңсіздігіңіз', en: 'Your inequality' },
  'viz.syntaxTitle': { ru: 'Правила записи', kz: 'Жазу ережелері', en: 'Syntax rules' },
  'viz.syntax1': {
    ru: 'Переменные: x, параметр: a',
    kz: 'Айнымалы: x, параметр: a',
    en: 'Variables: x, parameter: a'
  },
  'viz.syntax2': {
    ru: 'Знаки: >  >=  <  <=',
    kz: 'Таңбалар: >  >=  <  <=',
    en: 'Signs: >  >=  <  <='
  },
  'viz.syntax3': {
    ru: 'Степень: x^2, x^3; умножение: 2*x, a*x',
    kz: 'Дәреже: x^2, x^3; көбейту: 2*x, a*x',
    en: 'Powers: x^2, x^3; multiplication: 2*x, a*x'
  },
  'viz.syntax4': {
    ru: 'Модуль: |x-a| или abs(x-a)',
    kz: 'Модуль: |x-a| немесе abs(x-a)',
    en: 'Absolute value: |x-a| or abs(x-a)'
  },
  'viz.syntax5': {
    ru: 'Система: несколько неравенств через ;',
    kz: 'Жүйе: бірнеше теңсіздікті ; арқылы',
    en: 'System: several inequalities separated by ;'
  },
  'viz.note': {
    ru: 'Визуализация служит для наглядного наблюдения за тем, как при изменении параметра a меняется вид функции и область решения; полный аналитический разбор выполняется в разделах теории и практики.',
    kz: 'Визуализация параметр a өзгергенде функция түрі мен шешім аймағының қалай өзгеретінін көрнекі көрсетуге арналған; толық аналитикалық талдау теория және тәжірибе бөлімдерінде жасалады.',
    en: 'Visualization is meant to show how the function and the solution region change as the parameter a varies; a full analytical treatment belongs in the theory and practice sections.'
  },
  'viz.apply': { ru: 'Построить', kz: 'Салу', en: 'Plot' },
  'viz.param': { ru: 'Параметр a', kz: 'Параметр a', en: 'Parameter a' },
  'viz.steps': { ru: 'Анализ', kz: 'Талдау', en: 'Analysis' },
  'viz.legendCurve': { ru: 'График $f(x)$', kz: 'График $f(x)$', en: 'Graph $f(x)$' },
  'viz.legendFill': { ru: 'Область решения', kz: 'Шешім аймағы', en: 'Solution region' },
  'viz.legendSystem': { ru: 'Пересечение условий системы', kz: 'Жүйе шарттарының қиылысы', en: 'Intersection of system conditions' },
  'viz.error': { ru: 'Не удалось разобрать выражение. Проверьте синтаксис по правилам выше.', kz: 'Өрнекті талдау мүмкін емес. Жоғарыдағы ережелерді тексеріңіз.', en: 'Could not parse the expression. Check the syntax rules above.' },
  'viz.typeSingle': { ru: 'Одно неравенство', kz: 'Бір теңсіздік', en: 'Single inequality' },
  'viz.typeSystem': { ru: 'Система', kz: 'Жүйе', en: 'System' },
  'viz.typeAbs': { ru: 'С модулем', kz: 'Модульмен', en: 'With absolute value' },
  'practice.label': { ru: 'Раздел 3', kz: 'Бөлім 3', en: 'Section 3' },
  'practice.title': { ru: 'Практика', kz: 'Тәжірибе', en: 'Practice' },
  'practice.desc': {
    ru: 'Выберите вариант теста из 10 вопросов. Ответы проверяются только в конце.',
    kz: '10 сұрақтық тест нұсқасын таңдаңыз. Жауаптар тек соңында тексеріледі.',
    en: 'Choose a 10-question test variant. Answers are checked only at the end.'
  },
  'practice.choose': { ru: 'Выберите вариант', kz: 'Нұсқаны таңдаңыз', en: 'Choose a variant' },
  'practice.questions': { ru: '10 вопросов', kz: '10 сұрақ', en: '10 questions' },
  'practice.start': { ru: 'Начать тест', kz: 'Тестті бастау', en: 'Start test' },
  'practice.back': { ru: '← К выбору варианта', kz: '← Нұсқа таңдауға', en: '← Back to variants' },
  'practice.check': { ru: 'Проверить', kz: 'Тексеру', en: 'Check' },
  'practice.result': { ru: 'Результат', kz: 'Нәтиже', en: 'Result' },
  'practice.of': { ru: 'из', kz: '/', en: 'of' },
  'practice.solution': { ru: 'Решение', kz: 'Шешім', en: 'Solution' },
  'practice.correct': { ru: 'Верно', kz: 'Дұрыс', en: 'Correct' },
  'practice.incorrect': { ru: 'Неверно', kz: 'Қате', en: 'Incorrect' },
  'practice.unanswered': { ru: 'Нет ответа', kz: 'Жауап жоқ', en: 'No answer' },
  'practice.hintLevels': {
    ru: '1–3 теория · 4–6 базовые · 7–9 повышенный · 10 сложная задача',
    kz: '1–3 теория · 4–6 негізгі · 7–9 жоғары · 10 күрделі есеп',
    en: '1–3 theory · 4–6 basic · 7–9 advanced · 10 challenge'
  },
  'about.label': { ru: 'О проекте', kz: 'Жоба туралы', en: 'About' },
  'about.title': { ru: 'Исследование и технология', kz: 'Зерттеу және технология', en: 'Research and technology' },
  'footer.copy': {
    ru: '© 2026 ParamMath — образовательная платформа по неравенствам с параметрами',
    kz: '© 2026 ParamMath — параметрлі теңсіздіктер бойынша білім беру платформасы',
    en: '© 2026 ParamMath — educational platform for inequalities with parameters'
  },
  'footer.top': { ru: 'Наверх', kz: 'Жоғарыға', en: 'Top' }
};

PM.THEORY = {
  sections: [
    {
      id: '1-1',
      title: {
        ru: '1.1. Классификация заданий с параметром',
        kz: '1.1. Параметрлі тапсырмаларды жіктеу',
        en: '1.1. Classification of problems with a parameter'
      },
      paragraphs: [
        {
          ru: '<strong>Параметр</strong> (от греч. «parametron» — отмеривающий) — величина, значение которой служит для различия элементов некоторого множества между собой. В математике параметры вводятся для обозначения некоторой совокупности объектов.',
          kz: '<strong>Параметр</strong> (грекше «parametron» — өлшеуші) — мәні бойынша жиын элементтерін бір-бірінен ажырататын шама. Математикада параметрлер бір типті объектілер жиынын белгілеу үшін енгізіледі.',
          en: 'A <strong>parameter</strong> (from Greek “parametron” — measuring) is a quantity whose value distinguishes elements of a set. In mathematics, parameters denote a family of similar objects.'
        },
        {
          ru: 'Решить неравенства с параметром можно <strong>двумя способами</strong>: <strong>аналитическим</strong> и <strong>графическим</strong>.',
          kz: 'Параметрлі теңсіздіктерді <strong>екі тәсілмен</strong> шешуге болады: <strong>аналитикалық</strong> және <strong>графикалық</strong>.',
          en: 'Inequalities with a parameter can be solved in <strong>two ways</strong>: <strong>analytically</strong> and <strong>graphically</strong>.'
        },
        {
          ru: 'Для уверенного решения необходимы следующие знания и умения:',
          kz: 'Сенімді шешу үшін мына білім мен дағдылар қажет:',
          en: 'Confident solving requires the following knowledge and skills:'
        }
      ],
      list: [
        {
          ru: 'решение квадратных неравенств методом интервалов или с помощью графика квадратичной функции;',
          kz: 'квадрат теңсіздіктерді интервал әдісімен немесе квадраттық функция графигі арқылы шешу;',
          en: 'solving quadratic inequalities by the interval method or via the graph of a quadratic;'
        },
        {
          ru: 'оценка количества решений в зависимости от значения дискриминанта;',
          kz: 'дискриминант мәніне байланысты шешімдер санын бағалау;',
          en: 'estimating the number of solutions from the discriminant;'
        },
        {
          ru: 'понятие модуля и решение неравенств, содержащих переменную под знаком модуля;',
          kz: 'модуль ұғымы және модуль астында айнымалысы бар теңсіздіктерді шешу;',
          en: 'absolute value and inequalities with a variable under the modulus;'
        },
        {
          ru: 'вид уравнений всех стандартных функций (прямая, парабола, гипербола и т.п.);',
          kz: 'стандартты функциялардың теңдеулері (түзу, парабола, гипербола және т.б.);',
          en: 'standard function graphs (line, parabola, hyperbola, etc.);'
        },
        {
          ru: 'введение новой переменной;',
          kz: 'жаңа айнымалы енгізу;',
          en: 'introducing a new variable;'
        },
        {
          ru: 'нахождение и использование в решении <strong>ОДЗ</strong> (области допустимых значений).',
          kz: 'шешімде <strong>РМЖ</strong> (рұқсат етілген мәндер жиыны) табу және қолдану.',
          en: 'finding and using the <strong>domain</strong> (set of admissible values).'
        }
      ]
    },
    {
      id: '1-2',
      title: {
        ru: '1.2. Некоторые простейшие неравенства с параметром',
        kz: '1.2. Параметрлі қарапайым теңсіздіктер',
        en: '1.2. Basic inequalities with a parameter'
      },
      paragraphs: [
        {
          ru: 'Первое знакомство школьников с параметрами в неравенствах — в <strong>6 классе</strong> при изучении линейного неравенства $ax + b > 0$ (также $ax + b < 0$, $ax + b \\geq 0$, $ax + b \\leq 0$), где $x$ — переменная, $a$, $b$ — параметры.',
          kz: 'Оқушылардың теңсіздіктерде параметрмен алғаш танысуы — <strong>6 сыныпта</strong> сызықтық теңсіздік $ax + b > 0$ зерттелгенде ($ax + b < 0$, $ax + b \\geq 0$, $ax + b \\leq 0$), мұнда $x$ — айнымалы, $a$, $b$ — параметрлер.',
          en: 'Students first meet parameters in inequalities in <strong>grade 6</strong> with the linear inequality $ax + b > 0$ (also $<$, $\\geq$, $\\leq$), where $x$ is the variable and $a$, $b$ are parameters.'
        },
        {
          ru: 'Простейшие виды неравенства $ax + b > 0$ с параметризацией:',
          kz: '$ax + b > 0$ теңсіздігінің қарапайым түрлері:',
          en: 'Basic forms of $ax + b > 0$ with parameterization:'
        }
      ],
      list: [
        {
          ru: '<strong>свободного члена</strong> — например, $2x + b > 0$;',
          kz: '<strong>еркін мүше</strong> — мысалы, $2x + b > 0$;',
          en: '<strong>constant term</strong> — e.g. $2x + b > 0$;'
        },
        {
          ru: '<strong>коэффициента при переменной</strong> — например, $ax + 1 > 0$;',
          kz: '<strong>айнымалы алдындағы коэффициент</strong> — мысалы, $ax + 1 > 0$;',
          en: '<strong>coefficient of the variable</strong> — e.g. $ax + 1 > 0$;'
        },
        {
          ru: '<strong>свободного члена и коэффициента</strong> — $ax + b > 0$.',
          kz: '<strong>еркін мүше және коэффициент</strong> — $ax + b > 0$.',
          en: '<strong>both</strong> — $ax + b > 0$.'
        }
      ],
      paragraphsAfter: [
        {
          ru: 'Для решения таких неравенств достаточно рассмотреть <strong>три случая</strong>, когда коэффициент при переменной равен нулю, больше и меньше нуля: $a = 0$, $a > 0$, $a < 0$.',
          kz: 'Мұндай теңсіздіктерді шешу үшін айнымалы алдындағы коэффициент бойынша <strong>үш жағдай</strong> жеткілікті: $a = 0$, $a > 0$, $a < 0$.',
          en: 'It is enough to consider <strong>three cases</strong> for the coefficient of $x$: $a = 0$, $a > 0$, $a < 0$.'
        }
      ]
    }
  ],
  methods: null
};

PM.METHOD_BLOCKS = [
  {
    titleKey: 'methods.block1',
    cards: [
      {
        title: { ru: 'Аналитический метод', kz: 'Аналитикалық әдіс', en: 'Analytical method' },
        lead: {
          ru: 'Аналитический метод нужно использовать, когда удобно разбирать случаи по параметру алгебраически.',
          kz: 'Аналитикалық әдісті параметр бойынша жағдайларды алгебралық қарау ыңғайлы болғанда қолдану керек.',
          en: 'Use the analytical method when algebraic casework in the parameter is convenient.'
        },
        bodyHtml: {
          ru: '<p class="method-label">Пример</p><div class="method-math">$$(a-1)x \\leq 3$$</div><p class="method-label">Рассматриваем:</p><ul class="method-cases"><li>$a &gt; 1$</li><li>$a = 1$</li><li>$a &lt; 1$</li></ul>',
          kz: '<p class="method-label">Мысал</p><div class="method-math">$$(a-1)x \\leq 3$$</div><p class="method-label">Қараймыз:</p><ul class="method-cases"><li>$a &gt; 1$</li><li>$a = 1$</li><li>$a &lt; 1$</li></ul>',
          en: '<p class="method-label">Example</p><div class="method-math">$$(a-1)x \\leq 3$$</div><p class="method-label">Consider:</p><ul class="method-cases"><li>$a &gt; 1$</li><li>$a = 1$</li><li>$a &lt; 1$</li></ul>'
        }
      },
      {
        title: { ru: 'Графический метод', kz: 'Графикалық әдіс', en: 'Graphical method' },
        lead: {
          ru: 'Графический метод нужно использовать, когда удобно построить графики функций.',
          kz: 'Графикалық әдісті функция графиктерін салу ыңғайлы болғанда қолдану керек.',
          en: 'Use the graphical method when it is convenient to plot the graphs of functions.'
        },
        bodyHtml: {
          ru: '<p class="method-label">Пример</p><div class="method-math">$$f(x)=x^2,\\quad g(x)=a$$</div><p class="method-label">Решение — точки, где</p><div class="method-math">$$f(x)&gt;g(x)$$</div>',
          kz: '<p class="method-label">Мысал</p><div class="method-math">$$f(x)=x^2,\\quad g(x)=a$$</div><p class="method-label">Шешім — нүктелер, мұнда</p><div class="method-math">$$f(x)&gt;g(x)$$</div>',
          en: '<p class="method-label">Example</p><div class="method-math">$$f(x)=x^2,\\quad g(x)=a$$</div><p class="method-label">Solution — points where</p><div class="method-math">$$f(x)&gt;g(x)$$</div>'
        }
      },
      {
        title: { ru: 'Метод интервалов', kz: 'Интервал әдісі', en: 'Interval method' },
        lead: {
          ru: 'Дискриминант лучше всего использовать для квадратных неравенств.',
          kz: 'Дискриминантты квадрат теңсіздіктер үшін қолданған дұрыс.',
          en: 'The discriminant is best used for quadratic inequalities.'
        },
        bodyHtml: {
          ru: '<p class="method-label">Ключевая формула:</p><div class="method-math">$$D = b^{2} - 4ac$$</div>',
          kz: '<p class="method-label">Негізгі формула:</p><div class="method-math">$$D = b^{2} - 4ac$$</div>',
          en: '<p class="method-label">Key formula:</p><div class="method-math">$$D = b^{2} - 4ac$$</div>'
        }
      }
    ]
  },
  {
    titleKey: 'methods.block2',
    items: [
      {
        title: { ru: 'Разбиение по случаям', kz: 'Жағдайларға бөлу', en: 'Case splitting' },
        html: {
          ru: '<ul class="method-cases"><li>$a &gt; 0$</li><li>$a = 0$</li><li>$a &lt; 0$</li></ul>',
          kz: '<ul class="method-cases"><li>$a &gt; 0$</li><li>$a = 0$</li><li>$a &lt; 0$</li></ul>',
          en: '<ul class="method-cases"><li>$a &gt; 0$</li><li>$a = 0$</li><li>$a &lt; 0$</li></ul>'
        }
      },
      {
        title: { ru: 'Исследование дискриминанта', kz: 'Дискриминантты зерттеу', en: 'Studying the discriminant' },
        html: {
          ru: '<p>Анализ знака $D = b^2 - 4ac$ определяет число корней и структуру решения квадратного неравенства.</p>',
          kz: '<p>$D = b^2 - 4ac$ таңбасын талдау түбірлер саны мен квадрат теңсіздік шешімінің құрылымын анықтайды.</p>',
          en: '<p>The sign of $D = b^2 - 4ac$ determines the number of roots and the structure of the quadratic inequality solution.</p>'
        }
      },
      {
        title: { ru: 'Нахождение ОДЗ', kz: 'РМЖ табу', en: 'Finding the domain' },
        html: {
          ru: '<p><strong>ОДЗ</strong> — область допустимых значений переменной, при которых выражение имеет смысл (корни, дроби, логарифмы и т.д.).</p>',
          kz: '<p><strong>РМЖ</strong> — өрнек мағыналы болатын айнымалының рұқсат етілген мәндер жиыны (түбір, бөлшек, логарифм және т.б.).</p>',
          en: '<p>The <strong>domain</strong> is the set of admissible values where the expression is defined (roots, fractions, logarithms, etc.).</p>'
        }
      }
    ]
  },
  {
    titleKey: 'methods.block3',
    cards: [
      {
        title: { ru: 'Модули', kz: 'Модульдер', en: 'Absolute values' },
        lead: {
          ru: 'Неравенства с $|x - a|$ решают раскрытием модуля на промежутках $x \\geq a$ и $x &lt; a$.',
          kz: '$|x - a|$ бар теңсіздіктерді $x \\geq a$ және $x &lt; a$ аралықтарында модульді ашып шешеді.',
          en: 'Inequalities with $|x - a|$ are solved by expanding the absolute value on $x \\geq a$ and $x &lt; a$.'
        },
        bodyHtml: {
          ru: '<p class="method-label">Пример</p><div class="method-math">$$|x - a| \\cdot (x - 1) &gt; 1$$</div>',
          kz: '<p class="method-label">Мысал</p><div class="method-math">$$|x - a| \\cdot (x - 1) &gt; 1$$</div>',
          en: '<p class="method-label">Example</p><div class="method-math">$$|x - a| \\cdot (x - 1) &gt; 1$$</div>'
        }
      },
      {
        title: { ru: 'Системы', kz: 'Жүйелер', en: 'Systems' },
        lead: {
          ru: 'Сложные условия сводят к системе уравнений или неравенств, чтобы найти критические значения параметра.',
          kz: 'Күрделі шарттарды параметрдің критикалық мәндерін табу үшін теңдеулер немесе теңсіздіктер жүйесіне келтіреді.',
          en: 'Complex conditions are reduced to a system of equations or inequalities to find critical parameter values.'
        },
        bodyHtml: {
          ru: '<p class="method-label">Пример</p><div class="method-math">$$\\begin{cases} f(x,a)=0 \\\\ g(x,a)=0 \\end{cases}$$</div>',
          kz: '<p class="method-label">Мысал</p><div class="method-math">$$\\begin{cases} f(x,a)=0 \\\\ g(x,a)=0 \\end{cases}$$</div>',
          en: '<p class="method-label">Example</p><div class="method-math">$$\\begin{cases} f(x,a)=0 \\\\ g(x,a)=0 \\end{cases}$$</div>'
        }
      }
    ]
  }
];

PM.ABOUT = [
  {
    title: { ru: 'Цель исследования', kz: 'Зерттеу мақсаты', en: 'Research goal' },
    html: {
      ru: '<p>Проект <strong>ParamMath</strong> посвящён разработке интерактивной веб-среды для изучения неравенств с параметрами и преодолению ограничений стандартных математических программных сред.</p><p>Платформа связывает аналитический ход решения (ОДЗ, дискриминант, метод интервалов) с динамической графической моделью.</p>',
      kz: '<p><strong>ParamMath</strong> жобасы параметрлі теңсіздіктерді зерттеуге арналған интерактивті веб-орта жасауға және стандартты математикалық бағдарламалардың шектеулерін еңсеруге арналған.</p><p>Платформа аналитикалық шешімді (РМЖ, дискриминант, интервал әдісі) динамикалық графикпен байланыстырады.</p>',
      en: '<p><strong>ParamMath</strong> develops an interactive web environment for inequalities with parameters and overcomes limits of standard math software.</p><p>It links analytical steps (domain, discriminant, intervals) with a dynamic graph.</p>'
    }
  },
  {
    title: {
      ru: 'GeoGebra, Desmos и собственная разработка',
      kz: 'GeoGebra, Desmos және өз әзірлеме',
      en: 'GeoGebra, Desmos and custom development'
    },
    html: {
      ru: '<ul class="about-list"><li><strong>Ограниченная кастомизация UI</strong> — в GeoGebra и Desmos сложно встроить единый сценарий обучения.</li><li><strong>Разрыв теории и практики</strong> — график и аналитика часто в разных окнах.</li><li><strong>Зависимость от ПО</strong> — не всегда удобно в школах.</li></ul><p class="about-highlight">Собственный веб-проект даёт полный контроль над визуализацией, адаптивным дизайном и многоязычным интерфейсом.</p>',
      kz: '<ul class="about-list"><li><strong>UI шектеуі</strong> — GeoGebra мен Desmos-та бірыңғай оқу сценарийін енгізу қиын.</li><li><strong>Теория мен тәжірибе ажырауы</strong> — график пен аналитика әртүрлі терезеде.</li><li><strong>Бағдарламаға тәуелділік</strong> — мектептерде ыңғайсыз болуы мүмкін.</li></ul><p class="about-highlight">Өз веб-жобасы визуализацияны, адаптивті дизайнды және көптілді интерфейсті толық басқаруға мүмкіндік береді.</p>',
      en: '<ul class="about-list"><li><strong>Limited UI customization</strong> — hard to embed a full learning flow in GeoGebra or Desmos.</li><li><strong>Theory–practice split</strong> — graph and algebra often in different windows.</li><li><strong>Software dependence</strong> — not always convenient at school.</li></ul><p class="about-highlight">A custom web app gives full control over visualization, responsive design, and multilingual UI.</p>'
    }
  }
];
