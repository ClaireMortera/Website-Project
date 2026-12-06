const quizForm = document.getElementById("quizForm");
const resultBox = document.getElementById("quizResult");
const answeredCount = document.getElementById("answeredCount");
const totalQuestions = 8;
const correctAnswers = { q1: "b", q2: "a", q3: "c", q4: "b", q5: "a", q6: "c", q7: "b", q8: "a" };

function updateAnsweredCount() {
  let answered = 0;
  for (let i = 1; i <= totalQuestions; i++) {
    if (quizForm.querySelector(`input[name="q${i}"]:checked`)) answered++;
  }
  answeredCount.textContent = answered;
}

quizForm.addEventListener("change", updateAnsweredCount);

quizForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let score = 0;
  let unanswered = 0;

  for (let i = 1; i <= totalQuestions; i++) {
    const questionName = `q${i}`;
    const selected = quizForm.querySelector(`input[name="${questionName}"]:checked`);
    const question = quizForm.querySelector(`fieldset[name="${questionName}"]`) || quizForm.querySelectorAll(".quiz-question")[i - 1];
    question.classList.remove("correct", "incorrect");

    if (!selected) {
      unanswered++;
      question.classList.add("incorrect");
    } else if (selected.value === correctAnswers[questionName]) {
      score++;
      question.classList.add("correct");
    } else {
      question.classList.add("incorrect");
    }
  }

  resultBox.classList.add("show");
  if (unanswered > 0) {
    resultBox.innerHTML = `You scored ${score} out of ${totalQuestions}. Please answer all questions and submit again.<small>${unanswered} question(s) are still unanswered. Green questions are correct; highlighted questions need review.</small>`;
  } else {
    let message = score === totalQuestions ? "Excellent! You got every answer correct." : score >= 6 ? "Great job! Review the highlighted questions to learn more." : "Keep learning! Review the healthy habits and try again.";
    resultBox.innerHTML = `Your score: ${score} / ${totalQuestions}<small>${message} Green questions are correct; highlighted questions need review.</small>`;
  }
  resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

quizForm.addEventListener("reset", function () {
  setTimeout(function () {
    updateAnsweredCount();
    resultBox.classList.remove("show");
    resultBox.textContent = "";
    quizForm.querySelectorAll(".quiz-question").forEach(question => question.classList.remove("correct", "incorrect"));
  }, 0);
});