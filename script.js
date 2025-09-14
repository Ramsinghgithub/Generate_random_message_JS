let adviceParaEl=document.getElementById('para');
let buttonEl=document.querySelector('button')
let url='https://api.adviceslip.com/advice';

// console.log(h1)

let fetching=async()=>{
    let details=await fetch(url+"?random="+Math.random());
    let slip=await details.json();
    // console.log(slip)
    let advice=slip.slip.advice
    console.log(advice)

    adviceParaEl.innerText=advice
}

buttonEl.addEventListener("click",fetching)
