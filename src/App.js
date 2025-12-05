import logo from './logo.svg';
import './App.css';
// import Header from './tp1-exo-supp/header.jsx';
// import Contenu from './tp1-exo-supp/contenu.jsx';
// import Footer from './tp1-exo-supp/footer.jsx';

import Header from './profile/header.jsx';
import Father from './props/father.jsx';
import Son from './props/son.jsx';

import State from './props/state.jsx';


import Evenement from './props/evenement.jsx';

import Revision from './profile/revision.jsx';

function App() {
  // let position = {
  //   display:"flex",
  //   justifyContent:"center",
  //   gap:"40px"
  // }
  const connect = true;

  return (
    
    // <div className="App">
    //  <center /> <Header /><center/>  
    // <div style={position}>
    //    <Contenu />
    //     <Contenu />
    //      <Contenu />
    //   </div>
    // <Footer />
    // </div>
    
    <div>

      {/* <Header /> */}
      
      
      {/* {connect ? <Father nom="client"></Father> : <Son nom="visiteur"></Son>} */}
      
      <State />

      <Revision name="ibrahim" email="ibrahim@gmail.com" text="salam khoti leezaz"/>
    </div>
    
  );
}
export default App;


// function List(props) {
//   const users = [
//     { id: 1, name: "Ibrahim" },
//     { id: 2, name: "Souhaib" },
//     { id: 3, name: "Wak Waaak" }
//   ];

//   const shout = (user) => {
//     alert("Bonjour " + user.name);
//     console.log(user);
//   };

//   return (
//     <div>
//       <h1>Liste des utilisateurs</h1>
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             {user.name}
//             <button onClick={() => shout(user)}>Click here!</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default List;




