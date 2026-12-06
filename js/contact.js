
document.addEventListener("DOMContentLoaded", function () {

    // GET FORM ELEMENTS

    const feedbackForm = document.getElementById("feedbackForm");

    const fullName = document.getElementById("fullName");

    const contactDetails = document.getElementById("contactDetails");

    const errorType = document.getElementById("errorType");

    const description = document.getElementById("description");

    const formMessage = document.getElementById("formMessage");


    // HANDLE FORM SUBMISSION

    feedbackForm.addEventListener("submit", function (event) {

        // Prevent page refresh
        event.preventDefault();

        // GET USER INPUT
        const name = fullName.value.trim();

        const contact = contactDetails.value.trim();

        const type = errorType.value;

        const message = description.value.trim();


        // VALIDATE EMPTY FIELDS

        if (!name || !contact || !type || !message) {

            showMessage("Please fill in all the fields.", "error");

            return;
        }


        // VALIDATE EMAIL OR PHONE NUMBER

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const phonePattern = /^\+?[0-9\s()-]{9,20}$/;

        const validEmail = emailPattern.test(contact);

        const validPhone = phonePattern.test(contact);

        if (!validEmail && !validPhone) {

            showMessage(
                "Please enter a valid email address or phone number.",
                "error"
            );

            return;
        }


        // CREATE FEEDBACK OBJECT

        const feedback = {

            id: Date.now(),

            name: name,

            contact: contact,

            type: type,

            description: message,

            date: new Date().toLocaleString()

        };


        // GET EXISTING FEEDBACK

        let feedbackList = JSON.parse(
            localStorage.getItem("biasharaFeedback")
        ) || [];


        // ADD NEW FEEDBACK

        feedbackList.push(feedback);


        // SAVE FEEDBACK

        localStorage.setItem(
            "biasharaFeedback",
            JSON.stringify(feedbackList)
        );


        // DISPLAY SUCCESS MESSAGE

        showMessage(
            "Thank you! Your feedback has been saved successfully.",
            "success"
        );


        // RESET FORM

        feedbackForm.reset();

    });


    // DISPLAY FORM MESSAGES

    function showMessage(message, type) {

        formMessage.textContent = message;

        formMessage.className = type;

    }

});
