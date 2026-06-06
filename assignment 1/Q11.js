const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 }
];

const result = products.map(product =>
    `${product.name} - ₹${product.price}`
);

console.log(result);