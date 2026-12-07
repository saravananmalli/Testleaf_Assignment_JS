function stringOperations(){
    let name = "Assignment Details";
    let name1 = "Manipulate strings and use looping statements";
    let WLength = name.split(' ')[1].length;
    console.log(WLength);

    let WLength1 = name1.split(' ').slice(5).join(' ').length;
   
    console.log(WLength1);


}

stringOperations();