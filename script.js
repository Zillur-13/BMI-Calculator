

 const bmiCalculation = () =>{
    let age = Number(document.querySelector('#age').value)
    let weight = parseFloat(document.querySelector('#weight').value)
    let height = parseFloat(document.querySelector('#height').value /100)
    let displayShow = document.querySelector('#displayShow')



   if(age == '' || weight == '' || height == ''){
    displayShow.textContent = 'please enter a valid input';
    return
   }
    

   let bmi = weight / (height * height)  // calculate BMI..
   let bmiCatagory = getBMICatagory(bmi) // function call

  
    displayShow.innerHTML = `
    
     <p>Your Age is : ${age}</p>
     <p>Your BMI is : ${bmi.toFixed(1)}</p>
     <p>You are : ${bmiCatagory}</p>
    
    `
 }


 const getBMICatagory = (bmi) =>{

    if(bmi<=18.5){
        return 'Underweight'
    }else if(bmi>=18.5 && bmi<25 ){
        return 'Normal weight'
    }else if(bmi>=25 && bmi<30){
       return 'Overweight'
    }else{
        return 'Your are obesity'
    }
 }