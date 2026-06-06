function payment(status) {
    if (status) {
        console.log("Payment Successful");
    } else {
        console.log("Payment Failed");
    }
}

payment(true);