const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
const noSymbol = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

let passBox = document.getElementById('pass1')
let passBoxTwo = document.getElementById('pass2')
let check = document.getElementById('check')
let passLength = document.getElementById('passlength')
document.getElementById('leftcopy').style.opacity = 0;
document.getElementById('rightcopy').style.opacity = 0;

function generatePass(){
    let password = []
    if(check.checked){
        for(let i = 0; i < passLength.value; i++ ){
            let preGen = Math.floor(Math.random() * characters.length)
            password.push(characters[preGen])
        }
        return password.join("")
    }else {
        for(let i = 0; i < passLength.value; i++){
            let preGen = Math.floor(Math.random() * noSymbol.length)
            password.push(noSymbol[preGen])
        }
        return password.join("")
    }
}
function displayPasswords(){
    passBox.textContent = generatePass()
    passBoxTwo.textContent = generatePass()
    document.getElementById('leftcopy').style.opacity = 0;
    document.getElementById('rightcopy').style.opacity = 0;
}
passBox.addEventListener("click", function(){
    copyPass()
})
function copyPass(){
     navigator.clipboard.writeText(passBox.textContent);
     document.getElementById('leftcopy').style.opacity = 100;
     document.getElementById('rightcopy').style.opacity = 0;
}
passBoxTwo.addEventListener("click", function(){
    copyPassTwo()
})
function copyPassTwo(){
     navigator.clipboard.writeText(passBoxTwo.textContent);
     document.getElementById('rightcopy').style.opacity = 100;
     document.getElementById('leftcopy').style.opacity = 0;
}