/** Вопросы для раздела «Практика» (по §1.1–1.2) */
export const PRACTICE_QUESTIONS = [
  {
    id: 'p1',
    question: 'Неравенства с параметром решают двумя основными способами:',
    options: [
      { id: 'a', text: 'Аналитическим и графическим', correct: true },
      { id: 'b', text: 'Только подбором', correct: false },
      { id: 'c', text: 'Только по таблице', correct: false },
    ],
    explanation: 'См. §1.1 учебника.',
  },
  {
    id: 'p2',
    question: 'Для линейного $ax + b > 0$ обязательно рассматривают случаи:',
    options: [
      { id: 'a', text: '$a = 0$, $a > 0$, $a < 0$', correct: true },
      { id: 'b', text: 'Только $a > 0$', correct: false },
      { id: 'c', text: 'Только $D < 0$', correct: false },
    ],
    explanation: '§1.2: три случая по знаку коэффициента при $x$.',
  },
  {
    id: 'p3',
    question: 'В примере 2 при $a < 1$ после деления на $(a-1)$ знак неравенства:',
    options: [
      { id: 'a', text: 'Меняется на противоположный', correct: true },
      { id: 'b', text: 'Не меняется', correct: false },
      { id: 'c', text: 'Исчезает', correct: false },
    ],
    explanation: 'Деление на отрицательное $(a-1)$ при $a < 1$.',
  },
  {
    id: 'p4',
    question: 'В примере 7 ($x^2 + 2ax + 2a + 3 > 0$ при всех $x$) нужно:',
    options: [
      { id: 'a', text: '$D < 0$ при $A > 0$', correct: true },
      { id: 'b', text: '$D > 0$', correct: false },
      { id: 'c', text: '$A < 0$', correct: false },
    ],
    explanation: 'Парабола вверх и не пересекает ось — строго выше нуля.',
  },
  {
    id: 'p5',
    question: 'В примере 6 дискриминант $D$ равен:',
    options: [
      { id: 'a', text: '$1$ (положителен при всех $a$)', correct: true },
      { id: 'b', text: '$0$', correct: false },
      { id: 'c', text: 'Зависит от $a$ и может быть отрицательным', correct: false },
    ],
    explanation: '$D = (2a+1)^2 - 4(a^2+a) = 1$.',
  },
  {
    id: 'p6',
    question: 'Ответ примера 5 (значения $a$):',
    options: [
      { id: 'a', text: '$a = 6$ и $a = -3$', correct: true },
      { id: 'b', text: '$a = 0$ и $a = 1$', correct: false },
      { id: 'c', text: '$a \\in (-1; 3)$', correct: false },
    ],
    explanation: 'Два значения параметра из системы в учебнике.',
  },
];
