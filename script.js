let inputslider = document.getElementById("inputslider");
let slidervalur = document.getElementById("slidervalue");
let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");
let Numbers = document.getElementById("Number");
let Special = document.getElementById("Special");
let genbtn = document.getElementById("genbtn");
let passBox = document.getElementById("passbox");
let copyIcon = document.getElementById("copyicon");

slidervalur.textContent = inputslider.value;
inputslider.addEventListener('input', () => {
    slidervalur.textContent = inputslider.value;
});

genbtn.addEventListener('click', () => {
    passBox.value = generatePassword();
})

let upperChar = "ABCDEFGHIJKLMNOPQRSTUVWXTZ";
let Lowerchar = "abcdefghijklmnopqrstuvwxyz";
let allnumber = "0123456789";
let allsymbol = "!@#$%^&*:|?~";

function generatePassword() {
    let genPassword = "";
    let allChar = "";

    allChar += uppercase.checked ? upperChar : "";
    allChar += lowercase.checked ? Lowerchar : "";
    allChar += Numbers.checked ? allnumber : "";
    allChar += Special.checked ? allsymbol : "";

    if (allChar === "") {
        return genPassword;
    }

    let i = 1;
    while (i <= inputslider.value) {
        genPassword += allChar.charAt(Math.floor(Math.random() * allChar.length));
        i++;
    }
    return genPassword;

}

copyIcon.addEventListener('click', () => {
    if (passBox.value != "" || passBox.value.length >= 1) {
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText = "check";
        copyIcon.title = "Password Copied";
    }
});