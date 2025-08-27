import { LitElement, html } from "lit-element";
import styles from "./favorite-btn-styles.js";

class FavoriteButton extends LitElement {
    static get styles() {
        return [styles]
    }

    static get properties() {
        return {
            favorites: { type: Array },
            personaje: { type: Object }
        }
    }

    constructor(){
        super();
        this.personaje = {};
    }

    update(){
        super.update();
        if(this.favorites.find(fav => fav.id === this.personaje.id)){
            const btn = this.shadowRoot.querySelector('.btn-favorite');
            if(btn){
                btn.classList.add('btn-favorite-active');
            }
        }else{
            const btn = this.shadowRoot.querySelector('.btn-favorite');
            if(btn){
                btn.classList.remove('btn-favorite-active');
            }
        }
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