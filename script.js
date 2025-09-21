const quizData = [
  {
    question: "Which language runs in a web browser?",
    a: "Java",
    b: "C",
    c: "Python",
    d: "JavaScript",
    correct: "d",
  },
  {
    question: "What does CSS stand for?",
    a: "Central Style Sheets",
    b: "Cascading Style Sheets",
    c: "Computer Style Sheets",
    d: "Creative Style Sheets",
    correct: "b",
  },
  {
    question: "What year was JavaScript launched?",
    a: "1996",
    b: "1995",
    c: "1994",
    d: "None of the above",
    correct: "b",
  }
];

const quiz = document.getElementById("quiz");
const answerEls = document.querySelectorAll(".answer");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");
let currentQuiz = 0;
let score = 0;
let answered = false;
loadQuiz();
submitBtn.disabled = true; 
// submit button will be enabled only when an answer is selected
answerEls.forEach(answerEl => {
  answerEl.addEventListener('change', () => {
    submitBtn.disabled = false;
  });
});

function loadQuiz() {
  deselectAnswers();
  answered = false;
  submitBtn.disabled = true;
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = `Q${currentQuiz + 1}. ${currentQuizData.question}`;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
  clearFeedback();
  updateProgress();
}

function deselectAnswers() {
  answerEls.forEach(answerEl => answerEl.checked = false);
}
function getSelected() {
  let answer;
  answerEls.forEach(answerEl => {
    if(answerEl.checked) {
      answer = answerEl.id;
    }
  });
  return answer;
}

function showFeedback(isCorrect) {
  const feedback = document.createElement('p');
  feedback.style.fontWeight = 'bold';
  feedback.style.marginTop = '10px';
  feedback.style.color = isCorrect ? 'green' : 'red';
  feedback.innerText = isCorrect ? 'Correct!' : `Wrong! The correct answer was "${quizData[currentQuiz].correct.toUpperCase()}".`;
  quiz.querySelector('.quiz-header').appendChild(feedback);
}
function clearFeedback() {
  const feedback = quiz.querySelector('.quiz-header p');
  if(feedback) feedback.remove();
}

function updateProgress() {
  let progress = document.getElementById('progress');
  if(!progress) {
    progress = document.createElement('div');
    progress.id = 'progress';
    progress.style.marginBottom = '15px';
    progress.style.fontWeight = '600';
    quiz.insertBefore(progress, quiz.firstChild);
  }
  progress.innerText = `Question ${currentQuiz + 1} of ${quizData.length}`;
}

submitBtn.addEventListener("click", () => {
  if (answered) return; // prevent multiple clicks
  const answer = getSelected();
  if(answer) {
    answered = true;
    const isCorrect = answer === quizData[currentQuiz].correct;
    if(isCorrect) {
      score++;
    }
    showFeedback(isCorrect);
    submitBtn.disabled = true;
    // Waiting time before loading next question/results is 1.5 seconds 
    setTimeout(() => {
      currentQuiz++;
      if(currentQuiz < quizData.length) {
        loadQuiz();
      } else {
        showResults();
      }
    }, 1500);
  }
});

function showResults() {
  quiz.innerHTML = `
    <h2>You answered ${score} out of ${quizData.length} questions correctly.</h2>
    <button id="reload">Reload Quiz</button>
  `;
  const reloadBtn = document.getElementById('reload');
  reloadBtn.addEventListener('click', () => location.reload());
}