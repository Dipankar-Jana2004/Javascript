// normal function

function primeNum(num){
    if(num <=1){
        return false;
    }

    for(let i=2; i<=Math.sqrt(num); i++){
        if(num%i===0){
            return false;
        }
    }
    return true;
}

let n=29;
let res=primeNum(n);
console.log(n + (res ? "is prime" : "is not prime"));
