import { useState, useEffect } from 'react';

const Productlist = () => {

    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        const resp = await fetch("https://dummyjson.com/products");

        if (!resp.ok) {
            throw new Error("Products not able to fetch");
        }

        const data = await resp.json();

        console.log(data.products);
        setProducts(data.products);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <h1>Total {products.length} products found</h1>

            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.title}</h3>
                    <p>Price: ${product.price}</p>
                </div>
            ))}
        </div>
    );
};

export default Productlist;