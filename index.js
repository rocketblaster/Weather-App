function clock() {
    const today = new Date();
    let hours = today.getHours();
    let minutes = today.getMinutes();
    let seconds = today.getSeconds();
    minutes = checkTime(minutes);
    seconds = checkTime(seconds);
    document.getElementById("time-now").innerHTML = today.toDateString() + " " + hours + ":" + minutes + ":" + seconds;
    setTimeout(clock, 1000);
}

function checkTime(i) {
    if (i < 10) {i = "0" + 1};
    return i;
}