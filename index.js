const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        
        const answer = question.nextElementSibling;
        const icon = question.querySelector('.icon');
        
        answer.classList.toggle('show');
        
    
        if (answer.classList.contains('show')) {
            icon.textContent = 'x';
        } else {
            icon.textContent = '+';
        }
    });
});


const form = document.getElementById('getStartedForm');
const emailInput = document.getElementById('emailInput');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', (event) => {
    event.preventDefault(); 

    const emailValue = emailInput.value.trim();

    
    if (emailValue === "") {
        errorMessage.textContent = "Email is required.";
        errorMessage.style.display = "block";
    } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
        errorMessage.textContent = "Please enter a valid email address.";
        errorMessage.style.display = "block";
    } else {
        // Success state
        errorMessage.style.display = "none";
        alert("Success! You are ready to binge on Nflix");
        emailInput.value = ""; 
    }
});