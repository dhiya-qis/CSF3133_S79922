
const contactBtn = document.getElementById("contact-btn");
const contactDetails = document.getElementById("contact-details");

contactBtn.addEventListener("click", function () {
    contactDetails.textContent = "Email: adam.kampusfit@example.edu.my | Consultation: Tue & Thu, 5:00 PM";
});

// Form Completion Progress Bar: Adds 25% 
const requiredInputs = [
    document.getElementById("member-name"),
    document.getElementById("member-email"),
    document.getElementById("member-phone"),
    document.getElementById("activity")
];

const formBar = document.getElementById("form-bar");
const formStatus = document.getElementById("form-status");
const joinForm = document.getElementById("join-form");
const submitFeedback = document.getElementById("submit-feedback");

function updateCompletionBar() {
    let completedCount = 0;

    requiredInputs.forEach(function (input) {
        if (input.value.trim() !== "") {
            completedCount++;
        }
    });

    const percent = completedCount * 25;
    formBar.style.width = percent + "%";
    formBar.textContent = percent + "%";

    if (percent === 100) {
        formStatus.textContent = "Ready to submit!";
    } else {
        formStatus.textContent = percent + "% completed";
    }
}

requiredInputs.forEach(function (input) {
    input.addEventListener("input", updateCompletionBar);
    input.addEventListener("change", updateCompletionBar);
});

// Form Submission Handler
joinForm.addEventListener("submit", function (event) {
    event.preventDefault();
    updateCompletionBar();
    submitFeedback.textContent = "Thanks for joining KampusFit, " + document.getElementById("member-name").value.trim() + "!";
});
