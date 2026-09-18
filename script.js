function showLoginWarning() {
    alert(
        "Demo only!\n\n" +
        "Never enter real credentials into a suspicious login page. " +
        "Always verify the website before signing in."
    );
}


function calculateScore() {

    const correctAnswers = {
        q1: "a",
        q2: "b",
        q3: "b",
        q4: "b",
        q5: "c"
    };

    let score = 0;
    let answered = 0;

    for (const question in correctAnswers) {

        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selected) {
            answered++;

            if (selected.value === correctAnswers[question]) {
                score++;
            }
        }
    }


    const result = document.getElementById("quizResult");

    result.classList.add("show");


    if (answered < 5) {

        result.innerHTML = `
            <h3>Please answer all questions.</h3>
            <p>
                You answered ${answered} out of 5 questions.
                Complete the quiz to receive your score.
            </p>
        `;

        result.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }


    let message;

    if (score === 5) {
        message = "Excellent! You identified all the phishing scenarios correctly.";
    } 
    else if (score >= 3) {
        message = "Good job! You understand the major phishing warning signs.";
    } 
    else {
        message = "Keep learning. Review the red flags and safety tips above.";
    }


    result.innerHTML = `
        <h3>Your Score: ${score}/5</h3>
        <p>${message}</p>
    `;


    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}