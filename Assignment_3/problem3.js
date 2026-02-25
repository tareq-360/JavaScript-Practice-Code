function finalScore(omr) {
    //write your code here
    let total_score = omr.right+omr.wrong+omr.skip;
    if(total_score===100){
        let w_a=omr.wrong*0.5;
        let final_ans= omr.right-w_a;
        return Math.round(final_ans);
    }
    else{
        return ("Invalid");
    }
    
}
let core=({
    "right":30,"wrong":30, "skip":40
});
finalScore(core);