const user1 = {
    name: "Vandana"
};

const user2 = {
    city: "Kolkata"
};

const mergedUser = {
    ...user1,
    ...user2
};

console.log(mergedUser);