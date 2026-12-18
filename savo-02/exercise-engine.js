/* =====================================
   SAVO 0.2 — INTERACTIVE EXERCISE ENGINE
   ===================================== */

const SavoExerciseEngine = (() => {
  let questions = [];
  let currentIndex = 0;
  let score = 0;
  let answered = 0;
  let selectedAnswer = null;
  let locked = false;

  const app = () => document.getElementById("exerciseApp");

  function initialize(questionList) {
    questions = questionList;
    currentIndex = 0;
    score = 0;
    answered = 0;
    selectedAnswer = null;
    locked = false;

    if (!questions.length) {
      app().textContent = "No exercises available yet.";
      return;
    }

    render();
  }

  function render() {
    const question = questions[currentIndex];

    app().innerHTML = `
      <div class="savo-exercise">

        <div class="exercise-top">
          <span>EXERCISE ${currentIndex + 1} / ${questions.length}</span>
          <span>Score: ${score}</span>
        </div>

        <div class="exercise-progress">
          <div style="width:${(answered / questions.length) * 100}%"></div>
        </div>

        <p class="exercise-category">
          ${question.category}
        </p>

        <h2>${question.title}</h2>

        <p class="exercise-instruction">
          ${question.instruction}
        </p>

        <div class="exercise-explanation">
          <strong>LEARN</strong>
          <p>${question.explanation}</p>
        </div>

        <h3>${question.prompt}</h3>

        <div class="exercise-options">
          ${question.options.map((option, index) => `
            <button
              class="exercise-option"
              data-answer="${index}"
              type="button">
              ${option}
            </button>
          `).join("")}
        </div>

        <div id="exerciseFeedback"
             class="exercise-feedback"
             aria-live="polite">
        </div>

        <button
          id="submitAnswer"
          class="exercise-submit"
          type="button"
          disabled>
          Check my answer
        </button>

        <button
          id="nextExercise"
          class="exercise-next"
          type="button"
          hidden>
          ${currentIndex === questions.length - 1
            ? "See my results"
            : "Next exercise"}
        </button>

      </div>
    `;

    document.querySelectorAll(".exercise-option")
      .forEach(button => {
        button.addEventListener("click", () => {
          if (locked) return;

          document.querySelectorAll(".exercise-option")
            .forEach(item => item.classList.remove("selected"));

          button.classList.add("selected");

          selectedAnswer = Number(button.dataset.answer);

          document.getElementById("submitAnswer").disabled = false;
        });
      });

    document.getElementById("submitAnswer")
      .addEventListener("click", checkAnswer);

    document.getElementById("nextExercise")
      .addEventListener("click", next);
  }

  function checkAnswer() {
    if (locked || selectedAnswer === null) return;

    locked = true;
    answered++;

    const question = questions[currentIndex];
    const correct = selectedAnswer === question.correct;

    if (correct) score++;

    const options = document.querySelectorAll(".exercise-option");

    options.forEach((button, index) => {
      button.disabled = true;

      if (index === question.correct) {
        button.classList.add("correct");
      } else if (index === selectedAnswer) {
        button.classList.add("incorrect");
      }
    });

    const feedback = document.getElementById("exerciseFeedback");

    feedback.innerHTML = `
      <div class="feedback-animation ${correct ? "success" : "error"}">
        <div class="feedback-icon">
          ${correct ? "✓" : "✕"}
        </div>
        <h3>${correct ? "Excellent!" : "Keep learning!"}</h3>
        <p>${correct
          ? "Your answer is correct."
          : "That answer is not correct yet."}</p>
        <p>${question.feedback}</p>
        <p><strong>Explanation:</strong> ${question.explanation}</p>
      </div>
    `;

    document.getElementById("submitAnswer").hidden = true;
    document.getElementById("nextExercise").hidden = false;

    renderProgress();
  }

  function renderProgress() {
    const progress = document.querySelector(".exercise-progress div");

    if (progress) {
      progress.style.width =
        `${(answered / questions.length) * 100}%`;
    }
  }

  function next() {
    if (!locked) return;

    if (currentIndex < questions.length - 1) {
      currentIndex++;
      selectedAnswer = null;
      locked = false;
      render();
    } else {
      showResults();
    }
  }

  function showResults() {
    const percentage = Math.round(
      (score / questions.length) * 100
    );

    app().innerHTML = `
      <div class="exercise-results">
        <div class="result-animation">🏆</div>
        <p>LESSON COMPLETED</p>
        <h2>Your results</h2>
        <div class="result-score">${percentage}%</div>
        <h3>${score} / ${questions.length} correct answers</h3>
        <p>You completed this exercise session. Keep practising!</p>
        <button id="restartExercises" class="exercise-submit">
          Try again
        </button>
      </div>
    `;

    document.getElementById("restartExercises")
      .addEventListener("click", () => initialize(questions));
  }

  return { initialize };
})();
      
