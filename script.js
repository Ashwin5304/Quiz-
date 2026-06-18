const questionBank = [
  {
    category: "Science",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars"
  },
  {
    category: "History",
    question: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],
    answer: "George Washington"
  },
  {
    category: "Geography",
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: "Pacific Ocean"
  },
  {
    category: "Math",
    question: "What is 12 multiplied by 8?",
    options: ["86", "96", "104", "108"],
    answer: "96"
  },
  {
    category: "Technology",
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Machine Learning", "Home Tool Markup Link", "Hyperlink Text Machine Logic"],
    answer: "Hyper Text Markup Language"
  },
  {
    category: "Sports",
    question: "How many players are on the field for one soccer team during normal play?",
    options: ["9", "10", "11", "12"],
    answer: "11"
  },
  {
    category: "General Knowledge",
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon dioxide"
  },
  {
    category: "Literature",
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    answer: "William Shakespeare"
  },
  {
    category: "Science",
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Au", "Gd", "Go"],
    answer: "Au"
  },
  {
    category: "Geography",
    question: "Which country has the city of Kyoto?",
    options: ["China", "Japan", "South Korea", "Thailand"],
    answer: "Japan"
  },
  {
    category: "Math",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: "12"
  },
  {
    category: "Technology",
    question: "Which language is mainly used to style web pages?",
    options: ["HTML", "CSS", "SQL", "Python"],
    answer: "CSS"
  },
  {
    category: "Current Affairs",
    question: "What organization is known by the abbreviation UN?",
    options: ["United Nations", "Universal Network", "Union Navy", "Urban Nation"],
    answer: "United Nations"
  },
  {
    category: "Science",
    question: "What part of the human body pumps blood?",
    options: ["Lungs", "Brain", "Heart", "Liver"],
    answer: "Heart"
  },
  {
    category: "General Knowledge",
    question: "How many days are there in a leap year?",
    options: ["364", "365", "366", "367"],
    answer: "366"
  },
  {
    category: "History",
    question: "The pyramids of Giza are located in which country?",
    options: ["Mexico", "Egypt", "Greece", "Peru"],
    answer: "Egypt"
  },
  {
    category: "Science",
    question: "Which force pulls objects toward Earth?",
    options: ["Friction", "Magnetism", "Gravity", "Electricity"],
    answer: "Gravity"
  },
  {
    category: "Technology",
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Power Utility", "Core Program Usage", "Central Print Unit"],
    answer: "Central Processing Unit"
  },
  {
    category: "Geography",
    question: "What is the capital city of France?",
    options: ["Rome", "Madrid", "Paris", "Berlin"],
    answer: "Paris"
  },
  {
    category: "Sports",
    question: "In cricket, how many balls are bowled in one legal over?",
    options: ["4", "5", "6", "8"],
    answer: "6"
  },
  {
    category: "Math",
    question: "If a triangle has angles 60, 60, and 60 degrees, what type is it?",
    options: ["Right triangle", "Equilateral triangle", "Scalene triangle", "Obtuse triangle"],
    answer: "Equilateral triangle"
  },
  {
    category: "Science",
    question: "Water freezes at what temperature on the Celsius scale?",
    options: ["0°C", "10°C", "32°C", "100°C"],
    answer: "0°C"
  },
  {
    category: "Literature",
    question: "Which word means the opposite of 'ancient'?",
    options: ["Old", "Modern", "Historic", "Past"],
    answer: "Modern"
  },
  {
    category: "General Knowledge",
    question: "Which instrument is used to measure temperature?",
    options: ["Barometer", "Thermometer", "Speedometer", "Compass"],
    answer: "Thermometer"
  },
  {
    category: "Technology",
    question: "Which of these is a JavaScript framework/library?",
    options: ["React", "MySQL", "Photoshop", "Linux"],
    answer: "React"
  },
  {
    category: "Geography",
    question: "Which continent is Australia part of?",
    options: ["Europe", "Asia", "Oceania", "Africa"],
    answer: "Oceania"
  },
  {
    category: "History",
    question: "Who is known for discovering gravity after observing a falling apple?",
    options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"],
    answer: "Isaac Newton"
  },
  {
    category: "Science",
    question: "Which organ is mainly responsible for breathing?",
    options: ["Heart", "Kidney", "Lungs", "Stomach"],
    answer: "Lungs"
  },
  {
    category: "Math",
    question: "What is 25 percent of 200?",
    options: ["25", "40", "50", "75"],
    answer: "50"
  },
  {
    category: "General Knowledge",
    question: "Which color is made by mixing blue and yellow?",
    options: ["Green", "Purple", "Orange", "Pink"],
    answer: "Green"
  },
  {
    category: "Technology",
    question: "What is the main purpose of a web browser?",
    options: ["Edit videos", "Open websites", "Charge a battery", "Print money"],
    answer: "Open websites"
  },
  {
    category: "Sports",
    question: "Which sport uses the terms love, deuce, and ace?",
    options: ["Tennis", "Basketball", "Hockey", "Boxing"],
    answer: "Tennis"
  },
  {
    category: "Science",
    question: "Which vitamin is commonly produced when skin is exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    answer: "Vitamin D"
  },
  {
    category: "Geography",
    question: "Which is the longest river in the world?",
    options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
    answer: "Nile River"
  },
  {
    category: "Math",
    question: "What is 7 squared?",
    options: ["14", "42", "49", "56"],
    answer: "49"
  },
  {
    category: "History",
    question: "Which famous wall was located in Berlin?",
    options: ["Great Wall", "Berlin Wall", "Hadrian's Wall", "Western Wall"],
    answer: "Berlin Wall"
  },
  {
    category: "Technology",
    question: "What does URL stand for?",
    options: ["Uniform Resource Locator", "Universal Read Line", "User Record Link", "United Router Location"],
    answer: "Uniform Resource Locator"
  },
  {
    category: "General Knowledge",
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6"
  },
  {
    category: "Science",
    question: "Which state of matter has a fixed volume but no fixed shape?",
    options: ["Solid", "Liquid", "Gas", "Plasma"],
    answer: "Liquid"
  },
  {
    category: "Literature",
    question: "A person who writes poems is called a what?",
    options: ["Poet", "Pilot", "Painter", "Producer"],
    answer: "Poet"
  }
];

const totalQuestions = 15;
let quizQuestions = [];
let currentQuestionIndex = 0;
let selectedAnswers = [];
let score = 0;
let previousQuizQuestions = [];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreEl = document.getElementById("score");
const questionCountEl = document.getElementById("question-count");
const answeredCountEl = document.getElementById("answered-count");
const progressBar = document.getElementById("progress-bar");
const categoryEl = document.getElementById("category");
const questionTextEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const quitBtn = document.getElementById("quit-btn");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const newQuizBtn = document.getElementById("new-quiz-btn");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const correctTotal = document.getElementById("correct-total");
const accuracyEl = document.getElementById("accuracy");
const answerList = document.getElementById("answer-list");

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
}

function shuffleItems(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function createNewQuiz() {
  const availableQuestions = questionBank.filter((item) => !previousQuizQuestions.includes(item.question));
  const sourceQuestions = availableQuestions.length >= totalQuestions ? availableQuestions : questionBank;

  quizQuestions = shuffleItems(sourceQuestions).slice(0, totalQuestions).map((item) => ({
    ...item,
    options: shuffleItems(item.options)
  }));
  previousQuizQuestions = quizQuestions.map((item) => item.question);
  currentQuestionIndex = 0;
  selectedAnswers = Array(totalQuestions).fill(null);
  score = 0;
  updateScore();
  showScreen(quizScreen);
  renderQuestion();
}

function restartQuiz() {
  currentQuestionIndex = 0;
  selectedAnswers = Array(totalQuestions).fill(null);
  score = 0;
  updateScore();
  showScreen(quizScreen);
  renderQuestion();
}

function updateScore() {
  score = selectedAnswers.reduce((total, selected, index) => {
    if (selected === quizQuestions[index]?.answer) {
      return total + 1;
    }
    return total;
  }, 0);
  scoreEl.textContent = score;
}

function renderQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const answered = selectedAnswers.filter(Boolean).length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  questionCountEl.textContent = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
  answeredCountEl.textContent = `Answered ${answered}/${totalQuestions}`;
  progressBar.style.width = `${progress}%`;
  categoryEl.textContent = currentQuestion.category;
  questionTextEl.textContent = currentQuestion.question;
  prevBtn.disabled = currentQuestionIndex === 0;
  nextBtn.textContent = currentQuestionIndex === totalQuestions - 1 ? "Finish" : "Next";
  optionsEl.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const optionBtn = document.createElement("button");
    optionBtn.className = "option";
    optionBtn.type = "button";
    optionBtn.textContent = option;

    if (selectedAnswers[currentQuestionIndex] === option) {
      optionBtn.classList.add("selected");
    }

    optionBtn.addEventListener("click", () => {
      selectedAnswers[currentQuestionIndex] = option;
      updateScore();
      renderQuestion();
    });

    optionsEl.appendChild(optionBtn);
  });
}

function showResults(isQuit = false) {
  updateScore();
  const accuracy = Math.round((score / totalQuestions) * 100);

  if (isQuit) {
    resultTitle.textContent = "Quiz ended early";
    resultMessage.textContent = `You scored ${score} out of ${totalQuestions} before quitting.`;
  } else if (score >= 12) {
    resultTitle.textContent = "Excellent performance!";
    resultMessage.textContent = `You scored ${score} out of ${totalQuestions}. Championship energy.`;
  } else if (score >= 8) {
    resultTitle.textContent = "Nice work!";
    resultMessage.textContent = `You scored ${score} out of ${totalQuestions}. A little practice and you are right there.`;
  } else {
    resultTitle.textContent = "Good try!";
    resultMessage.textContent = `You scored ${score} out of ${totalQuestions}. Start a new quiz and climb higher.`;
  }

  correctTotal.textContent = score;
  accuracyEl.textContent = `${accuracy}%`;
  renderAnswerReview();
  showScreen(resultScreen);
}

function renderAnswerReview() {
  answerList.innerHTML = "";

  quizQuestions.forEach((item, index) => {
    const selected = selectedAnswers[index];
    const isCorrect = selected === item.answer;
    const answerCard = document.createElement("div");
    answerCard.className = `answer-card ${isCorrect ? "correct" : ""}`;

    const questionTitle = document.createElement("h4");
    questionTitle.textContent = `${index + 1}. ${item.question}`;

    const yourAnswer = document.createElement("p");
    const selectedText = selected || "Not answered";
    yourAnswer.innerHTML = `Your answer: <strong class="${isCorrect ? "correct-text" : "wrong-text"}">${selectedText}</strong>`;

    const correctAnswer = document.createElement("p");
    correctAnswer.innerHTML = `Correct answer: <strong class="correct-text">${item.answer}</strong>`;

    answerCard.append(questionTitle, yourAnswer, correctAnswer);
    answerList.appendChild(answerCard);
  });
}

startBtn.addEventListener("click", createNewQuiz);
newQuizBtn.addEventListener("click", createNewQuiz);
restartBtn.addEventListener("click", restartQuiz);
quitBtn.addEventListener("click", () => showResults(true));

prevBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex === totalQuestions - 1) {
    showResults();
    return;
  }

  currentQuestionIndex += 1;
  renderQuestion();
});
