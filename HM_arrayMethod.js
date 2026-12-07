 function ArrayMethod(){
    let arraydata=[12,54,'Saravanan',123,'test','demo'];

    arraydata.push('test1'); //remove last element into array
    arraydata.pop(); //remove last element into array
    arraydata.shift(); //remove first element into array
    arraydata.unshift('test2'); //add first element into array
    arraydata.reverse(); //to reverse the array
    arraydata.sort(); //to reverse the array

    console.log(arraydata);

    let checkelement = arraydata.includes('test'); // to check whether an element exists
    let position = arraydata.indexOf(123); //to find the position of an element
    let arraytosrting = arraydata.join(','); //to convert array into string

    console.log(checkelement);
    console.log(position);
    console.log(arraytosrting);


}

ArrayMethod(); 

/* function findout(){
    let fullname = 'Saravanan Kumar Sara';
    let mid = fullname.split(' ')[1];
    let lastname = fullname.split(' ').slice(1).join(' ');
    let reversename = lastname.split('').reverse().join('');
    console.log(mid);
    console.log(lastname);
    console.log(reversename);
}

findout(); */