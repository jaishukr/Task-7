// Display current time
let clock = setInterval(() => {
    let now = new Date();
    console.log(now.toLocaleTimeString());
}, 1000);

// Stop after 10 seconds
setTimeout(() => {
    clearInterval(clock);
    console.log("Clock Stopped!");
}, 10000);