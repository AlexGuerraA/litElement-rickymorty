import { css } from "lit-element";

export default css`
    .container {
        display:grid;
        grid-template-columns: repeat(12, 1fr);  
        width: 100%;     
        margin: 0 auto; 
        padding: 0 15px; 
        box-sizing: border-box; 
        gap: 10px;
         word-break: break-word; 
    }
    .container img {
        max-width: 100%;   
        height: auto;      
        display: block;    
    }
    .col-3{
        grid-column: span 3 ;
    }
    .col-12{
        box-sizing: border-box; 
        grid-column: span 12 ;
    }
        
`