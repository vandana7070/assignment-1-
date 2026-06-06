function orderStatus(status) {
    if (status === "Shipped") {
        console.log("Your order is on the way.");
    } else if (status === "Delivered") {
        console.log("Order Delivered Successfully.");
    } else {
        console.log("Order Processing.");
    }
}

orderStatus("Shipped");