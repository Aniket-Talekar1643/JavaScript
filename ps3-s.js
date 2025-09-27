function FindBigNumber(a, b, c) {
    if(a===b && a===c){
        console.log("All Numbers are equal");
    }
    if (a > b && a > c) {
        console.log('first number is greatter than other numbers = ' + a)
    }
    else if (b > a && b > c) {
        console.log('second number is greatter than other numbers = ' + b)
    }
    else {
        console.log('third number is greatter than other numbers = ' + c)
    }
}
FindBigNumber(1200, 1200, 1200)