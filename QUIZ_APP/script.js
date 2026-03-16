const quizData = [

{
question:"What does JS stand for?",
a:"Java Source",
b:"JavaScript",
c:"Java Server",
d:"Json Script",
correct:"b"
},

{
question:"Which company developed JavaScript?",
a:"Netscape",
b:"Google",
c:"Microsoft",
d:"Apple",
correct:"a"
},

{
question:"Which symbol is used for comments?",
a:"//",
b:"##",
c:"!!",
d:"**",
correct:"a"
}

];

let current = 0;
let score = 0;

const question = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");

const submit = document.getElementById("submit");

loadQuiz();

function loadQuiz(){

const data = quizData[current];

question.innerText = data.question;
a_text.innerText = data.a;
b_text.innerText = data.b;
c_text.innerText = data.c;
d_text.innerText = data.d;

}

submit.addEventListener("click",()=>{

const answer = document.querySelector('input[name="answer"]:checked');

if(answer){

if(answer.value === quizData[current].correct){
score++;
}

current++;

if(current < quizData.length){

loadQuiz();

}else{

document.querySelector(".quiz-box").innerHTML =
`<h2>Your Score: ${score}/${quizData.length}</h2>
<button onclick="location.reload()">Play Again</button>`;

}

}

});