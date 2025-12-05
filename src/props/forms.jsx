import { useState } from 'react';

// function MyForm(){
//     const [name,setName] = useState("");
//     function handleChange(e) {
//     setName(e.target.value);
//   }
//   return(
//     <form action="">
//         <label htmlFor="">Enter your name :</label>
//         <input type="text" />
//     </form>
//   )
// }
function MyForm() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  return (
    <form>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={handleChange}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}
export default MyForm;
