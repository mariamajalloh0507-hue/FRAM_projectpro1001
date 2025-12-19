import ProductCard from "../src/components/ProductCard";
import products from "../src/data/products.json";

type Product = {
  id: string;
  name: string;
  price: string;
  weight: string;
  image: string;
};

export default function ProductsPage() {
  const list: Product[] = products;

  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">FRAM</h1>
        <h2 className="pageSubtitle">POPULAR PRODUCE</h2>
      </header>

      <main className="pageBody">
        <div className="prodGrid">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => alert(`${p.name} added (demo)`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}