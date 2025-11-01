import MiBoton from "./components/MiBoton";
// voy en el curso 23
const App = () => {
  const user = {
    username: "",
    email: "ola@ola.com",
    imgUrl: "https://i.pravatar.cc/150?img=3",
    loggedIn: true,
  };

  if (!user.loggedIn) {
    return <p>no se inicio sesion</p>;
  }

  return (
    <>
      <h1>hola {user.username ? user.username : 'Usuario'}
      </h1>
      <h2>{user.email}</h2>
      <img src={user.imgUrl} alt={`imagen - ${user.username}`} width="100" />
      <MiBoton></MiBoton>
      <MiBoton></MiBoton>
    </>
  );
};

export default App;
