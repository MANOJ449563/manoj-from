function validateForm() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;

    if (name === "") {
        alert("Name field cannot be empty");
        return false;
    }
   
    if (email === "") {
        alert("Email field cannot be empty");
        return false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }

    if (mobile === "") {
        alert("Mobile number field cannot be empty");
        return false;
    }

    var mobilePattern = /^[0-9]{10}$/;
    if (!mobilePattern.test(mobile)) {
        alert("Mobile number must contain exactly 10 digits");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}
