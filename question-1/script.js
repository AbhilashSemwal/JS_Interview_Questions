function addHeading()
{
    let h1 = document.createElement("h1");
    h1.textContent = "MERN STACK";

    let ele = document.getElementById("box")
    ele.prepend(h1);


    
}