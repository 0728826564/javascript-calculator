let display=document.getElementById("display");
function keysFct(value){
    display.value += value;
}
function clearDisplay(){
    display.value="";
}
function lastDel(){
    display.value=display.value.slice(0, -1);
}
function calculate(){
    try{
        display.value=eval(display.value);
    }catch{
        display.value="Synthax Error";
    }
}