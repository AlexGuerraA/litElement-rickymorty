import { html, LitElement } from "lit-element";

class Modal extends LitElement {
    static get properties() {
        return{
            personaje: { type: Object }
        }
    }

    constructor() {
        super();
        this.personaje = {};
    }

    render() {
        return html`
            hola
        `
    }
}

customElements.define('modal', Modal);