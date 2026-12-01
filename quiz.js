// Array of quiz questions and answers
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which language runs in the browser? (hint: starts with J)", answer: "javascript" },
  { question: "What is 9 x 7?", answer: "63" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does CSS stand for? (Cascading Style ___)", answer: "sheets" },
  { question: "Who is known as the father of computers?", answer: "charles babbage" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(`Question ${i + 1}/${quizQuestions.length}:\n${quizQuestions[i].question}`);

    // Handle Cancel button (prompt returns null)
    if (userInput === null) {
      alert("Quiz cancelled.");
      break;
    }

    // Normalize input
    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check answer and give feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("✅ Correct!");
    } else {
      alert(`❌ Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Final score
  alert(`Quiz finished! Your score: ${score} out of ${quizQuestions.length}`);
  console.log(`Final Score: ${score}/${quizQuestions.length}`);
}

// Start the quiz
runQuiz();