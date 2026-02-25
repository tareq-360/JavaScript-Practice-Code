// function sum(a,b){
//     let Sum= a+b;
//     console.log("Sum of a and b = ",Sum);
// }

// sum(10,20);

// function isOdd(num){
//     return num%2===1;
// }

// const odd=isOdd(6);
// console.log("The Number is Odd =",odd);

// let a=10/3;
// let fix=a.toFixed(3);
// // let flt_cv=parseFloat(a);
// console.log(fix);

function newPrice(currentPrice, discount) {
    // Your code here
    if(typeof(currentPrice)==="number" && typeof(discount)==="number"){

        if(discount>0 && 100>discount){
            let getDisc=((currentPrice*discount)/100);
            let Number=(currentPrice-getDisc).toFixed(3);
            
            return Number;
            // console.log(Number);
            
        }
        else{
            return "Invalid";
            // console.log("Invalid");
        }
    }
    else{
        return "Invalid";
        // console.log("Invalid");
    }

}

newPrice(110,3);


