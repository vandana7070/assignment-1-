const cart = [500, 1000, 1500];

const total = cart.reduce((sum, item) => sum + item, 0);

console.log("Total: ₹" + total);