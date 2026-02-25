console.log("js Loading");

document.getElementById('txt-btn').addEventListener('click',function(){
    const commentedTxt=document.getElementById('text-area');
    console.log("Comment Posted");
    // console.log(commentedTxt.value);
    const newPara=document.createElement('p');
    newPara.classList.add('para-style')
    const commentContainer= document.getElementById('comments');
    newPara.innerText=commentedTxt.value;
    commentContainer.appendChild(newPara);

    commentedTxt.value='';
    
    
    console.log(commentContainer);
})