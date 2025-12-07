const quizQuestions = [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "Who is the father of computers?", answer: "charles babbage" },
    { question: "What does CSS stand for?", answer: "Casceding Style Sheet" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is 2 + 6?", answer: "8" }
];

function runQuiz() {
    let score = 0;  

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

       
        userAnswer = userAnswer.toLowerCase().trim();

    
        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct! ✔");
            score++;
        } else {
            alert("Wrong ❌ The correct answer is: " + quizQuestions[i].answer);
        }
    }

 
    alert("Quiz Completed! 🎉\nYour Score: " + score + "/" + quizQuestions.length);
}


runQuiz();