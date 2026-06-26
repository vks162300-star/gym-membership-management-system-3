document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const username=document.getElementById("username").value;
    const password=document.getElementById("password").value;

    if(username==="admin" && password==="1234"){

        localStorage.setItem("loggedIn","true");

        window.location.href="project33.html";

    }else{

        document.getElementById("message").innerHTML="Invalid Username or Password";

    }
    function logout(){

    localStorage.removeItem("loggedIn");

    window.location.href="project33.html";

}
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        localStorage.setItem("loggedIn", "true");

        // Go to the main page
        window.location.href = "project33.html";

    } else {
        alert("Invalid username or password");
    }
});

});