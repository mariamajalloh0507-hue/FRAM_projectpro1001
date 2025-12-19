type Product = {
  id: string;
  name: string;
  price: string;
  weight: string;
  image: string;
};

type Props = {
  product: Product;
  onAdd?: () => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <article className="prodCard">
      <div className="prodCard__imgWrap">
        <img className="prodCard__img" src={product.image} alt={product.name} />

        <button
          className="prodCard__btn"
          type="button"
          onClick={onAdd}
          aria-label={`Add ${product.name} to basket`}
        >
          Add to basket ↑
        </button>
      </div>

      <div className="prodCard__meta">
        <div className="prodCard__row">
          <span className="prodCard__name">{product.name}</span>
          <span className="prodCard__price">{product.price}</span>
        </div>
        <div className="prodCard__weight">{product.weight}</div>
      </div>
    </article>
  );
}