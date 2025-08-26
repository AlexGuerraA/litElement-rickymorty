import { LitElement, html } from "lit-element";
import styles from "./favorite-btn-styles.js";

class FavoriteButton extends LitElement {
    static get styles() {
        return [styles]
    }

    static get properties() {
        return {
            personaje: { type: Object }
        }
    }

    constructor(){
        super();
        this.personaje = {};
    }

    update(){
        super.update();
    }

    _sendData(){
        const btn = this.shadowRoot.querySelector('.btn-favorite');
        btn.classList.toggle('btn-favorite-active');
         this.dispatchEvent(new CustomEvent('favorite-changed', {
            detail: { personaje: this.personaje },
            bubbles: true,
            composed: true
        }))
    }

    render() {
        return html`
            <button @click=${this._sendData} class="btn-favorite">\u2665</button>
        `
    }
}

customElements.define('favorite-btn', FavoriteButton);