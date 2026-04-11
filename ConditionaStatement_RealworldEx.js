let userRole = "admin";
let isLoggedIn = true;

if (isLoggedIn) {
    if (userRole === "admin") {
        console.log("Admin Dashboard");
    } else if (userRole === "user") {
        console.log("User Dashboard");
    } else {
        console.log("Guest");
    }
}
else {
    console.log("Please Login");
}
