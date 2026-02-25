
const products = [
  {name:'دفتر مدرسي', price:10},
  {name:'لعبة أطفال', price:40}
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price){
  let item = cart.find(p => p.name === name);
  if(item){
    item.qty++;
  } else {
    cart.push({name, price, qty:1});
  }
  saveCart();
  alert('تمت الإضافة للسلة');
}

function renderCart(){
  const container = document.getElementById('cartItems');
  if(!container) return;
  container.innerHTML='';
  let total=0;

  cart.forEach((item, index)=>{
    total += item.price * item.qty;
    container.innerHTML += `
      <div>
        ${item.name} - ${item.price} شيكل × ${item.qty}
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="changeQty(${index},-1)">-</button>
        <button onclick="removeItem(${index})">حذف</button>
      </div>
    `;
  });

  document.getElementById('total').innerText = "المجموع: " + total + " شيكل";
}

function changeQty(index, amount){
  cart[index].qty += amount;
  if(cart[index].qty <=0) cart.splice(index,1);
  saveCart();
  renderCart();
}

function removeItem(index){
  cart.splice(index,1);
  saveCart();
  renderCart();
}

function checkout(){
  if(cart.length===0){alert("السلة فارغة"); return;}
  let message="مرحباً، أود طلب:\n";
  let total=0;
  cart.forEach(item=>{
    message += `- ${item.name} (${item.qty})\n`;
    total += item.price * item.qty;
  });
  message += "\nالمجموع: "+total+" شيكل";
  window.open("https://wa.me/972569512066?text="+encodeURIComponent(message));
}

function searchProducts(){
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if(!input || !results) return;

  input.addEventListener('input', ()=>{
    const value = input.value;
    results.innerHTML='';
    products.filter(p=>p.name.includes(value))
      .forEach(p=>{
        results.innerHTML += `
          <div class="product">
            <h3>${p.name}</h3>
            <p>${p.price} شيكل</p>
            <button onclick="addToCart('${p.name}', ${p.price})">أضف للسلة</button>
          </div>
        `;
      });
  });
}

function revealOnScroll(){
  const reveals=document.querySelectorAll('.reveal');
  reveals.forEach(el=>{
    const windowHeight=window.innerHeight;
    const elementTop=el.getBoundingClientRect().top;
    if(elementTop < windowHeight - 50){
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', ()=>{
  renderCart();
  searchProducts();
  revealOnScroll();
});
