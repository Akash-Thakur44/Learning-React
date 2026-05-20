import productsData from "../../data/productsData";

//map of ProductsData
function Products() {
    return <div className="products-container">
        {productsData.map((product) => (
            <div key={product.id} className="product">
                {/*<img src={} />*/}
                <div className="product.name">{product.name}</div>
                <button>Add to Cart</button>
        </div>
    ))}
    </div>;
}