import { LightningElement, track } from 'lwc';

export default class CalculateBMI extends LightningElement {
    cardTitle = 'BMI Calculator';
    
    @track bmiData = {
        weight: 0,
        height: 0,
        bmi: null
    };

    handleWeightChange(event) {
        this.bmiData.weight = parseFloat(event.target.value);
    }

    handleHeightChange(event) {
        this.bmiData.height = parseFloat(event.target.value);
    }

    calculateBMI() {
        try{
            if (this.bmiData.height > 0) {
                const heightInMeters = this.bmiData.height / 100; // convert cm to meters
                this.bmiData.bmi = (this.bmiData.weight / (heightInMeters * heightInMeters)).toFixed(2);
            } else {
                this.bmiData.bmi = null;
            }
        } catch (error) {
            console.error('Error calculating BMI:', error);
        }
    }

    get result() {
        if (this.bmiData.bmi === null) {
            return '';
        }
        return `Your BMI is: ${this.bmiData.bmi}`;
    }
}