function validOtp(otp) {
    // Your code here
    
    let typ= typeof(otp);
    if(typ==="string"){
        if((otp.length>=8) && (otp.startsWith("ph",0))){
            console.log("hooh");
            return true;
            
        }
        else{
            console.log("nooh");
            return false;
        }
    }
    else{
        console.log("Invalid");
    }
    // console.log(typ);
}

// validOtp(12345678);
// validOtp(12345678);
validOtp(["ph-10985"])

