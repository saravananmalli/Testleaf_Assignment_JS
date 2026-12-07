function checkBrowserVersion(){
    let browser = "Chrome";
    waitingdata(browser);
}

function waitingdata(data){
    setTimeout(()=>{
        console.log('3 secodns wait');
        console.log(data)
    },3000)
    
}

checkBrowserVersion()