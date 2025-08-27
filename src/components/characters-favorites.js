import { html, LitElement } from "lit-element";
import styles from "./characters-favorites-styles.js";
import "../components/mui/modal.js";
import "./mui/favorite-delete.js";

class CharactersFavorites extends LitElement{
    static get styles() {
        return [styles]
    }
    static get properties(){
        return{
            favorites: { type:Array },
            personaje: { type: Object } 
        }
    }

    constructor(){
        super();
        this.favorites = [];
        this.personaje = {};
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
        console.log("here",this.favorites)
        return html`
            <div class="container">
                ${this?.favorites ? this.favorites.map(fav => html`
                    <div class="col-2">
                        <span @click=${() => this._abrirModal(fav)}>
                           <img src=${fav.image} alt=${fav.name}/>
                        </span>
                        <favorite-btn-delete @favorite-deleted=${this._handleFavoriteChanged} .personaje=${fav}></favorite-btn-delete>
                        ${fav.name}
                    </div>
                `):html`<p>No hay personajes favoritos</p>`} 
            </div>
            <my-modal id="my-modal" .personaje=${this.personaje}></my-modal>
        `
    }
}

customElements.define('characters-favorites', CharactersFavorites);