function reverseString(){
    let name = "Saravanan";
    let revName = '';

    for(let i= name.length -1; i>=0; i--){
         revName += name[i];
    }
    console.log(revName);
}

reverseString();
