import ProductItem from "./components/ProductItem";

const App = () => {

  const products = [
    { title: "Col", id: 1},
    { title: "Ajo", id: 2},
    { title: "Manzana", id: 3},
  ];

  return (
    <div>
      <h1>Listas</h1>
      <ul>
        <li>
          {products.map((product) => {
            return(
              <ProductItem key={product.id} title={product.title} id={product.id} />
            )
          })}
        </li>
      </ul>
    </div>
  );
};

export default App;
