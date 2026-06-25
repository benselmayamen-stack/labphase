let cart = JSON.parse(localStorage.getItem("cart")) || [];
let liked = JSON.parse(localStorage.getItem("liked")) || [];

/* ADD CART */
function addToCart(name, price){
  cart.push({name, price});
  save();
  update();
}

/* REMOVE */
function removeItem(index){
  cart.splice(index,1);
  save();
  update();
}

/* SAVE */
function save(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* TOTAL */
function total(){
  return cart.reduce((s,i)=>s+i.price,0);
}

/* LIKE */
function toggleLike(name){
  if(liked.includes(name)){
    liked = liked.filter(x=>x!==name);
  }else{
    liked.push(name);
  }
  localStorage.setItem("liked", JSON.stringify(liked));
  updateLikes();
}

function isLiked(name){
  return liked.includes(name);
}

/* UPDATE */
function update(){

  let t = total();

  document.querySelectorAll("#total").forEach(e=>{
    e.innerText = t;
  });

  let box = document.getElementById("cart");

  if(box){
    box.innerHTML = "";

    if(cart.length===0){
      box.innerHTML="<p>Panier vide</p>";
      document.getElementById("final").innerText="Total : 0 €";
      return;
    }

    cart.forEach((item,i)=>{
      box.innerHTML += `
        <div class="cart-item">
          ${item.name} - ${item.price} €
          <button onclick="removeItem(${i})">🗑️</button>
        </div>
      `;
    });

    document.getElementById("final").innerText =
      "💰 Total : " + t + " €";

    document.getElementById("message").innerText =
      "Merci 🙌 pour votre commande !";
  }

  updateLikes();
}

/* LIKES UI */
function updateLikes(){
  document.querySelectorAll(".like-btn").forEach(btn=>{
    let name = btn.getAttribute("data-name");
    btn.innerHTML = isLiked(name) ? "❤️" : "🤍";
  });
}

/* INIT */
window.onload = update;