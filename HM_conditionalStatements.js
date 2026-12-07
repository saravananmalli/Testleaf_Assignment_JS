//fs else statement

/* function  launchBrowser(browserName){
    
    if(browserName==='chrome'){
        console.log('Display Chrome')
    }else{
        console.log('Wrong')
    }
}
launchBrowser('smoke');  */

//switch case statement
function runTests(browserName){

    switch(browserName){
        case 'smoke':
            console.log('Printed smoke');
            break;
        case 'sanity':
            console.log('Printed sanity');
            break;
        case 'regression':
            console.log('Printed regression');
            break;

    }
}
runTests("smoke"); 