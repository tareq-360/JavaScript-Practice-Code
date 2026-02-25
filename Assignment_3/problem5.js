function analyzeText(text) {
    // Your code here

    let bigWord="";
    let wordCunt=0;
    if(typeof(text)==="string"){
        let word= text.split(" ");
        for (let words of word){
            wordCunt+=words.length;
            if(bigWord.length<words.length){
                bigWord=words;
            }
            
        }
    }
    else{
        return "Invalid";
        // console.log("Invalid");
    }
    if(text.length===0){
        return "Invalid";
    }
    let info =(
        {"longwords":bigWord,"token":wordCunt}
    )
    // console.log(bigWord);
    // console.log(wordCunt);
    // console.log(info);
    return info;

}