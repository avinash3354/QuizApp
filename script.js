const questions = [
    {
        question:"Which keyword is used to create a function in Python?",
        answers: [
            {text: "function", correct: false},
            {text: "def", correct: true},
            {text: "fun", correct: false},
            {text: "define", correct: false},
        ]
    },
    {
        question:"What is the output of print(5 // 2)",
        answers: [
            {text: "2.5", correct: false},
            {text: "2", correct: true},
            {text: "3", correct: false},
            {text: "2.0", correct: false},
        ]
    },
    {
        question:"Which data type is immutable in Python?",
        answers: [
            {text: "List", correct: false},
            {text: "Dictionary", correct: false},
            {text: "Tuple", correct: true},
            {text: "Set", correct: false},
        ]
    },
    {
        question:"Which symbol is used for comments in Python?",
        answers: [
            {text: "//", correct: false},
            {text: "/**/", correct: false},
            {text: "--", correct: false},
            {text: "#", correct: true},
        ]
    },
    {
        question:"What does len([1,2,3,4]) return?",
        answers: [
            {text: "4", correct: true},
            {text: "3", correct: false},
            {text: "5", correct: false},
            {text: "Error", correct: false},
        ]
    },
    {
        question:"Which of the following is used to import a module in Python?",
        answers: [
            {text: "include", correct: false},
            {text: "require", correct: false},
            {text: "import", correct: true},
            {text: "using", correct: false},
        ]
    },
    {
        question:"What will be the output of print(type(\"Hello\"))?",
        answers: [
            {text: "int", correct: false},
            {text: "str", correct: true},
            {text: "list", correct: false},
            {text: "tuple", correct: false},
        ]
    },
    {
        question:"Which loop runs at least once?",
        answers: [
            {text: "for loop", correct: false},
            {text: "while loop", correct: false},
            {text: "do-while loop", correct: false},
            {text: "None in Python", correct: true},
        ]
    },
    {
        question:"Which method is used to add an element to a list?",
        answers: [
            {text: "add()", correct: false},
            {text: "append()", correct: true},
            {text: "insert()", correct: false},
            {text: "push()", correct: false},
        ]
    },
    {
        question:"Which operator is used for exponentiation in Python?",
        answers: [
            {text: "^", correct: false},
            {text: "**", correct: true},
            {text: "//", correct: false},
            {text: "%%", correct: false},
        ]
    },
];

const questionElement= document.getElementById("question");
const answerButtons= document.getElementById("answer-buttons");
const nextButton= document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+currentQuestion. question;

    currentQuestion.answers.forEach(answer=>{
        const button = document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect= selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
    nextButton.style.display="block";
}

function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="Play Again";
    nextButton.style.display="block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
startQuiz();