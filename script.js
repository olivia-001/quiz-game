document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const questionElement = document.getElementById('question');
    const answersElement = document.getElementById('answers');
    const scoreElement = document.getElementById('score');
    const questionCountElement = document.getElementById('question-count');
    const progressBar = document.getElementById('progress-bar');
    const nextButton = document.getElementById('next-btn');
    const restartButton = document.getElementById('restart-btn');
    const resultsElement = document.getElementById('results');
    const finalScoreElement = document.getElementById('final-score');
    const totalQuestionsElement = document.getElementById('total-questions');
    const scoreMessageElement = document.getElementById('score-message');
    
    // Quiz variables
    let currentQuestion = 0;
    let score = 0;
    let questions = [];
    
    // Initialize the quiz
    initQuiz();
    
    function initQuiz() {
        // Reset variables
        currentQuestion = 0;
        score = 0;
        
        // Create questions
        questions = [
            {
                question: "What is the capital of France?",
                answers: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                answers: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                answers: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                answers: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the largest ocean on Earth?",
                answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correct: 3
            },
            {
                question: "Which language is the most widely spoken in the world?",
                answers: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
                correct: 2
            },
            {
                question: "What is the smallest country in the world?",
                answers: ["Monaco", "Maldives", "Vatican City", "San Marino"],
                correct: 2
            },
            {
                question: "Which year did World War II end?",
                answers: ["1943", "1945", "1947", "1950"],
                correct: 1
            },
            {
                question: "What is the currency of Japan?",
                answers: ["Yuan", "Won", "Yen", "Ringgit"],
                correct: 2
            }
        ];
        
        // Update UI
        updateScore();
        showQuestion();
        
        // Hide results and restart button
        resultsElement.classList.add('hidden');
        restartButton.classList.add('hidden');
        nextButton.classList.add('hidden');
    }
    
    function showQuestion() {
        // Update progress
        const progress = ((currentQuestion + 1) / questions.length) * 100;
        progressBar.style.width = `${progress}%`;
        questionCountElement.textContent = `${currentQuestion + 1}/${questions.length}`;
        
        // Display question
        const question = questions[currentQuestion];
        questionElement.textContent = question.question;
        
        // Clear previous answers
        answersElement.innerHTML = '';
        
        // Create answer buttons
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.textContent = answer;
            button.classList.add('answer-btn');
            button.addEventListener('click', () => selectAnswer(index));
            answersElement.appendChild(button);
        });
    }
    
    function selectAnswer(selectedIndex) {
        const question = questions[currentQuestion];
        const answerButtons = answersElement.querySelectorAll('.answer-btn');
        
        // Disable all buttons to prevent multiple selections
        answerButtons.forEach(button => {
            button.disabled = true;
        });
        
        // Check if answer is correct
        if (selectedIndex === question.correct) {
            // Correct answer
            answerButtons[selectedIndex].classList.add('correct');
            score++;
            updateScore();
        } else {
            // Incorrect answer
            answerButtons[selectedIndex].classList.add('incorrect');
            // Also show the correct answer
            answerButtons[question.correct].classList.add('correct');
        }
        
        // Show next button
        nextButton.classList.remove('hidden');
    }
    
    function updateScore() {
        scoreElement.textContent = score;
    }
    
    function showResults() {
        // Hide quiz elements
        questionElement.classList.add('hidden');
        answersElement.classList.add('hidden');
        nextButton.classList.add('hidden');
        
        // Show results
        finalScoreElement.textContent = score;
        totalQuestionsElement.textContent = questions.length;
        
        // Set score message
        const percentage = (score / questions.length) * 100;
        let message = '';
        
        if (percentage >= 80) {
            message = 'Excellent job! You really know your stuff! 🎉';
        } else if (percentage >= 60) {
            message = 'Good job! You have a good knowledge base! 👍';
        } else if (percentage >= 40) {
            message = 'Not bad! Keep learning and try again! 💪';
        } else {
            message = 'Keep studying and try again. You can do it! 📚';
        }
        
        scoreMessageElement.textContent = message;
        resultsElement.classList.remove('hidden');
        restartButton.classList.remove('hidden');
    }
    
    // Event listeners
    nextButton.addEventListener('click', () => {
        currentQuestion++;
        
        if (currentQuestion < questions.length) {
            showQuestion();
            nextButton.classList.add('hidden');
        } else {
            showResults();
        }
    });
    
    restartButton.addEventListener('click', () => {
        // Reset UI
        questionElement.classList.remove('hidden');
        answersElement.classList.remove('hidden');
        resultsElement.classList.add('hidden');
        restartButton.classList.add('hidden');
        
        // Reinitialize quiz
        initQuiz();
    });
});