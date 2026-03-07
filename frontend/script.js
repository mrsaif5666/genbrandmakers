async function generateBrand(){

let idea=document.getElementById("idea").value

let res=await fetch("http://127.0.0.1:8000/generate-brand",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({idea:idea})

})

let data=await res.json()

document.getElementById("result").innerText=data.branding

}

async function askAI(){

let q=document.getElementById("question").value

let res=await fetch("http://127.0.0.1:8000/chat",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({question:q})

})

let data=await res.json()

document.getElementById("chat").innerText=data.response

}
async function generateLogo(){

    const brand = document.getElementById("logoInput").value

    const response = await fetch("http://127.0.0.1:8000/generate-logo",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            brand:brand
        })
    })

    const data = await response.json()

    const img = document.createElement("img")

    img.src = "data:image/png;base64," + data.logo

    document.getElementById("logoResult").innerHTML = ""

    document.getElementById("logoResult").appendChild(img)
}
document.getElementById("downloadLogo").onclick = function(){
    const link = document.createElement("a")
    link.href = img.src
    link.download = "brand_logo.png"
    link.click()
}
async function generateLogo(){

let brand=document.getElementById("logoInput").value
let style=document.getElementById("logoStyle").value

let res=await fetch("http://127.0.0.1:8000/generate-logo",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
brand:brand,
style:style
})
})

let data=await res.json()

let container=document.getElementById("logoResult")

container.innerHTML=""

data.logos.forEach(logo=>{

let card=document.createElement("div")
card.className="logo-card"

let img=document.createElement("img")
img.src="data:image/png;base64,"+logo

let btn=document.createElement("button")
btn.innerText="Download"

btn.onclick=function(){
let a=document.createElement("a")
a.href=img.src
a.download="logo.png"
a.click()
}

card.appendChild(img)
card.appendChild(btn)

container.appendChild(card)

})

}
function downloadLogo(base64,index){

const link=document.createElement("a")

link.href="data:image/png;base64,"+base64
link.download="brand_logo_"+index+".png"

link.click()

}
function login(){

let name = prompt("Enter username")

if(name){

localStorage.setItem("user",name)

document.getElementById("loginBtn").innerText="Welcome "+name

}

}
function openLogin(){
document.getElementById("loginModal").style.display="flex"
}

function closeLogin(){
document.getElementById("loginModal").style.display="none"
}

function loginUser(){

let user=document.getElementById("username").value
let pass=document.getElementById("password").value

if(user==="admin" && pass==="1234"){
alert("Login successful")
closeLogin()
}
else{
alert("Invalid login")
}

}
container.innerHTML = "Generating logos..."