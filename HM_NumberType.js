//Number Type using if elase statemts

/* function NumberType(number){

    if(number>0){
        console.log('Given number is positive')
    }else if(number<0){
        console.log('Given number is Negative')
    }else{
        console.log('Given number is Neutral')
    }
}

NumberType(0) */

//Number Type using switch statemts

function NumberTypeSwitch(number){
    switch (true){
        case (number>0):
            console.log('Given number is positive');
            break;
        case (number<0):
             console.log('Given number is Negative');
             break;
        case (number==0):
             console.log('Given number is Neutral')
             break;
    }
}

NumberTypeSwitch(-2);