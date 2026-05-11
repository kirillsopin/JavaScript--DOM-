let products = [
    {name:"Ігровий ПК", price:75000, img:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7"},
    {name:"Ігровий ноутбук", price:48000, img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed"},
    {name:"Клавіатура", price:3500, img:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"},
    {name:"Монітор 4K", price:12000, img:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf"},
    {name:"Миша", price:1200, img:"https://images.unsplash.com/photo-1527814050087-3793815479db"},
    {name:"SSD 1TB", price:4000, img:"https://images.unsplash.com/photo-1526401485004-2aa7c8f5a7e5"}
];

let cart = [];

function renderProducts(){

    let box = document.getElementById("productList");

    products.forEach(p=>{

        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${p.img}">
            <p>${p.name}</p>
            <p>${p.price} ₴</p>
            <button onclick="addToCart('${p.name}', ${p.price})">У кошик</button>
        `;

        box.appendChild(card);
    });
}

function addToCart(name, price){

    let item = cart.find(i=>i.name===name);

    if(item){
        item.qty++;
    }else{
        cart.push({name, price, qty:1});
    }

    console.log(cart);
}

function showSection(id, el){

    document.querySelectorAll("section").forEach(s=>{
        s.style.display="none";
    });

    document.getElementById(id).style.display="block";

    document.querySelectorAll("nav a").forEach(a=>{
        a.classList.remove("active");
    });

    el.classList.add("active");
}

renderProducts();