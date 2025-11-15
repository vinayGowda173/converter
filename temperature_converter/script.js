input=document.getElementById("temp");
option=document.querySelector("select");
button=document.querySelector("button");
result=document.getElementById("result");
error=document.getElementById("error")
reset=document.getElementById("reset")
button.addEventListener("click",()=>{
   if(option.value==="celsius"){
    const cel=parseFloat(input.value);
    const rel=(cel*(9/5)+32)%100;
     var res=`${rel.toFixed(2)}\u00B0F`;
   }
   else if(option.value==="Fahrenheit"){
    const fah=parseFloat(input.value);
    const rel1=(fah-32)*(5/9)%100;
     var res=`${rel1.toFixed(2)}\u00B0C`;
   }
    if(input.value==='Undefined'||option.value==="select"||result.value==="Undefined")
    {
     error.innerText="enter the correct value";
     result.value="";
     error.style.backgroundColor="red";
    }
    else{
      result.value=res;
      error.style.opacity=0;
    }
    res=0;
})
function  resetall(){
  input.value="";
  result.value="";
  option.value="select";
  error.style.opacity=0;
}
 reset.addEventListener("click",resetall)
 
