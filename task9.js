let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    let book = confirm("You are eligible. Do you want to book the movie ticket?");

    if (book) {
        alert("Movie Ticket Booked Successfully!");
    } else {
        alert("Booking Cancelled.");
    }
} else {
    alert("Not Allowed! You must be 18 or older to watch this movie.");
}