import { LitElement, html } from "lit-element";
import styles from "./home-page-styles";
import "../../components/characters-data.js";
import "../../components/characters-favorites.js";

class HomePage extends LitElement {
  static get styles() {
    return [styles]
  }

  static get properties() {
    return {
      data: { type: Object },
      isLoading: { type: Boolean },
      error: { type: String },
      favorites: {type:Array}
    }
  }

  constructor() {
    super()
    this.data = []
    this.isLoading = true
    this.error = null,
    this.favorites = []
  }

  connectedCallback(){
    super.connectedCallback()
    this.fetchData()
  }

  async fetchData(){
    try{
      const res = await fetch("https://rickandmortyapi.com/api/character/")
      this.data = await res.json()
    }catch(error){
      this.error = error.message
    }finally{
      this.isLoading = false
    }
  }

  update(){
    super.update()
  }

  _handleFavoritesChanged(e){
    this.favorites = e.detail.favorites;
  }

  render() {
    return html`
      <header>
        <img src="../../public/logotype.png" />
        <h1>Training</h1>
      </header>
      <main>
        <section>
          <h1>Requisitos minimos</h1>
          <ul>
            <li>Realizar una petición al siguiente <a href="https://rickandmortyapi.com/api/character/" target="_blank" rel="noopener noreferrer">endpoint</a> para obtener una lista de personajes</li>
            <li>Renderizar en un componente llamado character-data la image y nombre de cada personaje</li>
            <li>Cuando se haga clic en la imagen del personaje, se debe mostrar un modal con datos más detallados del personaje</li>
          </ul>
        </section>
        <section>
          <h1>Requisitos deseables</h1>
          <ul>
            <li>En el componente character-data, agregar un botón que permita añadir y eliminar el personaje a una lista de favoritos</li>
            <li>Crear un botón que muestre la lista de favoritos</li>
            <li>La lista de favoritos debe ser un nuevo componente llamaddo character-favorites</li>
            <li>Poder eliminar personajes desde la lista de favoritos</li>
            <li>Al dar clic en un personaje desde la lista de favoritos, se debe mostrar el modal con el detalle del personaje</li>
          </ul>
        </section>
        ${ this.isLoading ? html`<p>Cargando...</p>` : html`
          <section>
            <h1>Lista de personajes favoritos</h1>
            <characters-favorites @favorites-updated=${this._handleFavoritesChanged}  .favorites=${this.favorites}></characters-favorites>
          </section>
          <section>
            <characters-data @favorites-updated=${this._handleFavoritesChanged} .personajes=${this.data.results} .favorites=${this.favorites}></characters-data>
          </section>
        `}
        
      </main>
    `
  }

}

customElements.define("home-page", HomePage)