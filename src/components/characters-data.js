import { LitElement, html } from "lit-element";
import "../components/mui/modal.js";
import "./mui/favorite-btn.js";
import styles from "./characters-data-styles.js";

class CharactersData extends LitElement{
    static get styles() {
       return [styles]
    }

    static get properties(){
        return {
            personajes: { type: Array },
            favorites: { type: Array },
            personaje: { type: Object}
        }
    }
    constructor(){
        super();
        this.personajes = [];
        this.favorites = [];
    }

    update(){
        super.update();
    }

    _abrirModal(personaje){
        const mymodal = this.shadowRoot.querySelector('my-modal');
        this.personaje = personaje;
        mymodal.open();
    }

    _handleFavoriteChanged(e){
        const personaje = e.detail.personaje;
        if(this.favorites.find(fav => fav.id === personaje.id)){
            this.favorites = this.favorites.filter(fav => fav.id !== personaje.id);
        }else{
            this.favorites =[...this.favorites, personaje];
        }
        this._sendData();
    }

    _sendData(){
        this.dispatchEvent(new CustomEvent('favorites-updated', {
            detail: { favorites: this.favorites },
            bubbles: true,
            composed: true
        }))
    }
    
    render(){
        return html`
          <div class="container">
            <div class="col-12">
                <h2>Personajes</h2>
            </div>
            ${this.personajes.map(personaje => html`
                <div class="col-3">
                    <favorite-btn @favorite-changed=${this._handleFavoriteChanged} .favorites=${this.favorites} .personaje=${personaje}></favorite-btn>
                    <span>${personaje.name}</span>
                    <span @click=${() => this._abrirModal(personaje)}>
                        <div>
                            <img src="${personaje.image}" alt="${personaje.name}" />
                        </div>
                    </span>
                </div>
            `)}

            <my-modal id="my-modal" .personaje=${this.personaje}></my-modal>
          </div>`;
    }

    
}

customElements.define('characters-data', CharactersData);