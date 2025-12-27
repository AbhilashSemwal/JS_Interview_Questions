function change() {
    let date = new Date();

    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();

    let session = "AM";

    if (h === 0) {
        h = 12;          // midnight
        session = "AM";
    } 
    else if (h === 12) {
        session = "PM";  // noon
    }
    else if (h > 12) {
        h = h - 12;      // 
        session = "PM";
    }

    h = String(h).padStart(2, "0");
    m = String(m).padStart(2, "0");
    s = String(s).padStart(2, "0");

    let time = h + ":" + m + ":" + s + " " + session;

   let ele =  document.getElementById("clock");

   ele.innerText = time;
    setTimeout(change, 1000);
}

change();
