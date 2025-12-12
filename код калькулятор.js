function displayButtonValue(value) {
    const display = document.querySelector('.resultwindow input');
    if (display.value === '0' || display.value === '') {
        display.value = value;
    } else {
        display.value += value;
    }
}

let justCalculated = false;

function initializeCalculator() {
    const numberButtons = document.querySelectorAll('.buttons button:not(:last-child)');
    numberButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonValue = this.textContent;
            const display = document.querySelector('.resultwindow input');

            if (justCalculated) {
                display.value = '0';
                justCalculated = false;
            }
            if (!isNaN(buttonValue) || buttonValue === '.') {
                displayButtonValue(buttonValue);
            }
        });
    });

    const clearButton = document.querySelector('.btn-onthetop');
    clearButton.addEventListener('click', function() {
        const display = document.querySelector('.resultwindow input');
        display.value = '0';
    });

    const backButton = document.querySelectorAll('.btn-onthetop')[1];
    backButton.addEventListener('click', function() {
        const display = document.querySelector('.resultwindow input');
        if (display.value.length > 1) {
            display.value = display.value.slice(0, -1);
        } else {
            display.value = '0';
        }
    });

    
    const operatorButtons = document.querySelectorAll('.btn-ontheEdge, .btn-onthetop:nth-child(3)');
    operatorButtons.forEach(button => {
        button.addEventListener('click', function() {
            const display = document.querySelector('.resultwindow input');
            const lastChar = display.value.slice(-1);
            if (justCalculated) {
            justCalculated = false;
            }
            if (!['+', '-', '*', '/', '%'].includes(lastChar)) {
                display.value += this.textContent;
            }
        });
    });

    const equalButton = document.querySelector('.buttons button:last-child');
    equalButton.addEventListener('click', function() {
    const display = document.querySelector('.resultwindow input');
    try {
        
        let expression = display.value;

        expression = expression.replace(
          /(\d+(\.\d+)?)(\s*)([+\-*/])(\s*)(\d+(\.\d+)?)%/g,
          function(match, a, _d1, _s1, op, _s2, b) {
            if (op === '+' || op === '-') {
              return `(${a}${op}(${a}*${b}/100))`;
            } else {
              return `(${a}${op}(${b}/100))`;
            }
          }
        );

        expression = expression.replace(/(\d+(\.\d+)?)%/g, '($1/100)');

        const result = eval(expression);

        if (!isFinite(result) || isNaN(result)) {
            display.value = 'нельзя на 0 делить, ты че!';
            setTimeout(() => display.value = '0', 1500);
        } else {
            display.value = result;
            justCalculated = true;
        }
        
    } catch (error) {
        
        display.value = 'Ошибка';
        setTimeout(() => display.value = '0', 1500); 
    }
});

}


document.addEventListener('DOMContentLoaded', initializeCalculator);

