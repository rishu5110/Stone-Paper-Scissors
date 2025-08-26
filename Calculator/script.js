let display=document.getElementById("display");

function appendToDisplay(value) 

{
    display.value += value;
    
}
function clearAll() {
    display.value = '';
}
function clearEntry() {
    display.value = display.value.slice(0, -1);
}
function calculate() 
{
    
        display.value = eval(display.value);
}
    

