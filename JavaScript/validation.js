// alert ('hello');

// Username Error Variable
var nameError = document.getElementById('name-error');

// Email Error Variable
var emailError = document.getElementById('email-error');

// Phone Number Error Variable
var phoneError = document.getElementById('phone-error');

// Password Error Variable
var passwordError = document.getElementById('password-error');

// Submit Button Error Variable
var submitError = document.getElementById('submit-error');

// Survey Main
var surveyMain = document.getElementById ('survey-main');


// Username validation
function validateName(){
    var name = document.getElementById('username').value;

    if(name.length == 0){
        nameError.innerHTML = 'Name is required';
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
        nameError.innerHTML = 'Write full name';
        return false;
    }
    nameError.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
    return true;
};


// Phone Number Validation
function validatePhone(){
    var phone = document.getElementById('phone').value;

    if (phone.length == 0){
        phoneError.innerHTML = 'Phone No is required';
        return false;
    }
    if (phone.length !== 11){
        phoneError.innerHTML = 'Phone No should be 11 digits';
        return false;
    }
    if(!phone.match(/^[0-9]{11}$/)){
        phoneError.innerHTML = 'Only digits please';
        return false;
    }
    else{
        phoneError.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
        return true;
    }
};



// Email validation
function validateEmail(){
    var email = document.getElementById ('email').value;

    if (email.length == 0){
        emailError.innerHTML = 'Email is required';
        return false;
    }
    if (!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError.innerHTML = 'Email Invalid';
        return false;
    }
    else{
        emailError.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
        return true;
    }
};


// Password Validation
function validatePassword(){
    var password = document.getElementById ('password').value;

    if (password.length == 0){
        passwordError.innerHTML = 'Password is required';
        return false;
    }
    if (password.length < 8){
        passwordError.innerHTML = 'Password should be 8 digits or more';
        return false;
    }
    if (!password.match(/[0-9]/)){
        passwordError.innerHTML = 'Password must contain numbers';
        return false;
    }
    else{
        passwordError.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
        return true;
    }
};

// Submit Btn Validation (Validate Form)
function validateForm(){
    if(!validateName() || !validateEmail() || !validatePhone() || !validatePassword()){
        submitError.style.display = 'block';
        submitError.innerHTML = 'Please fix errors';
        setTimeout(function(){submitError.style.display = 'none';}, 3000);
        return false;
    }
    else {
        surveyMain.classList.add ('show');
        // congratsBox.classList.remove('hide');
    }
};

