import { LitElement, html } from "lit-element";

class CharactersData extends LitElement{
    static get properties(){
        return {
            personajes: { type: Array },
            favorites: { type: Array }
        }
    }
    constructor(){
        super();
        this.personajes = [];
        this.favorites = [];
    }

    connectedCallback(){
        super.connectedCallback();
        console.log(this.personajes)
    }
    
    render(){
        return html`
          <div>
            <h2>Personajes</h2>
            ${this.personajes.map(personaje => html`
              <div>
                <h3>${personaje.name}</h3>
                <img src="${personaje.image}" alt="${personaje.name}" />
              </div>
                `)}
          </div>`;
    }
}

customElements.define('characters-data', CharactersData);