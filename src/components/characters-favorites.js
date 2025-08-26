import { html, LitElement } from "lit-element";

class CharactersFavorites extends LitElement{
    static get properties(){
        return{
            favorites: {type:Array}
        }
    }

    constructor(){
        super();
        this.favorites = [];
    }

    render(){
        return html`
            <div>
                ${this?.favorites ? this.favorites.map(fav => html`
                    <div>
                        ${fav.name}
                    </div>
                `):html`<p>No hay personajes favoritos</p>`}
            </div>
        `
    }
}

customElements.define('characters-favorites', CharactersFavorites);