function login(){

let email=document.getElementById("email").value
let pass=document.getElementById("password").value

if(email=="admin@gmail.com" && pass=="1234"){
alert("Login successful")
}
else{
alert("Invalid login")
}

}

function forgotPassword(){
alert("Reset link sent to email")
}

function searchFish(){

let input=document.getElementById("search").value.toLowerCase()

let cards=document.querySelectorAll(".card")

cards.forEach(function(card){

if(card.innerText.toLowerCase().includes(input)){
card.style.display="block"
}
else{
card.style.display="none"
}

})

}