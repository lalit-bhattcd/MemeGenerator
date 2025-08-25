let btn = document.querySelector("button");
let content = document.querySelector(".content");

content.classList.add("MemeContainer");


btn.addEventListener("click" , ()=> {
    let data = fetch("https://meme-api.com/gimme")
    .then(Response => Response.json())
    .then(data => {
        content.innerHTML = 
        `<h1>Title : ${data.title}</h1>
        <img src = ${data.url} >
        <p>Author : ${data.author}</p>`
    })
    .catch(err=> console.log("error fetching meme : ", err));
});

