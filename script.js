
// 1. Store all 30 quiz questions

const questions = [

    // Question 1
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    // Question 2
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: 1
    },

    // Question 3
    {
        question: "Which language adds interactivity to websites?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },

    // Question 4
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<p>", "<div>", "<h1>", "<a>"],
        answer: 3
    },

    // Question 5
    {
        question: "Which CSS property changes text color?",
        options: [
            "color",
            "background-color",
            "font-size",
            "text-align"
        ],
        answer: 0
    },

    // Question 6
    {
        question: "Which keyword declares a block-scoped variable in JavaScript?",
        options: ["print", "let", "def", "int"],
        answer: 1
    },

    // Question 7
    {
        question: "Which HTML tag is used to display an image?",
        options: ["<image>", "<picture>", "<img>", "<src>"],
        answer: 2
    },

    // Question 8
    {
        question: "Which CSS property changes the size of text?",
        options: ["color", "padding", "margin", "font-size"],
        answer: 3
    },

    // Question 9
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Method",
            "Digital Output Model",
            "Document Order Method"
        ],
        answer: 0
    },

    // Question 10
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["#", "//", "<!--", "**"],
        answer: 1
    },

    // Question 11
    {
        question: "Which HTML tag is used to create a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<span>"],
        answer: 1
    },

    // Question 12
    {
        question: "Which HTML tag creates an ordered list?",
        options: ["<ul>", "<li>", "<ol>", "<list>"],
        answer: 2
    },

    // Question 13
    {
        question: "Which HTML attribute specifies the URL of a hyperlink?",
        options: ["src", "alt", "class", "href"],
        answer: 3
    },

    // Question 14
    {
        question: "Which HTML tag is used to insert a line break?",
        options: ["<br>", "<hr>", "<break>", "<lb>"],
        answer: 0
    },

    // Question 15
    {
        question: "Which HTML tag is used to create a table row?",
        options: ["<td>", "<tr>", "<th>", "<table>"],
        answer: 1
    },

    // Question 16
    {
        question: "Which HTML attribute uniquely identifies an element?",
        options: ["class", "style", "id", "src"],
        answer: 2
    },

    // Question 17
    {
        question: "Which CSS property changes the background color?",
        options: [
            "color",
            "font-color",
            "background-style",
            "background-color"
        ],
        answer: 3
    },

    // Question 18
    {
        question: "Which CSS property adds space inside an element's border?",
        options: ["padding", "margin", "width", "height"],
        answer: 0
    },

    // Question 19
    {
        question: "Which CSS property adds space outside an element's border?",
        options: ["padding", "margin", "border", "display"],
        answer: 1
    },

    // Question 20
    {
        question: "Which CSS property creates rounded corners?",
        options: [
            "border-width",
            "border-style",
            "border-radius",
            "border-color"
        ],
        answer: 2
    },

    // Question 21
    {
        question: "Which CSS property is used to make text bold?",
        options: [
            "font-size",
            "text-align",
            "font-style",
            "font-weight"
        ],
        answer: 3
    },

    // Question 22
    {
        question: "Which CSS declaration enables Flexbox?",
        options: [
            "display: flex",
            "display: block",
            "display: inline",
            "display: none"
        ],
        answer: 0
    },

    // Question 23
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "@"],
        answer: 1
    },

    // Question 24
    {
        question: "Which JavaScript method displays a message in the console?",
        options: [
            "print()",
            "display()",
            "console.log()",
            "write.log()"
        ],
        answer: 2
    },

    // Question 25
    {
        question: "Which keyword declares a variable that cannot be reassigned?",
        options: ["var", "let", "static", "const"],
        answer: 3
    },

    // Question 26
    {
        question: "Which brackets are used to create a JavaScript array?",
        options: ["[]", "{}", "()", "<>"],
        answer: 0
    },

    // Question 27
    {
        question: "Which operator checks strict equality in JavaScript?",
        options: ["=", "===", "!=", "+"],
        answer: 1
    },

    // Question 28
    {
        question: "Which JavaScript method adds an element to the end of an array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        answer: 2
    },

    // Question 29
    {
        question: "Which JavaScript property returns the number of elements in an array?",
        options: ["size", "count", "total", "length"],
        answer: 3
    },

    // Question 30
    {
        question: "Which JavaScript method accesses an HTML element using its ID?",
        options: [
            "getElementById()",
            "getElementsByClassName()",
            "querySelectorAll()",
            "getElementsByTagName()"
        ],
        answer: 0
    }
];


// 2. Initialize quiz variables

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;


// 3. Access HTML elements

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const progress = document.getElementById("progress");


// Display total questions dynamically

document.getElementById("total-questions").textContent =
    "Total Questions: " + questions.length;


// 4. Start Quiz functionality

function startQuiz() {

    // Reset quiz variables
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;

    // Manage screens
    startScreen.hidden = true;
    resultScreen.hidden = true;
    quizScreen.hidden = false;

    // Display first question
    displayQuestion();
}


// 5. Display questions and options

function displayQuestion() {

    const currentQuestion = questions[currentQuestionIndex];

    // Display question number
    questionNumber.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + questions.length;

    // Display question
    questionText.textContent = currentQuestion.question;

    // Display all four options
    for (let i = 0; i < optionButtons.length; i++) {

        optionButtons[i].textContent =
            currentQuestion.options[i];

        optionButtons[i].classList.remove("selected");
    }

    // Reset selected answer
    selectedAnswer = null;

    // Disable Next button
    nextBtn.disabled = true;

    // Update progress bar
    progress.style.width =
        ((currentQuestionIndex + 1) / questions.length) * 100 + "%";

    // Change button text for last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = "Submit Quiz";
    } else {
        nextBtn.textContent = "Next Question";
    }
}


// 6. Answer selection functionality

function selectAnswer(index) {

    // Store selected answer
    selectedAnswer = index;

    // Remove previous selection
    for (let i = 0; i < optionButtons.length; i++) {
        optionButtons[i].classList.remove("selected");
    }

    // Highlight selected answer
    optionButtons[index].classList.add("selected");

    // Enable Next button
    nextBtn.disabled = false;
}


// 7. Next Question and score calculation

function nextQuestion() {

    // Check whether an answer is selected
    if (selectedAnswer === null) {
        return;
    }

    // Check whether the answer is correct
    if (selectedAnswer === questions[currentQuestionIndex].answer) {
        score++;
    }

    // Move to next question
    currentQuestionIndex++;

    // Check whether more questions are available
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}


// 8. Display final results

function showResult() {

    // Hide quiz screen
    quizScreen.hidden = true;

    // Display result screen
    resultScreen.hidden = false;

    // Calculate results
    const totalQuestions = questions.length;
    const correctAnswers = score;
    const wrongAnswers = totalQuestions - score;
    const percentage = (score / totalQuestions) * 100;

    // Display score
    document.getElementById("score").textContent =
        "Your Score: " + score + "/" + totalQuestions;

    // Display percentage
    document.getElementById("percentage").textContent =
        "Percentage: " + percentage.toFixed(2) + "%";

    // Display correct answers
    document.getElementById("correct-answers").textContent =
        "Correct Answers: " + correctAnswers;

    // Display wrong answers
    document.getElementById("wrong-answers").textContent =
        "Wrong Answers: " + wrongAnswers;

    selectedAnswer = null;
    nextBtn.disabled = true;
}


// 9. Restart Quiz functionality

function restartQuiz() {
    startQuiz();
}


// 10. Event listeners

// Start Quiz button
startBtn.addEventListener("click", startQuiz);

// Answer option buttons
for (let i = 0; i < optionButtons.length; i++) {

    optionButtons[i].addEventListener("click", function () {
        selectAnswer(i);
    });
}

// Next Question button
nextBtn.addEventListener("click", nextQuestion);

// Restart Quiz button
restartBtn.addEventListener("click", restartQuiz);
