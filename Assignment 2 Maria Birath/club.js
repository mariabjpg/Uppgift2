const enterBtn = document.getElementById("enterBtn");
const ageInput = document.getElementById("age");
const vipcheckbox = document.getElementById("vip");

enterBtn.addEventListener("click", () => {
 const age = parseInt(ageInput.value, 10);
 const vip = vipcheckbox.checked;   
    console.log("click");
if (age >= 18 ||  vip){
    alert("Välkommen in")
}
else {
    alert("Tyvärr du är för ung.");
}   
});

let vip = false;
let age = 17;
 if (vip) {
    alert("Welcome in my best VIP customer :)")
 }
 else if (age>=18) {
    alert("Access granted");
 }
 else  {
    alert ("Access denied");
 }
