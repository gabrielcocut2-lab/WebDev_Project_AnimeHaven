function validateForm() {
    event.preventDefault();

    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;

    if(fullname == "" || email == "") {
        alert("Name and Email are required");
    }
    else{
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) {
            alert("Please enter a valid email address");
        }
    }
}
