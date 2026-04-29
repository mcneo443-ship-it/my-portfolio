var instructionBox = document.getElementById('instruction-box');
var congratsBox = document.getElementById('congrats-box');
var surveyMain = document.getElementById ('survey-main');
var surveyDashboard = document.getElementById('survey-dashboard');
var startSurvey = document.getElementById ('start-survey');


function checkAge() {
    // Get the value from the date input field;
    const dobInput = document.getElementById('dob').value;
    const resultMessage = document.getElementById('result-message');
    
    // Clear previous message
    resultMessage.textContent = "";

    // Check if the input is empty or an invalid date string
    if(!dobInput) {
        resultMessage.textContent = "Please enter your DOB";
        return false;
    }

    // Create Date Objects for the date of birth and today's date
    const dob = new Date(dobInput);
    const today = new Date();

    // Calculate the age
    let age = today.getFullYear() - dob.getFullYear();
    const monthDifference = today.getMonth() - dob.getMonth();

    // Adjust age if the user hasn't had their birthday this year yet
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate())){
        age--;
    }

    // Define the minimu required age
    const minimumAge = 18;

    // Validate the age 
    
    if (age >= minimumAge) {
        resultMessage.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
        return true;
    }else {
        resultMessage.textContent = 'you must be at least 18 years';
        return false;
    }
};

function showInstruction(){
    instructionBox.classList.add('show');
    congratsBox.classList.add('hide');
};

