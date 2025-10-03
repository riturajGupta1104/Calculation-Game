let firstNumber=document.getElementById("number_1"); //3
let secondNumber=document.getElementById("number_2");//4
let userInput=document.getElementById("inputElement");
let resultElement=document.getElementById("resultElement");
let randomNumber1=Math.ceil(Math.random()*100);
let randomNumber2=Math.ceil(Math.random()*100);
console.log("first random number is:",randomNumber1); //plus use karte hai toh string me ans store karta hai
console.log("second random number is:",randomNumber2); //comma lagate hai toh number me ans store karta hai
firstNumber.textContent=randomNumber1; //1
secondNumber.textContent=randomNumber2; //2

function reset(){
randomNumber1=Math.ceil(Math.random()*100);
randomNumber2=Math.ceil(Math.random()*100);
firstNumber.textContent=randomNumber1;
secondNumber.textContent=randomNumber2;
userInput.value="";
resultElement.textContent="";
resultElement.style.backgroundColor="white";

}

function check(){
   let inputValue=userInput.value;
   let inputValueInt=parseInt(inputValue);
   let firstNumberInt=parseInt(firstNumber.textContent); // yaha error hua tha .textContent nhi lagaya tha javascript element ko int me thodi convert kar sakta hai
   let secondNumberInt=parseInt(secondNumber.textContent);//aur yaha bhi 1,2 ko alag variable me store mhi kya tha aur directly 3,4 ko call kiya tha
let sum=firstNumberInt+secondNumberInt;
let sumInt=parseInt(sum);
if(inputValueInt===sumInt){
    resultElement.textContent="Congratulations! your answer is correct";
    resultElement.style.backgroundColor="green";
}
else{
    resultElement.textContent="OOPS! better luck next time";
    resultElement.style.backgroundColor="red";
}

}