// Ia ma kaya ho rha ha is kay ander simple hum passowrd ko call kr rhy hain html kay through is ma Html kay ander is line ha (Input Type password ) us kay password word say call hoi ha 
let passwordInput = document.getElementById("password");

//Is kay ander hum password ko check kr rhy hain kay password strong ha ya weak ha is kay ander hum ne 5 conditions
//  lagai hain jese kay (Minimum 8 characters, One uppercase letter, One lowercase letter, One number, One special character)
//  ye 5 conditions hum ne lagai hain or ye check kr rhy hain kay password strong ha ya weak ha or ye sab hum ne html kay ander show kr rhy hain or ye sab hum ne javascript kay ander likha ha 
passwordInput.addEventListener("input", function(){


let password = passwordInput.value;


let length = document.getElementById("length");
let upper = document.getElementById("upper");
let lower = document.getElementById("lower");
let number = document.getElementById("number");
let special = document.getElementById("special");



if(password.length >= 8){

    length.innerHTML = "✅ Minimum 8 characters";
    length.style.color="lightgreen";

}
else{

    length.innerHTML="❌ Minimum 8 characters";
    length.style.color="white";

}




if(/[A-Z]/.test(password)){


    upper.innerHTML="✅ One uppercase letter";
    upper.style.color="lightgreen";


}
else{


    upper.innerHTML="❌ One uppercase letter";
    upper.style.color="white";


}




if(/[a-z]/.test(password)){


    lower.innerHTML="✅ One lowercase letter";
    lower.style.color="lightgreen";


}
else{


    lower.innerHTML="❌ One lowercase letter";
    lower.style.color="white";


}




if(/[0-9]/.test(password)){


    number.innerHTML="✅ One number";
    number.style.color="lightgreen";


}
else{


    number.innerHTML="❌ One number";
    number.style.color="white";


}




if(/[!@#$%^&*()_+\-={}[\]|:;<>,.?/]/.test(password)){


    special.innerHTML="✅ One special character";
    special.style.color="lightgreen";


}
else{


    special.innerHTML="❌ One special character";
    special.style.color="white";


}




});




// Funcation kay hissab say PAssword ko check kr rhy hain kay strong ha ya weak ha or ye sab hum ne html kay ander show kr rhy hain
function checkPassword(){


let password = passwordInput.value;


if(

password.length >=8 &&
/[A-Z]/.test(password) &&
/[a-z]/.test(password) &&
/[0-9]/.test(password) &&
/[!@#$%^&*()_+\-={}[\]|:;<>,.?/]/.test(password)

){


document.getElementById("result").innerHTML="🔐 Strong Password";
document.getElementById("result").style.color="lightgreen";


}

else{


document.getElementById("result").innerHTML="⚠️ Password is not secure";
document.getElementById("result").style.color="red";


}


}
// Toggle Use IN Hide Session 

let togglePassword = document.getElementById("togglePassword");

let password = document.getElementById("password");


togglePassword.addEventListener("click", function(){


if(password.type === "password"){


    password.type = "text";

    togglePassword.innerHTML = "seen";


}

else{


    password.type = "password";

    togglePassword.innerHTML = "Hide";


}


});