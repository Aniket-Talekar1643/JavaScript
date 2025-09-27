function starPattern(num){
    for(let i=0;i<=num;i++){

        var row="";
        for(let j=0;j<i;j++){
            row=row+"*"

        }
        console.log(row);
    }
}
starPattern(5)