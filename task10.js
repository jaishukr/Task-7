let token = Number(prompt("Enter Token Number (1-3):"));

switch (token) {
    case 1:
        alert("Your Appointment is with Doctor A");
        break;

    case 2:
        alert("Your Appointment is with Doctor B");
        break;

    case 3:
        alert("Your Appointment is with Doctor C");
        break;

    default:
        alert("Invalid Token Number");
}