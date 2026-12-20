const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

const AUTO_ADVANCE_DELAY_MS = 1200;

let index = 0;
let score = 0;
let answered = false;
let quizFinished = false;
let autoAdvanceTimer = null;

const quizBodyEl = document.getElementById('quiz-body');
const progressEl = document.getElementById('progress');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const resultSectionEl = document.getElementById('result');
const scoreEl = document.getElementById('score');
const resultMessageEl = document.getElementById('result-message');
const restartBtn = document.getElementById('restart');

function clearAutoAdvance() {
  if (autoAdvanceTimer !== null) {
    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = null;
  }
}

function render() {
  const current = questions[index];

  quizBodyEl.hidden = false;
  resultSectionEl.hidden = true;
  scoreEl.textContent = '';

  progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
  questionEl.textContent = current.text;
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  answered = false;

  nextBtn.textContent = index === questions.length - 1 ? 'Show Score' : 'Next';

  answersEl.replaceChildren();
  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.textContent = choice;
    button.addEventListener('click', () => handleAnswer(choiceIndex, button));
    answersEl.append(button);
  });
}

function handleAnswer(choiceIndex, selectedButton) {
  // Prevent counting more than one answer for the same question
  if (answered || quizFinished) {
    return;
  }
  answered = true;

  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  const answerButtons = answersEl.querySelectorAll('.answer-btn');

  answerButtons.forEach((button, btnIndex) => {
    button.disabled = true;
    if (btnIndex === current.answer && !isCorrect) {
      button.classList.add('is-correct');
    } else if (button !== selectedButton) {
      button.classList.add('is-muted');
    }
  });

  if (isCorrect) {
    score += 1;
    selectedButton.classList.add('is-correct');
    feedbackEl.textContent = 'Correct!';
    feedbackEl.className = 'feedback is-correct';
  } else {
    selectedButton.classList.add('is-incorrect');
    feedbackEl.textContent = `Incorrect. The correct answer is ${current.choices[current.answer]}.`;
    feedbackEl.className = 'feedback is-incorrect';
  }

  clearAutoAdvance();
  autoAdvanceTimer = setTimeout(advanceQuiz, AUTO_ADVANCE_DELAY_MS);
}

function showResult() {
  clearAutoAdvance();
  quizFinished = true;

  quizBodyEl.hidden = true;
  resultSectionEl.hidden = false;
  scoreEl.textContent = `Final score: ${score}/${questions.length}`;

  if (score === questions.length) {
    resultMessageEl.textContent = 'Great job! You answered every question correctly.';
  } else if (score > 0) {
    resultMessageEl.textContent = 'Good effort! Click Restart Quiz to try again.';
  } else {
    resultMessageEl.textContent = 'Keep practicing! Click Restart Quiz to try again.';
  }
}

function advanceQuiz() {
  clearAutoAdvance();
  if (quizFinished) {
    return;
  }

  if (!answered) {
    feedbackEl.textContent = 'Please select an answer first.';
    feedbackEl.className = 'feedback is-warning';
    return;
  }

  index += 1;
  if (index < questions.length) {
    render();
  } else {
    showResult();
  }
}

function restartQuiz() {
  clearAutoAdvance();
  index = 0;
  score = 0;
  answered = false;
  quizFinished = false;
  render();
}

nextBtn.addEventListener('click', advanceQuiz);
restartBtn.addEventListener('click', restartQuiz);

render();