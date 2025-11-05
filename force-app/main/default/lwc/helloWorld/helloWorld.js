import { LightningElement, track } from 'lwc';

export default class HelloWorld extends LightningElement {
    @track greeting = 'Hello World!';

    handleChange(event) {
        this.greeting = `Hello ${event.target.value}!`;
    }
}