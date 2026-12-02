function enableButton() {
    let box = document.getElementById("agreement");
    if (box.checked) {
        document.getElementById("joinButton").disabled = false;
    }
    else {
        document.getElementById("joinButton").disabled = true;
    }
}

function validateForm() {
    let valid = true;
    let fullName = document.getElementById("name").value;
    let ageText = document.getElementById("age").value;
    let mobile = document.getElementById("mobile").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let plan = document.getElementById("plan").value;
    let startDate = document.getElementById("startDate").value;
    let workout = document.querySelector('input[name="workout"]:checked');
    let mainTrainer = document.getElementById("mainTrainer").value;
    let backupTrainer = document.getElementById("backupTrainer").value;
    let addonsText = document.getElementById("addons").value;

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("ageError").innerHTML = "";
    document.getElementById("mobileError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("planError").innerHTML = "";
    document.getElementById("dateError").innerHTML = "";
    document.getElementById("workoutError").innerHTML = "";
    document.getElementById("mainError").innerHTML = "";
    document.getElementById("backupError").innerHTML = "";
    document.getElementById("addonsError").innerHTML = "";
    document.getElementById("finalMessage").innerHTML = "";

    if (fullName == "") {
        document.getElementById("nameError").innerHTML = "Your full name is missing.";
        valid = false;
    }
    else if (fullName.length < 3) {
        document.getElementById("nameError").innerHTML = "Full name is too short (minimum 3 letters).";
        valid = false;
    }
    else {
        let badName = false;
        for (let i = 0; i < fullName.length; i++) {
            let ch = fullName.charAt(i);
            if (!((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z") || ch == " ")) {
                badName = true;
            }
        }
        if (badName == true) {
            document.getElementById("nameError").innerHTML = "Digits and symbols are not allowed in the full name.";
            valid = false;
        }
    }

    let age = Number(ageText);
    if (ageText == "" || isNaN(ageText) || age < 16 || age > 65) {
        document.getElementById("ageError").innerHTML = "Age must be a number from 16 to 65.";
        valid = false;
    }

    let mobileOk = true;
    if (mobile.length != 11) {
        mobileOk = false;
    }
    else {
        for (let i = 0; i < mobile.length; i++) {
            let ch = mobile.charAt(i);
            if (ch < "0" || ch > "9") {
                mobileOk = false;
            }
        }
        if (mobile.charAt(0) != "0" || mobile.charAt(1) != "1" || mobile.charAt(2) < "3") {
            mobileOk = false;
        }
    }
    if (mobileOk == false) {
        document.getElementById("mobileError").innerHTML = "Enter a valid mobile number (11 digits, starting with 013 to 019).";
        valid = false;
    }

    if (email == "") {
        document.getElementById("emailError").innerHTML = "Email cannot be left empty.";
        valid = false;
    }
    else {
        let atPos = email.indexOf("@");
        if (email.indexOf(" ") != -1 || atPos == -1 || email.charAt(0) == "@" || email.indexOf(".", atPos) == -1) {
            document.getElementById("emailError").innerHTML = "This email does not look right.";
            valid = false;
        }
    }

    if (password.length < 8) {
        document.getElementById("passwordError").innerHTML = "Use a password of 8 or more characters.";
        valid = false;
    }
    else {
        let hasCapital = false;
        let hasDigit = false;
        for (let i = 0; i < password.length; i++) {
            let ch = password.charAt(i);
            if (ch >= "A" && ch <= "Z") {
                hasCapital = true;
            }
            if (ch >= "0" && ch <= "9") {
                hasDigit = true;
            }
        }
        if (hasCapital == false || hasDigit == false) {
            document.getElementById("passwordError").innerHTML = "Password needs at least one capital letter and one digit.";
            valid = false;
        }
    }

    if (confirmPassword != password) {
        document.getElementById("confirmError").innerHTML = "The two passwords are not the same.";
        valid = false;
    }

    if (plan == "") {
        document.getElementById("planError").innerHTML = "Please choose a plan.";
        valid = false;
    }

    if (startDate == "") {
        document.getElementById("dateError").innerHTML = "Please pick a start date.";
        valid = false;
    }

    if (workout == null) {
        document.getElementById("workoutError").innerHTML = "Please choose a workout time.";
        valid = false;
    }

    if (mainTrainer == "") {
        document.getElementById("mainError").innerHTML = "Please choose a main trainer.";
        valid = false;
    }

    if (backupTrainer == "") {
        document.getElementById("backupError").innerHTML = "Please choose a backup trainer.";
        valid = false;
    }
    else if (mainTrainer == backupTrainer) {
        document.getElementById("backupError").innerHTML = "Backup trainer must be different from the main trainer.";
        valid = false;
    }

    let addons = Number(addonsText);
    if (addonsText == "" || isNaN(addonsText) || addonsText.indexOf(".") != -1 || addons < 0 || addons > 3) {
        document.getElementById("addonsError").innerHTML = "Add-ons must be a whole number from 0 to 3.";
        valid = false;
    }

    if (valid == false) {
        return false;
    }

    let planFee = 0;
    if (plan == "Monthly") {
        planFee = 1500;
    }
    else if (plan == "Quarterly") {
        planFee = 4000;
    }
    else if (plan == "Yearly") {
        planFee = 14000;
    }
    let total = planFee + addons * 500;

    document.getElementById("finalMessage").innerHTML = "Welcome, " + fullName + "! Your " + plan + " membership starts on " + startDate + ". Total payable: " + total + " Taka.";

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("confirmPassword").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("addons").value = "";
    document.getElementById("plan").value = "";
    document.getElementById("mainTrainer").value = "";
    document.getElementById("backupTrainer").value = "";
    document.getElementById("morning").checked = false;
    document.getElementById("afternoon").checked = false;
    document.getElementById("evening").checked = false;
    document.getElementById("agreement").checked = false;
    document.getElementById("joinButton").disabled = true;

    return false;
}