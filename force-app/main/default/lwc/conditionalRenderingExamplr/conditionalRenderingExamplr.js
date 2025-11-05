import { LightningElement, track } from 'lwc';

export default class ConditionalRenderingExamplr extends LightningElement {
    @track isChecked = false;

    @track items = ['Item 1', 'Item 2', 'Item 3'];

    handleChange(event) {
        this.isChecked = event.target.checked;
    }
    handleClick() {
        alert('Button Clicked!');
    }   

        
}