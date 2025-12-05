import { useState } from 'react';

function Counter(){
    const [nombre,setNombre] = useState(4);
    const style = {
        display:"flex",
        gap:"30px",
        justifyContent:"center"
    }
    const style2 ={
        backgroundColor:"gray",
        width:"fit-content",
        padding:"30px",
        borderRadius:"30px"

    }
    return(
        <div style={style2}>
            <h1>CLICKER COUNTER</h1>
        <div style={style}>
            
        <h2><button type='button'
        onClick={() => setNombre(nombre +1)}
        > 
        +
        </button></h2>
        <h1>{nombre}</h1>
         <h2><button type='button'
        onClick={() => setNombre(nombre -1)}
        > 
        -
        </button></h2>
        
        </div>
        </div>
    )
}
export default Counter;