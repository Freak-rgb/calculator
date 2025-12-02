function clearDisplay(){
    document.getElementById('display').value = '';
}

function appendToDisplay(value){
    document.getElementById('display').value += value;
}


function calculate(){
    const display = document.getElementById('display');
    try {
        const convertedExpression = display.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/±/g, '+-')
        display.value = eval(convertedExpression);
    } catch (error) {
        display.value = 'Error';  
    }
}