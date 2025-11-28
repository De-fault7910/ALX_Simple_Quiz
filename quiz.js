// Function to check the user's answer
function checkAnswer() {
    // Correct answer
    var correctAnswer = "4";

    // Get the selected radio button
    var selected = document.querySelector('input[name="quiz"]:checked');

    // Get feedback element
    var feedback = document.getElementById("feedback");

    // Check if an answer is selected
    if (!selected) {
        feedback.textContent = "Please select an answer before submitting!";
        feedback.style.color = "#dc3545"; // red for error
        return;
    }

    // Retrieve user's answer
    var userAnswer = selected.value;

    // Compare user answer with correct answer
    if (userAnswer === correctAnswer) {
        feedback.textContent = "Correct! Well done.";
        feedback.style.color = "#28a745"; // green for correct
    } else {
        feedback.textContent = "That's incorrect. Try again!";
        feedback.style.color = "#dc3545"; // red for incorrect
    }
}

// Add event listener to the submit button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
