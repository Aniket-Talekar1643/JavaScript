function reversString(name) {
    if(typeof name !== 'string')
    {
        throw new Error("only strings are allowed");
    }
    //  console.log(name);
    let arr =name.split("");
    let rev = ''
    // console.log(arr[0]);
  
        for (let i = arr.length-1; i >= 0; i--) {
            rev += arr[i];
        }
        console.log(rev)

  
}
reversString("aniket");

// reversString(1111);