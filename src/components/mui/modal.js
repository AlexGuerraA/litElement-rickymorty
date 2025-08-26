import { html, LitElement } from "lit-element";
import styles from "./modal-styles.js";

class MyModal extends LitElement {
    static get styles() {
        return [styles]
    }

    static get properties() {
        return{
            personaje: { type: Object }
        }
    }

    constructor() {
        super();
        this.personaje = {};
    }

    update(){
        super.update();
        console.log(this.personaje)
    }

    render() {
        return html`
            <dialog  id="my-modal">
                <h3>Detalle del personaje</h3>

                <div>
                    <img src="${this.personaje?.image}" alt="${this.personaje?.name}" />
                </div>

                <p>id: ${this.personaje?.id}</p>
                <p>Nombre: ${this.personaje?.name}</p>
                <p>Estado: ${this.personaje?.status}</p>
                <p>Especie: ${this.personaje?.species}</p>
                <p>Genero: ${this.personaje?.gender}</p>
                <p>Origen: ${this.personaje?.origin?.name}</p>
                <p>Ubicacion: ${this.personaje?.location?.name}</p>

            </dialog>
        `
    }

    open() {
        this.shadowRoot.getElementById('my-modal').showModal();
    }

    close() {
        this.shadowRoot.getElementById('my-modal').close();
    }
}

customElements.define('my-modal', MyModal);