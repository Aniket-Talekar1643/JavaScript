function factorial(n){
    if(n < 0 || typeof n === 'string'){
        throw new Error("input number grater than zero and should be string ")
    }
   let fact=1;
   for(let i=1;i<=n;i++){
       fact *=i
   }
   console.log(fact)
}
// factorial('aksla');
factorial(2)


//using recursion

function recursion(n){
  if(n === 0 || n === 1 )return 1;
  return n * recursion(n-1);
}
console.log(recursion(3));