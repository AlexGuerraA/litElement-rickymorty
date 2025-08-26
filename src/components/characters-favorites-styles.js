import { css } from "lit-element";

export default css`
    .container{
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 10px;
    }
    .container img{
        width: 100%;
    }
    .col-2{
        grid-column: span 2;
    }
`