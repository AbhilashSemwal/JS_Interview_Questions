function getFirst() 
{
    let firstHeading = document.getElementsByTagName("h1");
    console.log(firstHeading[0]);
    alert("First H1 is: " + firstHeading[0].textContent);
}
