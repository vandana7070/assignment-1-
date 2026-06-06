function login(username, password) {
    const user = "admin";
    const pass = "12345";

    if (username === user && password === pass) {
        console.log("Login Successful");
    } else {
        console.log("Invalid Username or Password");
    }
}

login("admin", "12345");