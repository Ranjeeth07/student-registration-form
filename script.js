const form = document.getElementById("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let cpassword = document.getElementById("cpassword").value;
    let msg = document.getElementById("msg");

    // Empty fields
    if(name=="" || email=="" || phone=="" || password=="" || cpassword==""){
        msg.style.color="red";
        msg.innerHTML="Please fill all fields";
        return;
    }

    // Phone validation
    if(phone.length!=10 || isNaN(phone)){
        msg.style.color="red";
        msg.innerHTML="Enter valid 10 digit phone number";
        return;
    }

    // Password match
    if(password!==cpassword){
        msg.style.color="red";
        msg.innerHTML="Passwords do not match";
        return;
    }

    // Success
    msg.style.color="green";
    msg.innerHTML="Hello "+name+","+" Your Registration has been Successful!";
    
});