function checkStock(stock) {
    if (stock > 0) {
        console.log("Product Available");
    } else {
        console.log("Out of Stock");
    }
}

checkStock(10);