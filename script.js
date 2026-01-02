// innerHTML = iska mtlab k agar mein ik .container ki innerHTML dekhna chahta hn to mujy is container k andar ki HTML mil jaye gi 
// outerHTML = iska mtlab k agar mein ik .container ki outerHTML dekhna chahta hn to mujy is container k sath sath us k andar ki HTML bhi mil jaye gi

// let container = document.querySelector(".container")
// undefined
// container
// <div class=​"container">​…​</div>
// container.innerHTML
// '\n        <div class="box">He I am a box</div>\n        <div class="box">He I am a box</div>\n    '
// container.outerHTML
// '<div class="container">\n        <div class="box">He I am a box</div>\n        <div class="box">He I am a box</div>\n    </div>'
// container.innerText
// 'He I am a box\nHe I am a box'


// TagName sy pata chal jata hai k ye element ya ye konsa tag hai ** tagname sirf element k liye applicable hota hai
// container.TagName
// "DIV"


// NodeName sy bhi DIV hi ayega ** nodename ksi bhi tarah k node k liye applicable hota hia like coment node etc
// container.nodeName
// 'DIV'


// textContent show only the text content without any html tags
// container.textContent
// '\n        He I am a box\n        He I am a box\n   


// using hidden methdo in DOM. we can make any element hidden in site by this way ** it actually puts hidden attribute in the element tag like this => <div class="container" hidden>Content</div>
// firstly we can check if it is hidden like this
// container.hidden
// false
// container.hidden = true
// true // now the container will be hidden in webpage



// we can change the content of page by using innerHTML or textContent property of DOM element

// if there are many or more than one .box elements the querySelector(".box") will choose the first element with .box
// let box = document.querySelector(".box")
// box.innerHTML = "Hey I am Abdullah a changed text by javascript"



//.hasAttribute() // ye method check krta hai k kisi element k pass koi specific attribute hai ya nahi. agr hai to true wrna false return krta hai
// for exmaple
// container.hasAttribute("style") // false


// after that we have .getAttribute() in which we can get that attribute like for style attribute if we use getAttribute("style") for an element so it will display the style attribute used in that element like this for example
{/* <div class="container" style="display: flex;"></div>
container.getAttribute("style")
// "display: flex;" */}


// there is also setAttribute() using this we can change or set the attribute we want for exmaple for style we previously got display:flex; now we can change it like this
// container.setAttribute("style", "display: grid;")
// "display: grid;" // now the container element will have display:grid; style attribute

// there are also more like .removeAttribute(), elem.attributes
// removeAttribute() // is sy hum kisi attribute ko remove kr skty hain for example
// container.removeAttribute("style")
// undefined // ab container k pass style attribute nahi raha

// elem.attribuutes// is sy us element k sary attributes a jaeygy


// document.designMode = "on" // by this we can edit any website just in our browser



// adding custom data attribute in html and accessing it by javascript
// like for exmaple i have added data-createdBy="Abdullah" and data-concept="Rohan" in first .box div in html file
// i can access it by this way
// box.dataset
// DOMStringMap {createdby: 'Abdullah', concept: 'Rohan'}



// INSERTION METHODS

// creating and inserting element using javascript
//let div = document.createElement("div")
// setting class to the created div using setAttribute
//div.setAttribute("class", "flex-div")
// putting content in the created div
//div.innerHTML = "<h1>This is a created div by javascript</h1>" 
// appending the created div to the container div in html ** ap jaha .append ka use kr k khucs bhi insert kro gy wo apko last mein append/insert hua hua nazar ayega
// we also have other methds like .prepend(), .before(), .after() for inserting elements in different positions. here is little explanations of them
//.prepend() // is sy apka element container k andar first position pr insert ho jaye ga
//.before() // is sy apka element container k just before yani us k upar insert ho jaye ga
//.after() // is sy apka element container k just after yani us k niche insert ho jaye ga 
//document.querySelector(".container").append(div)



// insertAdjacentElement() method // is method sy hum element ko kisi specific position pr insert kr skty hain
// is method k 2 arguments hoty hain
// first argument mein hum specify krty hain k hum element ko kaha insert krna chahty hain
// second argument mein hum wo element specify krty hain jisko hum insert krna chahty hain
// let div2 = document.createElement("div")
// div2.innerHTML = "<h2>This is div2 created by insertAdjacentElement method</h2>"
// document.querySelector(".container").insertAdjacentElement("afterend", div2) 
// afterend k ilawa hum beforebegin, afterbegin, beforeend bhi use kr skty hain


// insertAdjacentHTML() ** we can insert HTML code directly without creating element first, we can insert HTML/Eelement/text directly their relative methods
// let container = document.querySelector(".container")
// container.insertAdjacentHTML("beforebegin", "<b>I am under the water. Please help me here too much raining.... </b>")

// .remove()
// dom mein sy ksi bhi element ko remove kr skty hain like this
// document.querySelector(".box").remove() // will remove the first .box from DOM


// .classList and .className
// it will give the classes of a specific element we target
// console.log(document.querySelector(".container").classList) //The Element.classList is a read-only property that returns a live DOMTokenList collection of the class attributes of the element.
// console.log(document.querySelector(".container").className) // it will only print the classs of element which is container
//  we have some methods in classList that are used frequently in development
// document.querySelector(".container").classList.add("Abdullah") // it will add the class "Abdullah" in element
// document.querySelector(".container").classList.remove("Abdullah") // it will remove the class "Abdullah" in element
document.querySelector(".container").classList.toggle("Abdullah") // toggle ka mtlab ye hai k agar class pehly sy hai to remove kr do or agar nhi hia to add krdo