function primeNumber(){
    let prime = [];
    for(let i=1; i<=100; i++){
       for(let j = 2; j <=i; j++){
        if(j%i ==0){
           
            prime.push(j).join(',');
            console.log(prime); 
        }
       } 
    }
}
primeNumber()