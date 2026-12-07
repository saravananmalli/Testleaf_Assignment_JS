function reverceString(name){
    let str = name.split('');
    let revname = ''

    for(let i=str.length -1; i>=0; i--){
        revname +=str[i]
    }
    

    if(name === revname){
       console.log('Printing same name')
    }else{
        console.log(revname);
    }
}
reverceString("saravanan")