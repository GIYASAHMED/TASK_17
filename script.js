//📌// Q is Create a js function that performs division using promises. The function should handle cases such as division by zero and return the result or an ppropriate error message.

// First we are trying to solve this question using normal callback function, thats call callback hell 😈


function division(num1, num2, callback){
  if(num1 == 0 || num2 == 0){
    console.log("Division by 0 is not allowed");
    return
  }
  callback(num1,num2)
}

function division2(num1, num2, callback){
  if(num1 > num2){
    console.log(num1 / num2)
  }
  callback()
}

function division3(){
 console.log('Calculation completed')
}


division(10,5, (num1,num2)=>{
  division2(num1,num2, ()=>{
    division3()
  })
})



console.log("⭐️ Second option for Rreadability version")

// Second option for Rreadability version
let prompt1 = Number(prompt("Enter a number1"));
let prompt2 = Number(prompt("Enter a number2"));


const promiseTest = (num1,num2)=>{
  return new Promise((resolve, reject)=>{
    if(num2 == 0){
      reject("Divided by zero is not accepted ⚠️")
    }else if(num1 > num2){
      resolve(num1 / num2)
    }else{
      reject("num1 should greater than num2")
    }
  })
}

promiseTest(prompt1,prompt2).then((result)=>{
  console.log(result)
})
.catch((err)=>{
  console.log(err)
})