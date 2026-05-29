/* eslint-disable no-unused-vars */
/** Данные платформы — без ES-модулей (window.ParamIneq) */
window.ParamIneq = {
  THEORY_SECTIONS: [
    {
      id: '1-1',
      title: '1.1. Классификация заданий с параметром',
      paragraphs: [
        'Решить неравенства с параметром можно <strong>двумя способами</strong>: <strong>аналитическим</strong> и <strong>графическим</strong>.',
        'Для уверенного решения необходимы следующие знания и умения:',
      ],
      list: [
        'решение квадратных неравенств методом интервалов или с помощью графика квадратичной функции;',
        'оценка количества решений в зависимости от значения дискриминанта;',
        'понятие модуля и решение неравенств, содержащих переменную под знаком модуля;',
        'вид уравнений всех стандартных функций (прямая, парабола, гипербола и т.п.);',
        'введение новой переменной;',
        'нахождение и использование в решении <strong>ОДЗ</strong> (области допустимых значений).',
      ],
    },
    {
      id: '1-2',
      title: '1.2. Некоторые простейшие неравенства с параметром',
      paragraphs: [
        '<strong>Параметр</strong> (от греч. «parametron» — отмеривающий) — величина, значение которой служит для различия элементов некоторого множества между собой. В математике параметры вводятся для обозначения некоторой совокупности объектов.',
        'Первое знакомство школьников с параметрами в неравенствах — в <strong>6 классе</strong> при изучении линейного неравенства $ax + b > 0$ (также $ax + b < 0$, $ax + b \\geq 0$, $ax + b \\leq 0$), где $x$ — переменная, $a$, $b$ — параметры.',
        'Простейшие виды неравенства $ax + b > 0$ с параметризацией:',
      ],
      list: [
        '<strong>свободного члена</strong> — например, $2x + b > 0$;',
        '<strong>коэффициента при переменной</strong> — например, $ax + 1 > 0$;',
        '<strong>свободного члена и коэффициента</strong> — $ax + b > 0$.',
      ],
      paragraphsAfter: [
        'Для решения таких неравенств достаточно рассмотреть <strong>три случая</strong>, когда коэффициент при переменной равен нулю, больше и меньше нуля: $a = 0$, $a > 0$, $a < 0$.',
      ],
    },
  ],

  THEORY_CARDS: [
    { title: 'Аналитический метод', text: 'Разбиение на случаи по знаку коэффициента, дискриминанту, ОДЗ. Преобразование к виду «выражение · x сравнение с числом».', formula: '(a-1)x \\leq 3', example: 'Примеры 1–3 учебника.' },
    { title: 'Графический метод', text: 'Сравнение графиков $y = f(x)$ и $y = g(x)$ при фиксированном $a$.', formula: 'f(x) > g(x)', example: 'Пример 4: $x - 2a$ и $\\sqrt{x}$.' },
    { title: 'Дискриминант', text: '$D$ определяет число корней; для «при всех $x$» при $A>0$ нужно $D<0$.', formula: 'D = B^2 - 4AC', example: 'Пример 7.' },
    { title: 'Метод интервалов', text: 'Нули функции делят ось; на каждом промежутке знак постоянен.', formula: 'x_1, x_2 \\Rightarrow (+)(-)(+)', example: 'Пример 6.' },
    { title: 'ОДЗ и модуль', text: 'Сначала область допустимых $x$, затем раскрытие модуля.', formula: '|x-a|(x-1) > 1', example: 'Пример 8.' },
    { title: 'Система', text: 'Сложные выражения иногда разлагают на систему (пример 5).', formula: '9x^2 - a^2 x^2 + 8x + 16 - a^2 < 0', example: '$a = 6$, $a = -3$.' },
  ],

  TASKS: [
    { id: 1, section: '1.2', difficulty: 'easy', title: 'Пример 1', statement: 'Решить неравенство: $$2x < a + 6$$', answer: 'При $a \\in \\mathbb{R}$: $x \\in \\left(-\\infty;\\, \\dfrac{a+6}{2}\\right)$', steps: ['$2x < a + 6$. Коэффициент при $x$ положителен.', '$x < \\dfrac{a+6}{2}$.', 'Случаи $a=0$, $a>0$, $a<0$ дают тот же вид решения.', '<strong>Ответ:</strong> $x \\in \\left(-\\infty;\\, \\dfrac{a+6}{2}\\right)$.'] },
    { id: 2, section: '1.2', difficulty: 'easy', title: 'Пример 2', statement: 'Решить: $$ax \\leq x + 3$$', answer: '$a=1$: все $x$; $a<1$: $x \\geq \\dfrac{3}{a-1}$; $a>1$: $x \\leq \\dfrac{3}{a-1}$', steps: ['$(a-1)x \\leq 3$.', '$a=1$: $0 \\leq 3$ — тождество.', '$a<1$: знак меняется, $x \\geq \\dfrac{3}{a-1}$.', '$a>1$: $x \\leq \\dfrac{3}{a-1}$.'] },
    { id: 3, section: '1.2', difficulty: 'medium', title: 'Пример 3', statement: 'Решить: $$a^2 x - 1 < 9x - 5a + 6$$', answer: '$a=3$: все $x$; $a=-3$: нет решений; $a \\in (-3;3)$: $x > \\dfrac{5a+7}{a^2-9}$; иначе $x < \\dfrac{5a+7}{a^2-9}$', steps: ['$(a^2-9)x < 5a+7$.', '$a=3$: верно всюду.', '$a=-3$: неверно.', 'При $|a|<3$ и $|a|>3$ — разный знак при делении.'] },
    { id: 4, section: '1.2', difficulty: 'medium', title: 'Пример 4', statement: 'Решить: $$x - 2a < \\sqrt{x}$$', answer: '$a=0$: нет решений; $a>0$: $x \\in (a;+\\infty)$; $a<0$: $x \\in (-\\infty;a)$', steps: ['ОДЗ: $x \\geq 0$.', '$(x-2a)^2 < x \\Rightarrow 4a(a-x)>0$.', 'Разбор по знаку $a$.'] },
    { id: 5, section: '1.2', difficulty: 'hard', title: 'Пример 5', statement: 'Найти $a$, при которых $$9x^2 - a^2 x^2 + 8x + 16 - a^2 < 0$$ (два значения $a$)', answer: '$a = 6$ и $a = -3$', steps: ['Разложение через систему $3x=\\pm a$, $(x+4)^2=a^2$.', 'Совместное решение: $a=6$, $a=-3$.'] },
    { id: 6, section: '1.2', difficulty: 'medium', title: 'Пример 6', statement: 'Решить: $$x^2 + (2a+1)x + a^2 + a < 0$$', answer: 'При любом $a$: $x \\in (-a-1;\\,-a)$', steps: ['$D = 1 > 0$ всегда.', 'Корни $x_1=-a-1$, $x_2=-a$.', 'Между корнями знак «минус».'] },
    { id: 7, section: '1.2', difficulty: 'medium', title: 'Пример 7', statement: 'При каких $a$ верно при всех $x$: $$x^2 + 2ax + 2a + 3 > 0$$', answer: '$a \\in (-1;\\, 3)$', steps: ['$A=1>0$, нужно $D<0$.', '$4(a^2-2a-3)<0$.', '$(a-3)(a+1)<0$.'] },
    { id: 8, section: '1.2', difficulty: 'hard', title: 'Пример 8', statement: 'Решить: $$|x-a|(x-1) > 1$$', answer: 'ОДЗ $x \\neq 1$; $a<1$: $x>1$; $a>1$: $1 < x < \\dfrac{a+1}{2}$', steps: ['ОДЗ: $x \\neq 1$.', 'Раскрытие модуля при $x \\geq a$ и $x < a$.', 'Случаи $a<1$ и $a>1$.'] },
  ],

  PRACTICE: [
    { id: 'p1', question: '§1.1: неравенства с параметром решают', options: [{ id: 'a', text: 'Аналитически и графически', correct: true }, { id: 'b', text: 'Только таблицей', correct: false }, { id: 'c', text: 'Только графически', correct: false }], explanation: 'Два основных метода из учебника.' },
    { id: 'p2', question: 'Для $ax+b>0$ рассматривают случаи', options: [{ id: 'a', text: '$a=0$, $a>0$, $a<0$', correct: true }, { id: 'b', text: 'Только $D<0$', correct: false }, { id: 'c', text: 'Только $a>0$', correct: false }], explanation: '§1.2, три случая.' },
    { id: 'p3', question: 'Пример 2: при $a<1$ знак при делении на $(a-1)$', options: [{ id: 'a', text: 'Меняется', correct: true }, { id: 'b', text: 'Не меняется', correct: false }, { id: 'c', text: 'Обращается в равенство', correct: false }], explanation: '$(a-1)<0$.' },
    { id: 'p4', question: 'Пример 7: при всех $x$ нужно', options: [{ id: 'a', text: '$D<0$ и $A>0$', correct: true }, { id: 'b', text: '$D>0$', correct: false }, { id: 'c', text: '$A<0$', correct: false }], explanation: 'Парабола выше оси.' },
    { id: 'p5', question: 'Пример 6: $D$ равен', options: [{ id: 'a', text: '$1$', correct: true }, { id: 'b', text: '$0$', correct: false }, { id: 'c', text: '$-1$', correct: false }], explanation: 'Всегда два корня.' },
    { id: 'p6', question: 'Пример 5: значения $a$', options: [{ id: 'a', text: '$6$ и $-3$', correct: true }, { id: 'b', text: '$0$ и $1$', correct: false }, { id: 'c', text: '$(-1;3)$', correct: false }], explanation: 'Два найденных параметра.' },
    { id: 'p7', question: 'Решение $2x < a+6$ при $a=0$', options: [{ id: 'a', text: '$x < 3$', correct: true }, { id: 'b', text: '$x > 3$', correct: false }, { id: 'c', text: 'Нет решений', correct: false }], explanation: 'Пример 1, подстановка.' },
    { id: 'p8', question: 'Пример 3: при $a=-3$', options: [{ id: 'a', text: 'Нет решений', correct: true }, { id: 'b', text: 'Все $x$', correct: false }, { id: 'c', text: '$x>0$', correct: false }], explanation: '$0\\cdot x < -8$.' },
  ],

  PRESETS: [
    { id: 'ex1', label: '2x < a + 6 (пример 1)', min: -5, max: 5, step: 0.1, default: 0, op: 'lt', desc: 'Линейное: решение x < (a+6)/2', coeffs: function (a) { return { A: 0, B: 2, C: -(a + 6) }; } },
    { id: 'ex7', label: 'Пример 7: x² + 2ax + 2a + 3 > 0', min: -3, max: 5, step: 0.05, default: 1, op: 'gt', desc: 'При a ∈ (−1; 3) — D < 0, парабола выше оси', coeffs: function (a) { return { A: 1, B: 2 * a, C: 2 * a + 3 }; } },
    { id: 'ex6', label: 'Пример 6: x² + (2a+1)x + a²+a < 0', min: -4, max: 4, step: 0.05, default: 0, op: 'lt', desc: 'Между корнями −a−1 и −a', coeffs: function (a) { return { A: 1, B: 2 * a + 1, C: a * a + a }; } },
    { id: 'quad', label: 'ax² + 2x + 1 > 0', min: -4, max: 4, step: 0.05, default: 0, op: 'gt', desc: 'Параметр в старшем коэффициенте', coeffs: function (a) { return { A: a, B: 2, C: 1 }; } },
    { id: 'par', label: 'x² − 2ax + a > 0', min: -3, max: 5, step: 0.05, default: 1, op: 'gt', desc: 'Классика «при всех x»', coeffs: function (a) { return { A: 1, B: -2 * a, C: a }; } },
  ],
};
