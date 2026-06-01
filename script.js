let showDisplay=document.querySelector("#display");
let allCalBtn=document.querySelectorAll('button');
allCalBtn.forEach((myBtn)=>{
    myBtn.addEventListener("click",()=>{
        if(myBtn.innerText=="AC"){
            showDisplay.value="";
        }
        else if(myBtn.innerText=="DEL"){
            showDisplay.value=showDisplay.value.slice(0,-1);

        }
        else if(myBtn.innerText=="="){
            try{
                showDisplay.value=eval(showDisplay.value);
            }
            catch{
                showDisplay.value="Error";
            }
            

        }
        else{
            let lastChar=showDisplay.value.slice(-1);
            if(
                ["+","-","*","/"].includes(lastChar)
                &&
                ["+","-","*","/"].includes(myBtn.innerText)
            ){
                return;
            }
            let currentNumber=showDisplay.value.split(/[\+\-\*\/]/).pop ();
            if(myBtn.innerText=="."&&
                currentNumber.includes(".")
            ){
                return;
            }
            showDisplay.value+=myBtn.innerText;

        }
        
    });
});