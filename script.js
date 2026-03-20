function toggleFAQ() {
    const faq = document.getElementById("faq");
    faq.style.display = faq.style.display === "block" ? "none" : "block";
}

function showAnswer(id) {
    const answers = document.querySelectorAll(".answer");

    // скрыть все ответы
    answers.forEach(ans => ans.style.display = "none");

    // показать выбранный
    const selected = document.getElementById(id);
    selected.style.display = "block";
}