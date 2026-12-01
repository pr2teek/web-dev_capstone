// Author: John Doe
// Lab 4 - Console Quiz Game | Paste into the browser console and press Enter

// Array of question objects
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language", hint: "Think: the markup language of the web." },
  { question: "Which language styles web pages?", answer: "css", hint: "Cascading Style Sheets." },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const", hint: "Starts with 'c'." },
  { question: "What method converts a string to lowercase?", answer: "tolowercase", hint: "toLower...()" },
  { question: "Which symbol is used for single-line comments in JavaScript?", answer: "//", hint: "Two slashes." },
  { question: "Which tag creates a hyperlink in HTML?", answer: "a", hint: "Anchor." }
];

function runQuiz() {
  let score = 0; // tracks correct answers

  for (let i = 0; i < quizQuestions.length; i++) {
    const q = quizQuestions[i];
    const reply = prompt(`Question ${i + 1} of ${quizQuestions.length}:\n${q.question}`);
    const userAnswer = (reply || "").toLowerCase().trim(); // normalise input

    if (userAnswer === q.answer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert(`Wrong. The correct answer is: ${q.answer}\nHint: ${q.hint}`);
    }
  }

  const total = quizQuestions.length;
  let message = `Quiz finished! Your score: ${score} / ${total}`;
  message += score === total ? "\nPerfect score!" : score >= total / 2 ? "\nGood job!" : "\nKeep practising!";
  alert(message);
  console.log(message);

  if (confirm("Do you want to play again?")) runQuiz(); // restart option
}

runQuiz();
