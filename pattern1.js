function StarPattern1(number){
    for(let i=0;i<number;i++){

      var row=""
      for(let j=0;j<number;j++){
        row=row+"*";
      }
      console.log(row)
    }
   
}
StarPattern1(5)