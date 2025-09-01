let message = document.getElementById("demo2");
message.innerHTML = "";

function myfunction() {    
let num = parseInt(document.getElementById("demo1").value);
let ranpick = Math.floor(Math.random() * 11);
 if(num !==ranpick) {
message.innerHTML = " prediction is wrong ";
    } else {
        message.innerHTML = " prediction is correct ";
    }
    document.getElementById("demo3").innerHTML = " the random pick is " + ranpick;
}