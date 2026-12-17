const games = [
  {name:"Rainbow Six Siege",icon:"🛡️",short:"R6",glow:"#e4b35c"},
  {name:"Roblox",icon:"🧱",short:"R",glow:"#e65e64"},
  {name:"Fortnite",icon:"⚡",short:"F",glow:"#8b72ff"},
  {name:"Call of Duty",icon:"🎯",short:"COD",glow:"#8da46a"},
  {name:"Valorant",icon:"🎮",short:"V",glow:"#f06b79"},
  {name:"Free Fire",icon:"🔥",short:"FF",glow:"#e98b48"},
  {name:"EA Sports FC",icon:"⚽",short:"FC",glow:"#61c99c"},
  {name:"GTA 5",icon:"🚘",short:"GTA",glow:"#78a7db"}
];

// Demonstration content only. No real seller, inventory, or transaction is connected.
const products = [
  {game:"Rainbow Six Siege",type:"Accounts",title:"Starter account — sample listing",price:12.00,seller:"VaultSeller01",tag:"ACCOUNT",symbol:"R6"},
  {game:"Roblox",type:"Currency",title:"Robux bundle — sample listing",price:5.50,seller:"PixelTrader",tag:"CURRENCY",symbol:"R$"},
  {game:"Fortnite",type:"Accounts",title:"Fortnite profile — sample listing",price:24.00,seller:"BuildBuddy",tag:"ACCOUNT",symbol:"FN"},
  {game:"Call of Duty",type:"Items",title:"Operator bundle — sample listing",price:18.00,seller:"LoadoutHub",tag:"ITEM",symbol:"COD"},
  {game:"Valorant",type:"Accounts",title:"Valorant profile — sample listing",price:35.00,seller:"AimMarket",tag:"ACCOUNT",symbol:"V"},
  {game:"Free Fire",type:"Items",title:"Cosmetic collection — sample listing",price:9.00,seller:"FireTrade",tag:"ITEM",symbol:"FF"},
  {game:"EA Sports FC",type:"Services",title:"Squad-building help — sample listing",price:7.00,seller:"UltimateXI",tag:"SERVICE",symbol:"FC"},
  {game:"GTA 5",type:"Currency",title:"In-game cash service — sample listing",price:15.00,seller:"LosSantosShop",tag:"SERVICE",symbol:"V"}
];

const gameGrid = document.getElementById("gameGrid");
const gameFilter = document.getElementById("gameFilter");
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const sortFilter = document.getElementById("sortFilter");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");

games.forEach(game => {
  const tile = document.createElement("button");
  tile.className = "game-tile";
  tile.innerHTML = `<span class="game-emoji">${game.icon}</span><span class="game-name">${game.name}</span>`;
  tile.addEventListener("click", () => {
    gameFilter.value = game.name;
    document.getElementById("marketplace").scrollIntoView({behavior:"smooth"});
    renderProducts();
  });
  gameGrid.appendChild(tile);
  const option = document.createElement("option");
  option.value = game.name;
  option.textContent = game.name;
  gameFilter.appendChild(option);
});

function renderProducts(){
  const term = searchInput.value.trim().toLowerCase();
  let shown = products.filter(p => {
    const matchesText = `${p.game} ${p.type} ${p.title} ${p.seller}`.toLowerCase().includes(term);
    const matchesGame = gameFilter.value === "All" || p.game === gameFilter.value;
    const matchesType = typeFilter.value === "All" || p.type === typeFilter.value;
    return matchesText && matchesGame && matchesType;
  });
  if(sortFilter.value === "low") shown.sort((a,b)=>a.price-b.price);
  if(sortFilter.value === "high") shown.sort((a,b)=>b.price-a.price);
  productGrid.innerHTML = "";
  shown.forEach(p => {
    const game = games.find(g=>g.name===p.game);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-art" style="--glow:${game.glow}">
        <span class="product-badge">${p.tag}</span><span class="product-symbol">${p.symbol}</span>
      </div>
      <div class="product-info">
        <span class="product-game">${p.game}</span>
        <h3>${p.title}</h3>
        <div class="seller-line"><span>Seller: ${p.seller}</span><span>Demo</span></div>
        <div class="price-row"><span class="price">$${p.price.toFixed(2)} <small>USD</small></span><button class="view-btn">View listing</button></div>
      </div>`;
    card.querySelector(".view-btn").addEventListener("click",()=>showInfo("Sample listing","This is placeholder content for the design prototype. Real product pages, verified sellers and checkout will be added in later phases."));
    productGrid.appendChild(card);
  });
  resultCount.textContent = `${shown.length} ${shown.length===1?"listing":"listings"}`;
  emptyState.classList.toggle("hidden",shown.length!==0);
}
[searchInput,gameFilter,typeFilter,sortFilter].forEach(el=>el.addEventListener("input",renderProducts));
renderProducts();

const dialog = document.getElementById("infoDialog");
function showInfo(title,message){
  document.getElementById("dialogTitle").textContent=title;
  document.getElementById("dialogText").textContent=message;
  dialog.showModal();
}
["loginBtn","signupBtn"].forEach(id=>document.getElementById(id).addEventListener("click",()=>showInfo("Accounts are coming next","In Phase 2, we'll add secure registration, login, buyer profiles and seller profiles.")));
["sellBtn","sellHero","sellerBannerBtn"].forEach(id=>document.getElementById(id).addEventListener("click",()=>showInfo("Seller tools are coming next","Seller onboarding, product creation, listing moderation and order management will be built in a later phase.")));
document.getElementById("dialogOk").addEventListener("click",()=>dialog.close());
