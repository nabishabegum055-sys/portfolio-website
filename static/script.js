const text="Professional Web Developer";

let i=0;

function typing(){

document.getElementById("typing").innerHTML=text.slice(0,i);

i++;

if(i<=text.length){
setTimeout(typing,100);
}

}

typing();