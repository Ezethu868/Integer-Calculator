function calculate(){
    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);

    let output=document.getElementById("output");

    if(num1>num2){
        output.innerHTML="First number is greater";
    }
    else if(num1<num2){
        output.innerHTML="Second number is greater";
    }
    else{
        output.innerHTML="Both numbers are equal";
}

}