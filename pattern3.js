function starPattern(num){
 
  for(let i=num;i>=1;i--){

    var row="";
    for(let k=1;k<=i;k++){
        row=row+"*"
    }
    console.log(row)
  }
}
starPattern(5)
