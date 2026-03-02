let email=document.querySelector("#email")
let pass=document.querySelector("#pass")
let form=document.querySelector("form")
let passError=document.querySelector("#passwordError")
let emailError=document.querySelector("#emailError")
let result=document.querySelector("#resultMsg")

form.addEventListener("submit",(evt)=>{
    evt.preventDefault();
    emailError.textContent="";
    passError.textContent="";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
    let emailValid=emailRegex.test(email.value);
    let passValid=passwordRegex.test(pass.value);

    emailError.textContent=emailValid?"":"Invalid Email"
    passError.textContent=passValid?"":"Password is Weak"

    result.classList.remove("error","success")
    if(emailValid && passValid){
        result.classList.add("success")
        result.textContent="Email and Password are valid"
    }
    else{
        result.classList.add("error")
        result.textContent="Email or Password is not Valid"
    }
})
