const questions = [
    {
        question: "តើអាតូមជាអ្វី?ហើយបង្កើតឡើងដោយភាគល្អិតអ្វីខ្លះ?",
        answers: [
            { text: "អាតូមគឺជាអង្គធាតុធំធេងមើលឃើញដោយភ្នែកទទេ", correct: false},
            { text: "អាតូមគឺជាភាគល្អិតតូចបំផុតនៃធាតុមួយ។អេឡិចត្រុង ប្រូតុង និងណឺត្រុង", correct: true},
            { text: "អាតូមមិនមានផ្ទុកអេឡិចត្រុង ប្រូតុង ឬណឺត្រុងនោះទេ", correct: false},
            { text: "ធាតុគីមីគឺជាផ្នែកតូចបំផុតដែលបង្កើតបានជាអាតូម", correct: false},
        ]
    },
    {
        question: "អេឡិចត្រុងវ៉ាឡង់ជា?",
        answers: [
            { text: "គឺអេឡិចត្រុងដែលស្ថិតនៅលើគន្លងស្រទាប់ក្រៅបំផុតនៃអាតូម", correct: true},
            { text: "Bhutan", correct: false},
            { text: "Nepal", correct: false},
            { text: "Shri Lanka", correct: false},
        ]
    },
    {
        question: "ប្រើរូបមន្ដអ្វី?ដើម្បីគណនាបន្ទុកអគ្គិសនីរបស់អង្គធាតុមួយ",
        answers: [
            { text: "Kalahari", correct: false},
            { text: "Gobi", correct: false},
            { text: "Sahara", correct: false},
            { text: "Q = ±ne", correct: true},
        ]
    },
    {
        question: "សៀគ្វី គឺជា?",
        answers: [
            { text: "Asia", correct: false},
            { text: "សំណុំ ឬជាប្រព័ន្ធនៃការតភ្ជាប់គ្រឿងបរិក្ខារអគ្គិសនីឬ អេឡិចត្រូនិចដែលមានប្រភពអគ្គិសនី ខ្សែចម្លង កុងតាក់ និង គ្រឿងបរិក្ខារអគ្គិសនី", correct: true},
            { text: "Arctic", correct: false},
            { text: "Africa", correct: false},
        ]
    },
    {
        question: "ចរន្ដអគ្គិសនីជា?មានប៉ុន្មានប្រភេទ?",
        answers: [
            { text: "Asia", correct: false},
            { text: "បរិមាណបន្ទុកអគ្គិសនី ដែលឆ្លងកាត់ឧបករណ៍មួយក្នុងមួយវិនាទី។មាន(DC:ជាប់&AC:ឆ្លាស់)", correct: true},
            { text: "Arctic", correct: false},
            { text: "Africa", correct: false},
        ]
    },
    {
        question: "ច្បាប់អូមជា?",
        answers: [
            { text: "Asia", correct: false},
            { text: "Arctic", correct: false},
            { text: "ចរន្តអគ្គិសនីឆ្លងកាត់រេស៊ីស្តង់មួយសមាមាត្រនឹងផលសងប៉ូតង់ស្យែលរវាងប៉ូលទាំងពីររបស់រេស៊ីស្តង់នោះ", correct: true},
            { text: "Africa", correct: false},
        ]
    },
    {
        question: "ដើម្បីសុវត្ថិភាពក្នុងការប្រើប្រាស់អគ្គិសនី និងអេឡិចត្រូនិចទាំងឡាយ គេត្រូវធ្វើដូចម្ដេច?",
        answers: [
            { text: "មិនត្រូវប៉ះខ្សែភ្លើងដាច់រលាត់,ប្រើប្រាស់ខ្សែដីឱ្យបានត្រឹមត្រូវ,រក្សាឧបករណ៍ឱ្យឆ្ងាយពីទឹក", correct: true},
            { text: "Asia", correct: false},
            { text: "Arctic", correct: false},
            { text: "Africa", correct: false},
        ]
    },
    {
        question: "សៀគ្វីអគ្គិសនី និងសៀគ្វីអេឡិចត្រូនិច ខុសគ្នាដូចម្ដេច?",
        answers: [
            { text: "Asia", correct: false},
            { text: "Arctic", correct: false},
            { text: "Africa", correct: false},
            { text: "ប្រើសម្រាប់បញ្ជូន ចែកចាយ និងបម្លែងថាមពលអគ្គិសនីធំៗ(ឧ: បណ្តាញភ្លើងបំភ្លឺក្នុងផ្ទះ)&ប្រើសម្រាប់គ្រប់គ្រង កែសម្រួល និងដំណើរការសញ្ញាអគ្គិសនី(ឧ: សៀគ្វីក្នុងទូរស័ព្ទ)", correct: true},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let autoNextTimer = null;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;  
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn"); 
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    })
}

function resetState(){
    clearTimeout(autoNextTimer);
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";

     // auto go to next question after 5 seconds the result is shown for watching 
    clearTimeout(autoNextTimer);
    autoNextTimer = setTimeout(handleNextButton, 5000);
}

function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else{
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else{
        startQuiz();
    }
})

startQuiz();