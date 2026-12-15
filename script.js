
const questions = [
  {
    question: "Ի՞նչ նպատակով են օգտագործվում աղյուսակները։",
    options: [
      "Միայն նկարներ նկարելու համար",
      "Տվյալները համակարգված ներկայացնելու համար",
      "Միայն երաժշտություն լսելու համար",
      "Տեսանյութեր դիտելու համար"
    ],
    answer: 1,
    explanation: "Աղյուսակները տվյալները ներկայացնում են համակարգված և հասկանալի ձևով։"
  },
  {
    question: "Ինչի՞ց է կազմված աղյուսակը։",
    options: [
      "Տողերից և սյունակներից",
      "Միայն նկարներից",
      "Միայն թվերից",
      "Էջերից և տեսանյութերից"
    ],
    answer: 0,
    explanation: "Աղյուսակը կազմված է տողերից և սյունակներից։"
  },
  {
    question: "Ինչպե՞ս է կոչվում տողի և սյունակի հատման տեղը։",
    options: [
      "Ֆայլ",
      "Թղթապանակ",
      "Բջիջ",
      "Ծրագիր"
    ],
    answer: 2,
    explanation: "Տողի և սյունակի հատման տեղը կոչվում է բջիջ։"
  },
  {
    question: "Ո՞րն է B սյունակի և 3-րդ տողի հատման բջջի հասցեն։",
    options: [
      "3B",
      "B3",
      "BB3",
      "B"
    ],
    answer: 1,
    explanation: "Բջջի հասցեն կազմվում է սյունակի տառից և տողի համարից՝ B3։"
  },
  {
    question: "Ի՞նչ նշանով է սկսվում էլեկտրոնային աղյուսակի բանաձևը։",
    options: [
      "+",
      "-",
      "=",
      "*"
    ],
    answer: 2,
    explanation: "Էլեկտրոնային աղյուսակում բանաձևը սկսվում է հավասարության նշանով։"
  },
  {
    question: "Ո՞ր բանաձևով կարելի է գումարել A1 և B1 բջիջների արժեքները։",
    options: [
      "A1+B1",
      "=A1+B1",
      "A1:B1",
      "=A1-B1"
    ],
    answer: 1,
    explanation: "Ճիշտ բանաձևն է՝ =A1+B1։"
  },
  {
    question: "Ո՞ր նշանն է օգտագործվում բազմապատկման համար։",
    options: [
      "/",
      "+",
      "*",
      "-"
    ],
    answer: 2,
    explanation: "Բազմապատկման համար օգտագործվում է * նշանը։"
  },
  {
    question: "Եթե A1=10, B1=5, ապա որքա՞ն է =A1-B1 արդյունքը։",
    options: [
      "15",
      "5",
      "50",
      "2"
    ],
    answer: 1,
    explanation: "10 - 5 = 5։"
  },
  {
    question: "Ի՞նչ է տեղի ունենում, երբ փոխվում են բանաձևում օգտագործվող բջիջների տվյալները։",
    options: [
      "Աղյուսակը ջնջվում է",
      "Բանաձևը դադարում է աշխատել",
      "Հաշվարկի արդյունքը կարող է ինքնաբերաբար թարմանալ",
      "Ծրագիրը փակվում է"
    ],
    answer: 2,
    explanation: "Էլեկտրոնային աղյուսակը կարող է ինքնաբերաբար վերահաշվարկել արդյունքը։"
  },
  {
    question: "Ո՞րն է էլեկտրոնային աղյուսակների առավելությունը։",
    options: [
      "Հաշվարկները կարելի է կատարել բանաձևերով և արագ փոփոխել",
      "Դրանք հնարավոր չէ խմբագրել",
      "Դրանք չեն պահպանում տվյալները",
      "Դրանք աշխատում են միայն նկարների հետ"
    ],
    answer: 0,
    explanation: "Էլեկտրոնային աղյուսակները հեշտացնում են տվյալների մշակումը և հաշվարկները։"
  }
];

const quizContainer = document.getElementById("quizContainer");
const checkBtn = document.getElementById("checkBtn");
const printBtn = document.getElementById("printBtn");
const resetBtn = document.getElementById("resetBtn");

let checked = false;
let timerSeconds = 45 * 60;
let timerInterval;

const practicalCorrectAnswers = {
  p1: "բջիջ",
  p2: "B4",
  p3: "20"
};

// Հարցերի ցուցադրում
function renderQuestions() {
  quizContainer.innerHTML = "";

  questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const optionsHTML = q.options.map((option, i) => `
      <label class="option" data-question="${index}" data-option="${i}">
        <input
          type="radio"
          name="question${index}"
          value="${i}"
        >
        <span>${String.fromCharCode(65 + i)}. ${option}</span>
      </label>
    `).join("");

    card.innerHTML = `
      <div class="question-number">ՀԱՐՑ ${index + 1} / ${questions.length}</div>
      <h3>${q.question}</h3>
      <div class="options">${optionsHTML}</div>
      <div class="feedback" id="feedback${index}"></div>
    `;

    quizContainer.appendChild(card);
  });
}

renderQuestions();

// Ընթացքի ցուցադրում
function updateProgress() {
  const quizAnswered = questions.filter((q, i) =>
    document.querySelector(`input[name="question${i}"]:checked`)
  ).length;

  let practicalAnswered = 0;

  if (document.querySelector('input[name="p1"]:checked')) practicalAnswered++;
  if (document.getElementById("p2").value.trim()) practicalAnswered++;
  if (document.getElementById("p3").value.trim()) practicalAnswered++;

  const p4Values = ["notebooks", "pens", "totalCost"];
  if (p4Values.every(id => document.getElementById(id).value.trim() !== "")) {
    practicalAnswered++;
  }

  const totalTasks = questions.length + 4;
  const completed = quizAnswered + practicalAnswered;
  const percent = Math.round((completed / totalTasks) * 100);

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").textContent = percent + "%";
}

document.addEventListener("change", updateProgress);
document.addEventListener("input", updateProgress);

// Ժամաչափ
function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      document.getElementById("timer").textContent = "00:00";
      document.getElementById("resultMessage").textContent =
        "Ժամանակն ավարտվել է։ Կարող ես ստուգել լրացված պատասխանները։";
      return;
    }

    timerSeconds--;

    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    document.getElementById("timer").textContent =
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0");
  }, 1000);
}

startTimer();

// Ընտրված պատասխանի ստացում
function getSelectedAnswer(index) {
  const selected = document.querySelector(
    `input[name="question${index}"]:checked`
  );

  return selected ? Number(selected.value) : null;
}

// Թեստի ստուգում
function checkQuiz() {
  let score = 0;
  const details = [];

  questions.forEach((q, index) => {
    const selected = getSelectedAnswer(index);
    const feedback = document.getElementById(`feedback${index}`);
    const options = document.querySelectorAll(
      `.option[data-question="${index}"]`
    );

    options.forEach((option, optionIndex) => {
      option.classList.remove("correct-answer", "wrong-answer");

      if (optionIndex === q.answer) {
        option.classList.add("correct-answer");
      }

      if (optionIndex === selected && selected !== q.answer) {
        option.classList.add("wrong-answer");
      }
    });

    let selectedText = "Պատասխան չի ընտրվել";
    if (selected !== null) {
      selectedText = q.options[selected];
    }

    const correctText = q.options[q.answer];

    if (selected === q.answer) {
      score++;
      feedback.textContent = "✓ Ճիշտ է։ " + q.explanation;
      feedback.className = "feedback good";
    } else {
      feedback.textContent =
        "✗ Սխալ է։ Ճիշտ պատասխան՝ " + correctText + ". " + q.explanation;
      feedback.className = "feedback bad";
    }

    details.push({
      title: `Հարց ${index + 1}. ${q.question}`,
      selected: selectedText,
      correct: correctText,
      isCorrect: selected === q.answer
    });
  });

  return { score, details };
}

// Գործնական առաջադրանքների ստուգում
function checkPractical() {
  let score = 0;
  const details = [];

  // Առաջադրանք 1
  const p1 = document.querySelector('input[name="p1"]:checked');
  const p1Value = p1 ? p1.value : "Պատասխան չի ընտրվել";
  const p1Correct = p1 && p1.value === practicalCorrectAnswers.p1;

  if (p1Correct) score++;

  details.push({
    title: "Առաջադրանք 1․ Տողի և սյունակի հատման տեղը",
    selected: p1Value,
    correct: "Բջիջ",
    isCorrect: Boolean(p1Correct)
  });

  // Առաջադրանք 2
  const p2 = document.getElementById("p2").value.trim().toUpperCase();
  const p2Correct = p2 === "B4";

  if (p2Correct) score++;

  details.push({
    title: "Առաջադրանք 2․ Բջջի հասցեն",
    selected: p2 || "Պատասխան չի լրացվել",
    correct: "B4",
    isCorrect: p2Correct
  });

  // Առաջադրանք 3
  const p3 = document.getElementById("p3").value.trim();
  const p3Correct = p3 !== "" && Number(p3) === 20;

  if (p3Correct) score++;

  details.push({
    title: "Առաջադրանք 3․ =A1+B1 բանաձևի արդյունքը",
    selected: p3 || "Պատասխան չի լրացվել",
    correct: "20",
    isCorrect: p3Correct
  });

  // Առաջադրանք 4
  const notebooks = document.getElementById("notebooks").value.trim();
  const pens = document.getElementById("pens").value.trim();
  const totalCost = document.getElementById("totalCost").value.trim();

  const notebooksCorrect = notebooks !== "" && Number(notebooks) === 750;
  const pensCorrect = pens !== "" && Number(pens) === 300;
  const totalCorrect = totalCost !== "" && Number(totalCost) === 1050;

  const p4Correct = notebooksCorrect && pensCorrect && totalCorrect;

  if (p4Correct) score++;

  details.push({
    title: "Առաջադրանք 4․ Գնումների հաշվարկ",
    selected:
      `Տետրեր՝ ${notebooks || "չի լրացվել"} դրամ, ` +
      `գրիչներ՝ ${pens || "չի լրացվել"} դրամ, ` +
      `ընդհանուր՝ ${totalCost || "չի լրացվել"} դրամ`,
    correct: "Տետրեր՝ 750 դրամ, գրիչներ՝ 300 դրամ, ընդհանուր՝ 1050 դրամ",
    isCorrect: p4Correct
  });

  return { score, details };
}

// Արդյունքների ցուցադրում
function showResults(quiz, practical) {
  const total = quiz.score + practical.score;

  document.getElementById("quizResult").textContent =
    `${quiz.score} / 10`;

  document.getElementById("practicalResult").textContent =
    `${practical.score} / 4`;

  document.getElementById("totalResult").textContent =
    `${total} / 14`;

  let message = "";

  if (total >= 13) {
    message = "Գերազանց աշխատանք։ Դու շատ լավ ես յուրացրել թեման։ 🌟";
  } else if (total >= 10) {
    message = "Շատ լավ արդյունք։ Շարունակի՛ր զարգացնել հմտություններդ։ 👏";
  } else if (total >= 7) {
    message = "Լավ աշխատանք։ Կրկնի՛ր թեմայի այն հատվածները, որոնք դժվարացան։ 👍";
  } else {
    message = "Փորձի՛ր կրկին։ Վերանայի՛ր դասանյութը և կատարի՛ր առաջադրանքները։ 💪";
  }

  document.getElementById("resultMessage").textContent = message;

  const allDetails = [...quiz.details, ...practical.details];

  const detailsHTML = allDetails.map(item => `
    <div class="answer-row">
      <strong>${item.title}</strong><br>
      Սովորողի պատասխան՝ ${item.selected}<br>
      Ճիշտ պատասխան՝ ${item.correct}<br>
      <strong>${item.isCorrect ? "✓ Ճիշտ պատասխան" : "✗ Սխալ պատասխան"}</strong>
    </div>
  `).join("");

  document.getElementById("answerDetails").innerHTML = `
    <h3>Պատասխանների մանրամասն ստուգում</h3>
    ${detailsHTML}
  `;

  checked = true;
  printBtn.disabled = false;
  checkBtn.disabled = true;

  clearInterval(timerInterval);
}

// Ստուգել կոճակ
checkBtn.addEventListener("click", () => {
  if (checked) return;

  const quiz = checkQuiz();
  const practical = checkPractical();

  showResults(quiz, practical);

  document.getElementById("resultMessage").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

// Տպել կոճակ
printBtn.addEventListener("click", () => {
  if (!checked) return;

  const name = document.getElementById("studentName").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();

  if (!name || !studentClass) {
    alert("Խնդրում եմ լրացնել սովորողի անունը և դասարանը՝ տպելուց առաջ։");
    return;
  }

  window.print();
});

// Սկսել նորից
resetBtn.addEventListener("click", () => {
  const confirmReset = confirm(
    "Ցանկանո՞ւմ ես մաքրել բոլոր պատասխանները և սկսել նորից։"
  );

  if (!confirmReset) return;

  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.checked = false;
  });

  document.querySelectorAll(".task-input, .calculation-box input").forEach(input => {
    input.value = "";
  });

  document.querySelectorAll(".reflection").forEach(input => {
    input.checked = false;
  });

  document.getElementById("studentName").value = "";
  document.getElementById("studentClass").value = "";
  document.getElementById("workDate").value = "";
  document.getElementById("studentComment").value = "";

  document.getElementById("quizResult").textContent = "— / 10";
  document.getElementById("practicalResult").textContent = "— / 4";
  document.getElementById("totalResult").textContent = "— / 14";

  document.getElementById("resultMessage").textContent =
    "Ավարտի՛ր առաջադրանքները և սեղմի՛ր «Ստուգել աշխատանքը» կոճակը։";

  document.getElementById("answerDetails").innerHTML = "";

  document.querySelectorAll(".feedback").forEach(item => {
    item.textContent = "";
    item.className = "feedback";
  });

  document.querySelectorAll(".option").forEach(option => {
    option.classList.remove("correct-answer", "wrong-answer");
  });

  checked = false;
  checkBtn.disabled = false;
  printBtn.disabled = true;

  timerSeconds = 45 * 60;
  document.getElementById("timer").textContent = "45:00";

  updateProgress();
  startTimer();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Ամսաթվի ավտոմատ լրացում
document.getElementById("workDate").value =
  new Date().toISOString().slice(0, 10);

updateProgress();
