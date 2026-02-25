console.log("Js Added");

document.getElementById('input').addEventListener('keyup',function(event){
    
    const tex=event.target.value;
    console.log(tex);

    // const inputTxt=document.getElementById('input');
    // console.log(inputTxt.value);
    const en=document.getElementById('del-btn');
    if(tex==="delete"){
        en.removeAttribute('disabled')
        console.log("Delete Success");

        document.getElementById('del-btn').addEventListener('click',function(){
            const frstHeading= document.getElementById('heading');
            frstHeading.style.display='none';
            
        })
    }
    else{
        en.setAttribute('disabled',true);
        console.log("Wrong Word");
    }
})
