// =====================================
// QUIZ QUESTIONS
// =====================================

const questions = [
    {
        question: "តើអាតូមជាអ្វី? ហើយបង្កើតឡើងដោយភាគល្អិតអ្វីខ្លះ?",
        answers: [
            { text: "អាតូមគឺជាអង្គធាតុធំធេងមើលឃើញដោយភ្នែកទទេ", correct: false },
            { text: "អាតូមគឺជាភាគល្អិតតូចបំផុតនៃធាតុមួយ។ អេឡិចត្រុង ប្រូតុង និងណឺត្រុង", correct: true },
            { text: "អាតូមមិនមានផ្ទុកអេឡិចត្រុង ប្រូតុង ឬណឺត្រុងនោះទេ", correct: false },
            { text: "ធាតុគីមីគឺជាផ្នែកតូចបំផុតដែលបង្កើតបានជាអាតូម", correct: false }
        ]
    },
    {
        question: "អេឡិចត្រុងវ៉ាឡង់ជា?",
        answers: [
            { text: "អេឡិចត្រុងដែលស្ថិតនៅលើគន្លងស្រទាប់ក្រៅបំផុតនៃអាតូម", correct: true },
            { text: "អេឡិចត្រុងដែលស្ថិតនៅលើគន្លងស្រទាប់ក្នុងបំផុតជិតណឺត្រុងបំផុតនៃអាតូម", correct: false },
            { text: "អេឡិចត្រុងដែលនៅលើស្រទាប់ក្រៅបំផុតនៃអាតូមឡើយ ផ្ទុយទៅវិញវាជាប្រូតុងដែលស្ថិតនៅចំកណ្តាលណឺត្រុង", correct: false },
            { text: "គ្មានអេឡិចត្រុងណាមួយស្ថិតនៅលើគន្លងស្រទាប់ក្រៅបំផុតនៃអាតូម", correct: false }
        ]
    },
    {
        question: "ប្រើរូបមន្ដអ្វី? ដើម្បីគណនាបន្ទុកអគ្គិសនីរបស់អង្គធាតុមួយ",
        answers: [
            { text: "Q = +ne", correct: false },
            { text: "Q = -ne", correct: false },
            { text: "Q = ne", correct: false },
            { text: "Q = ±ne", correct: true }
        ]
    },
    {
        question: "សៀគ្វី គឺជា?",
        answers: [
            { text: "មិនមានផ្ទុកប្រភពអគ្គិសនី ខ្សែចម្លង កុងតាក់ ឬគ្រឿងបរិក្ខារអគ្គិសនីឡើយ", correct: false },
            { text: "សំណុំ ឬជាប្រព័ន្ធនៃការតភ្ជាប់គ្រឿងបរិក្ខារអគ្គិសនីឬ អេឡិចត្រូនិចដែលមានប្រភពអគ្គិសនី ខ្សែចម្លង កុងតាក់ និង គ្រឿងបរិក្ខារអគ្គិសនី", correct: true },
            { text: "មិនមែនជាការតភ្ជាប់គ្រឿងបរិក្ខារអគ្គិសនី ឬអេឡិចត្រូនិចជាប្រព័ន្ធនោះទេ", correct: false },
            { text: "ដំណើរការបង្កើតគ្រឿងសំណង់ ឬឧបករណ៍កសិកម្មដែលគ្មានពាក់ព័ន្ធនឹងចរន្តអគ្គិសនីសោះឡើយ", correct: false }
        ]
    },
    {
        question: "ចរន្ដអគ្គិសនីជា? មានប៉ុន្មានប្រភេទ?",
        answers: [
            { text: "ជាបន្ទុកអគ្គិសនីដែលនៅស្ងៀមមិនផ្លាស់ទី", correct: false },
            { text: "ជាបរិមាណបន្ទុកអគ្គិសនី ដែលឆ្លងកាត់ឧបករណ៍មួយក្នុងមួយវិនាទី។ មាន (DC: ជាប់ & AC: ឆ្លាស់)", correct: true },
            { text: "ជាការរារាំងមិនឱ្យបន្ទុកអគ្គិសនីឆ្លងកាត់ឧបករណ៍បានសោះឡើយ", correct: false },
            { text: "ចរន្តអគ្គិសនីមិនពាក់ព័ន្ធនឹងការផ្លាស់ទីនៃបន្ទុកអគ្គិសនីតាមពេលវេលាឡើយ", correct: false }
        ]
    },
    {
        question: "ច្បាប់អូមជា?",
        answers: [
            { text: "គ្មានចរន្តអគ្គិសនីណាអាចឆ្លងកាត់រេស៊ីស្តង់បានទេ", correct: false },
            { text: "ចរន្តអគ្គិសនីដែលឆ្លងកាត់រេស៊ីស្តង់មួយមិនមានសមាមាត្រអ្វីជាមួយផលសងប៉ូតង់ស្យែលរវាងប៉ូលទាំងពីររបស់រេស៊ីស្តង់នោះសោះឡើយ", correct: false },
            { text: "ចរន្តអគ្គិសនីឆ្លងកាត់រេស៊ីស្តង់មួយសមាមាត្រនឹងផលសងប៉ូតង់ស្យែលរវាងប៉ូលទាំងពីររបស់រេស៊ីស្តង់នោះ", correct: true },
            { text: "ចរន្តអគ្គិសនីច្រាសសមាមាត្រនឹងផលសងប៉ូតង់ស្យែលរវាងប៉ូលទាំងពីររបស់រេស៊ីស្តង់នោះ", correct: false }
        ]
    },
    {
        question: "ដើម្បីសុវត្ថិភាពក្នុងការប្រើប្រាស់អគ្គិសនី និងអេឡិចត្រូនិចទាំងឡាយ គេត្រូវធ្វើដូចម្ដេច?",
        answers: [
            { text: "មិនត្រូវប៉ះខ្សែភ្លើងដាច់រលាត់, ប្រើប្រាស់ខ្សែដីឱ្យបានត្រឹមត្រូវ, រក្សាឧបករណ៍ឱ្យឆ្ងាយពីទឹក", correct: true },
            { text: "ប៉ះខ្សែភ្លើងដាច់រលាត់", correct: false },
            { text: "មិនបាច់ប្រើប្រាស់ខ្សែដីឱ្យបានត្រឹមត្រូវគឺគ្មានផលប៉ះពាល់អ្វីឡើយ", correct: false },
            { text: "ដាក់ឧបករណ៍អគ្គិសនីនៅក្នុងទឹក", correct: false }
        ]
    },
    {
        question: "សៀគ្វីអគ្គិសនី និងសៀគ្វីអេឡិចត្រូនិច ខុសគ្នាដូចម្ដេច?",
        answers: [
            { text: "ទាំងពីរមិនមានទំនាក់ទំនងនឹងថាមពលអគ្គិសនី ឬសញ្ញាអគ្គិសនីសោះឡើយ", correct: false },
            { text: "សៀគ្វីអគ្គិសនីមិនមែនប្រើសម្រាប់បញ្ជូន ចែកចាយ និងបម្លែងថាមពលអគ្គិសនីធំៗ", correct: false },
            { text: "សៀគ្វីអេឡិចត្រូនិចមិនប្រើសម្រាប់គ្រប់គ្រង កែសម្រួល និងដំណើរការសញ្ញាអគ្គិសនីឡើយ", correct: false },
            { text: "ប្រើសម្រាប់បញ្ជូន ចែកចាយ និងបម្លែងថាមពលអគ្គិសនីធំៗ (ឧ: បណ្តាញភ្លើងបំភ្លឺក្នុងផ្ទះ) & ប្រើសម្រាប់គ្រប់គ្រង កែសម្រួល និងដំណើរការសញ្ញាអគ្គិសនី (ឧ: សៀគ្វីក្នុងទូរស័ព្ទ)", correct: true }
        ]
    }
];

// =====================================
// HTML ELEMENTS
// =====================================

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

const resultBg = document.getElementById("result-bg-animation");
const resultVideo = document.getElementById("result-video");
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

// =====================================
// QUIZ VARIABLES
// =====================================

let currentQuestionIndex = 0;
let score = 0;
let autoNextTimer = null;
let quizQuestions = [];

// =====================================
// SHUFFLE QUESTIONS AND ANSWERS
// =====================================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// =====================================
// START QUIZ
// =====================================

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    quizQuestions = shuffleArray(questions);

    nextButton.innerHTML = "Next";

    document.body.classList.remove("result-mode");
    resultBg.classList.remove("active");

    resultBg.setAttribute("aria-hidden", "true");

    stopSnowAnimation();
    stopReindeerVideo();

    showQuestion();
}

// =====================================
// SHOW QUESTION
// =====================================

function showQuestion() {
    resetState();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    const currentQuestion =
        quizQuestions[currentQuestionIndex];

    const questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML =
        questionNo + ". " + currentQuestion.question;

    const shuffledAnswers =
        shuffleArray(currentQuestion.answers);

    shuffledAnswers.forEach(answer => {
        const button = document.createElement("button");

        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);
    });
}

// =====================================
// RESET QUIZ STATE
// =====================================

function resetState() {
    clearTimeout(autoNextTimer);

    nextButton.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(
            answerButtons.firstChild
        );
    }
}

// =====================================
// SELECT ANSWER
// =====================================

function selectAnswer(e) {
    const selectedBtn = e.target;

    const isCorrect =
        selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextButton.style.display = "block";

    clearTimeout(autoNextTimer);

    // Automatically go to next question after 2 seconds
    autoNextTimer = setTimeout(
        handleNextButton,
        2000
    );
}

// =====================================
// SHOW FINAL SCORE
// =====================================

function showScore() {
    resetState();

    questionElement.innerHTML =
        `🎉 LEVEL UP! You scored ${score} out of ${quizQuestions.length}!`;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";

    // Activate Christmas background
    document.body.classList.add("result-mode");

    resultBg.classList.add("active");

    resultBg.setAttribute("aria-hidden", "false");

    resultBg.style.visibility = "visible";

    // Start falling snow
    startSnowAnimation();

    // Start looping reindeer video
    startReindeerVideo();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// =====================================
// NEXT BUTTON
// =====================================

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {

    if (currentQuestionIndex < quizQuestions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }

});

// =====================================
// FALLING SNOW ANIMATION
// =====================================

let snowAnimationId = null;
let snowflakes = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);

function initParticles() {
    resizeCanvas();

    snowflakes = [];

    for (let i = 0; i < 110; i++) {

        snowflakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,

            size: Math.floor(
                Math.random() * 3
            ) + 2,

            speedY: 0.7 + Math.random() * 1.4,

            drift: (Math.random() - 0.5) * 0.6,

            opacity: 0.55 + Math.random() * 0.45
        });

    }
}

function renderSnow() {
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    snowflakes.forEach(flake => {

        flake.y += flake.speedY;

        flake.x +=
            flake.drift +
            Math.sin(flake.y * 0.02) * 0.3;

        if (flake.y > canvas.height) {
            flake.y = -5;
            flake.x = Math.random() * canvas.width;
        }

        if (flake.x > canvas.width) {
            flake.x = 0;
        }

        if (flake.x < 0) {
            flake.x = canvas.width;
        }

        ctx.fillStyle =
            `rgba(255, 255, 255, ${flake.opacity})`;

        ctx.fillRect(
            Math.floor(flake.x),
            Math.floor(flake.y),
            flake.size,
            flake.size
        );

    });

    snowAnimationId =
        requestAnimationFrame(renderSnow);
}

function startSnowAnimation() {
    if (snowAnimationId) {
        cancelAnimationFrame(snowAnimationId);
    }

    initParticles();
    renderSnow();
}

function stopSnowAnimation() {
    if (snowAnimationId) {
        cancelAnimationFrame(snowAnimationId);
        snowAnimationId = null;
    }

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

// =====================================
// CHRISTMAS REINDEER VIDEO
// =====================================

function startReindeerVideo() {
    resultVideo.muted = true;
    resultVideo.currentTime = 0;

    const playPromise = resultVideo.play();

    if (playPromise) {
        playPromise.catch(() => {
            // Autoplay is blocked or the video failed to load.
            // It will retry the next time the result screen opens.
        });
    }
}

function stopReindeerVideo() {
    resultVideo.pause();
    resultVideo.currentTime = 0;
}

// =====================================
// INITIALIZE QUIZ
// =====================================

resizeCanvas();
startQuiz();

// Preview result screen:
// Open index.html?result
if (new URLSearchParams(window.location.search).has("result")) {

    currentQuestionIndex = quizQuestions.length;

    score = quizQuestions.length;

    showScore();
}
