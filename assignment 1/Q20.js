async function loginAPI() {
    try {
        let success = true;

        if (!success) {
            throw new Error("Login Failed");
        }

        console.log("Login Successful");
    } catch (error) {
        console.log(error.message);
    }
}

loginAPI();