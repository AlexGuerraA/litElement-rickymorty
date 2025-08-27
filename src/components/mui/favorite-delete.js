import { LitElement, html } from "lit-element";

class FavoriteButtonDelete extends LitElement {
    static get properties() {
        return {
            personaje: { type: Object } 
        };
    }

    constructor() {
        super();
        this.personaje = {};
    }

    _sendData(){
        const btn = this.shadowRoot.querySelector('.btn-delete');
        btn.classList.toggle('btn-delete-active');
         this.dispatchEvent(new CustomEvent('favorite-deleted', {
            detail: { personaje: this.personaje },
            bubbles: true,
            composed: true
        }))
    }

    render() {
        return html`
            <button @click=${this._sendData} class="btn-delete">\u2715</button>
        `
    }
}

customElements.define('favorite-btn-delete', FavoriteButtonDelete);