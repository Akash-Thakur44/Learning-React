import productsData from "../../data/products.json";

import "./Products.css";

//map of ProductsData
function Products() {
    return (<div className="products-container">
        {productsData.map((product) => (
            <div key={product.id} className="product">
                {<img 
                src={require(`../../assets/${product.image}`)}
                alt = {product.name} 
                />}
                <div className="product-name">{product.name}</div>
                <button className="yellow-button">Add to Cart</button>
        </div>
    ))}
    </div>
    );
}

export default Products;