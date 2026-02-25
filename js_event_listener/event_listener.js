console.log("Js Added");

const title=document.getElementById('pageTitle');
// console.log(title.innerText);

const btn=document.getElementById('title-change-btn');
// console.log(btn);

btn.addEventListener('click',function(){
    console.log("Button Clicked");
    title.innerText='Welcome To The Landing Page ';
})

document.getElementById('inputBtn').addEventListener('click',function(){
    const name= document.getElementById('nameInput');
    const nameValue= name.value;

    console.log(nameValue);

    document.getElementById('user').innerText=nameValue;
})