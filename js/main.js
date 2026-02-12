

// create calculator
function calculator(x,y, opra) {
 if(opra == "+")
  return x+y;
 
 else if (opra =="-")
  return x-y;

 else if (opra =="*")
  return x*y;

  else if (opra =="/")
  return x/y;
 
  else return "invaliad operation";
  
}

var num1=+prompt("enter first num")
var num2=+prompt("enter second num")
var operation=prompt("enter operation (+,-,*,/)")

var result=calculator(num1,num2,operation)
console.log(result)

















































