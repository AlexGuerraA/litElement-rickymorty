import { css } from "lit-element";

export default css`
    dialog {
        max-width: 400px;
        height: 90vh;
      border: none;
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    }

    dialog::backdrop {
      background: rgba(0, 0, 0, 0.5);
    }

    button {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }

    .abrir {
      background: #6200ea;
      color: white;
    }

    .cerrar {
      background: #ccc;
    }

    #button-id{
        position: absolute;
        top: 10px;
        right: 10px;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
    }
`