import "./product.css";
import data from '../products.json';

const { products } = data;

export function Product() {
    return (
        <div className="product-container">
            {products.map((product) => (
                <div className="product">
                    <img id="product-image" src={product.image} alt='${product.name}+img' />
                    <p id="product-name">{product.name}</p>
                    <p style={{color:"Black"}}>quantity : {product.quantity}</p>
                    
                    <div className="btns">
                        <button id="buy-button">Buy</button>
                        <button id="sell-button">Sell</button>
                    </div>
                </div>
            ))}
        </div>
    );
}