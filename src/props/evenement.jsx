function List(props) {
  const users = [
    { id: 1, name: "Ibrahim" },
    { id: 2, name: "Souhaib" },
    { id: 3, name: "Wak Waaak" }
  ];

  const shout = (user) => {
    alert("Bonjour " + user.name);
    console.log(user);
  };

  return (
    <div>
      <h1>Liste des utilisateurs</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            <button onClick={() => shout(user)}>Click here!</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;
