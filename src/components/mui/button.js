import { LitElement } from "lit-element";

class Button extends LitElement {
    static get properties() {
        return {
            text: { type: String }
        }
    }

    constructor(){
        super();
        this.text = "Click me";
    }

    render() {
        return html`
            <button>${this.text}</button>
        `
    }
}

customElements.define('Button', Button);