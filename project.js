const btn=document.querySelector(".btn1");
const input1=document.querySelector(".input1");
const input2=document.querySelector(".input2");
const output=document.querySelector(".output");
const condition=document.querySelector('#condition');
btn.addEventListener("click", ()=>{
    const height=input1.value/100;
    const weight=input2.value;
    checkpasswowrd(height,weight)
    
    const answer=weight/(height*height);
    // console.log(answer);
    output.value=answer;
if(answer<18.5)
{
    condition.innerHTML="under weight";

}
else if(answer>=18.5 && answer <=24.9){
    condition.innerHTML="normal weight";
}
else{
     condition.innerHTML="over weight";
}
   
})
function checkpasswowrd(height,weight){
     const regex=/^\d+(\.\d+)?$/;
    if(height===""){
       alert("height should not be empty")
       return false;
    }
    else if(weight===""){
        alert("weight should not be empty");
        return false;
    }
     
    else if(!regex.test(height) || !regex.test(weight) ){
        alert("the input is not valid");
       return false;
    }
    else{
        return true;
    }
}