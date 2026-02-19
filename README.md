Online quiz Application – Documentation

This script manages the functionality of the Quiz Application. It handles question display, answer selection, navigation between questions, score calculation, result presentation, and quiz reset operations.

Data Structure
Questions Array
The application uses an array of question objects.
Each question object contains:
question — The text of the question.
answers — An array of answer objects.
Each answer object contains:
text — The answer content.
correct — A boolean value indicating whether the answer is correct.

DOM Elements
The script references the following elements:
Question Display Element — Shows the current question text.
Answer Buttons Container — Holds dynamically generated answer buttons.
Previous Button — Navigates to the previous question.
Next Button — Navigates to the next question.
Submit Button — Submits the quiz and shows results.
Result Section — Displays the final score.
Score Display Element — Shows the calculated score.
Restart Button — Restarts the quiz.

State Management
Current Question Index
Tracks the index of the currently displayed question.
Selected Answers Array
Stores the selected answer index for each question.
Used to preserve user selections while navigating.

Functions
startQuiz()
Initializes or resets the quiz state, hides the result section, shows the quiz section, and loads the first question.
showQuestion()
Displays the current question and generates its answer options dynamically.
Updates navigation button states based on the current question position.
calculateScore()
Evaluates the selected answers and counts the number of correct responses.
showResult()
Hides the quiz interface and displays the final score in the result section.

Event Handling
The Next button advances to the next question.
The Previous button returns to the previous question.
The Submit button calculates and displays the result.
The Restart button reinitializes the quiz.

Execution Flow
1.The quiz initializes on page load.
2.Questions are displayed sequentially.
3.User selections are stored.
4.Navigation controls manage movement between questions.
5.Final score is calculated upon submission.
6.The quiz can be restarted at any time.

