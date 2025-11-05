import { LightningElement, track } from 'lwc';

export default class SimpleCalculator extends LightningElement {
    firstNumber;
    secondNumber;
    @track resultMessage; // current result string
    @track previousResult = [];
    @track showPreviousResultToggle = false;
    operator = '';

    handleFirstNumberChange(event) {
        this.firstNumber = event.target.value;
    }

    handleSecondNumberChange(event) {
        this.secondNumber = event.target.value;
    }

    calculate(operator) {
        this.operator = operator;
        let result;

        switch (operator) {
            case '+':
                result = parseFloat(this.firstNumber) + parseFloat(this.secondNumber);
                break;
            case '-':
                result = parseFloat(this.firstNumber) - parseFloat(this.secondNumber);
                break;
            case '*':
                result = parseFloat(this.firstNumber) * parseFloat(this.secondNumber);
                break;
            case '/':
                result = parseFloat(this.firstNumber) / parseFloat(this.secondNumber);
                break;
        }

        // Build result string
        this.resultMessage = `Result of ${this.firstNumber} ${this.operator} ${this.secondNumber} is: ${result}`;

        // Save into previous results
        this.previousResult = [...this.previousResult, this.resultMessage];
    }

    handleAdd() {
        this.calculate('+');
    }

    handleSubtract() {
        this.calculate('-');
    }

    handleMultiply() {
        this.calculate('*');
    }

    handleDivide() {
        this.calculate('/');
    }

    handleShowPreviousResultToggle(event) {
        this.showPreviousResultToggle = event.target.checked;
    }
}
