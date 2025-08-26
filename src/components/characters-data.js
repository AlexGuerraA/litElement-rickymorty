import { LitElement, html } from "lit-element";
import "../components/mui/modal.js";

class CharactersData extends LitElement{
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

    connectedCallback(){
        super.connectedCallback();
        console.log(this.personajes)
    }

    _abrirModal(personaje){
        const mymodal = this.shadowRoot.querySelector('my-modal');
        this.personaje = personaje;
        mymodal.open();
    }
    
    render(){
        return html`
          <div>
            <h2>Personajes</h2>
            ${this.personajes.map(personaje => html`
                <span @click=${() => this._abrirModal(personaje)}>
                    <div>
                        <h3>${personaje.name}</h3>
                        <img src="${personaje.image}" alt="${personaje.name}" />
                    </div>
                </span>
            `)}

            <my-modal id="my-modal" .personaje=${this.personaje}></my-modal>
          </div>`;
    }

    
}

customElements.define('characters-data', CharactersData);