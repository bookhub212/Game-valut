// GAMEVAULT — marketplace demo + Supabase authentication
// The publishable key is designed for browser use. Never put a Supabase secret key here.
const SUPABASE_URL = "https://hvaupguwllbhlojiwuif.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_kIonr0AI1bnNCz_U1AZojQ_UymPYNPH";

if (!window.supabase) {
  alert("GameVault could not load the Supabase library. Check your internet connection and refresh.");
}
const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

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

// These are still clearly labelled sample listings. No real inventory or checkout is connected.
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

const $ = id => document.getElementById(id);
const gameGrid = $("gameGrid");
const gameFilter = $("gameFilter");
const productGrid = $("productGrid");
const searchInput = $("searchInput");
const typeFilter = $("typeFilter");
const sortFilter = $("sortFilter");
const emptyState = $("emptyState");
const resultCount = $("resultCount");

games.forEach(game => {
  const tile = document.createElement("button");
  tile.className = "game-tile";
  tile.type = "button";
  tile.innerHTML = `<span class="game-emoji">${game.icon}</span><span class="game-name">${game.name}</span>`;
  tile.addEventListener("click", () => {
    gameFilter.value = game.name;
    $("marketplace").scrollIntoView({behavior:"smooth"});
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
        <div class="price-row"><span class="price">$${p.price.toFixed(2)} <small>USD</small></span><button class="view-btn" type="button">View listing</button></div>
      </div>`;
    card.querySelector(".view-btn").addEventListener("click",()=>showInfo("Sample listing","This is placeholder content for the design prototype. Real product pages, verified sellers and checkout are not connected yet."));
    productGrid.appendChild(card);
  });
  resultCount.textContent = `${shown.length} ${shown.length===1?"listing":"listings"}`;
  emptyState.classList.toggle("hidden",shown.length!==0);
}
[searchInput,gameFilter,typeFilter,sortFilter].forEach(el=>el.addEventListener("input",renderProducts));
renderProducts();

const authDialog = $("authDialog");
const authForm = $("authForm");
const authTitle = $("authTitle");
const authSubtitle = $("authSubtitle");
const authMessage = $("authMessage");
const authSubmit = $("authSubmit");
const usernameGroup = $("usernameGroup");
const roleGroup = $("roleGroup");
const authUsername = $("authUsername");
const authEmail = $("authEmail");
const authPassword = $("authPassword");
const authRole = $("authRole");
let authMode = "login";

function setAuthMessage(message, isError = false) {
  authMessage.textContent = message;
  authMessage.classList.toggle("error", isError);
}
function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  authTitle.textContent = isSignup ? "Create your GameVault account" : "Welcome back";
  authSubtitle.textContent = isSignup
    ? "Create a player account to get started."
    : "Sign in to your GameVault account.";
  usernameGroup.classList.toggle("hidden", !isSignup);
  roleGroup.classList.toggle("hidden", !isSignup);
  authUsername.required = isSignup;
  authPassword.autocomplete = isSignup ? "new-password" : "current-password";
  authSubmit.textContent = isSignup ? "Create account" : "Log in";
  $("authSwitchText").textContent = isSignup ? "Already have an account?" : "New to GameVault?";
  $("authSwitchBtn").textContent = isSignup ? "Log in" : "Create an account";
  setAuthMessage("");
}
function openAuth(mode, defaultRole = "buyer") {
  setAuthMode(mode);
  authRole.value = defaultRole;
  authForm.reset();
  authRole.value = defaultRole;
  setAuthMode(mode);
  authDialog.showModal();
}
$("loginBtn").addEventListener("click", () => openAuth("login"));
$("signupBtn").addEventListener("click", () => openAuth("signup"));
$("authSwitchBtn").addEventListener("click", () => setAuthMode(authMode === "login" ? "signup" : "login"));
["sellBtn","sellHero","sellerBannerBtn"].forEach(id => {
  $(id).addEventListener("click", () => {
    if (currentUser) {
      const role = currentProfile?.role || "buyer";
      if (role === "seller") {
        showInfo("Seller account", "Your account is registered as a seller. Seller listing tools are the next marketplace phase.");
      } else {
        showInfo("Become a seller", "Your account is currently a buyer. Sign up with a separate seller account to use the seller role for now; changing roles will be added with seller onboarding.");
      }
    } else {
      openAuth("signup", "seller");
    }
  });
});

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) {
    setAuthMessage("Supabase did not load. Refresh the page and try again.", true);
    return;
  }
  const email = authEmail.value.trim();
  const password = authPassword.value;
  authSubmit.disabled = true;
  authSubmit.textContent = authMode === "signup" ? "Creating account..." : "Signing in...";
  setAuthMessage("");

  try {
    if (authMode === "signup") {
      const username = authUsername.value.trim();
      if (username.length < 3) throw new Error("Username must be at least 3 characters.");
      if (!/^[a-zA-Z0-9_]+$/.test(username)) throw new Error("Use only letters, numbers and underscores in your username.");
      if (password.length < 8) throw new Error("Password must be at least 8 characters.");

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { username, role: authRole.value }
        }
      });
      if (error) throw error;

      if (data.session) {
        authDialog.close();
        showInfo("Account created", "Welcome to GameVault! Your account has been created and your profile is being loaded.");
      } else {
        setAuthMessage("Registration submitted. Check your email for the confirmation link, then return here to log in.");
      }
    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      authDialog.close();
      showInfo("Welcome back", "You are now signed in to GameVault.");
    }
  } catch (error) {
    setAuthMessage(error.message || "Something went wrong. Please try again.", true);
  } finally {
    authSubmit.disabled = false;
    authSubmit.textContent = authMode === "signup" ? "Create account" : "Log in";
  }
});

let currentUser = null;
let currentProfile = null;

async function refreshAccountUI(user) {
  currentUser = user || null;
  currentProfile = null;
  if (currentUser && supabaseClient) {
    const { data, error } = await supabaseClient
      .from("profiles")
      .select("username, role")
      .eq("id", currentUser.id)
      .maybeSingle();
    if (!error) currentProfile = data;
    else console.error("Could not load GameVault profile:", error.message);
  }

  const signedIn = Boolean(currentUser);
  $("loginBtn").classList.toggle("hidden", signedIn);
  $("signupBtn").classList.toggle("hidden", signedIn);
  $("logoutBtn").classList.toggle("hidden", !signedIn);
  $("userGreeting").classList.toggle("hidden", !signedIn);
  $("userGreeting").textContent = signedIn
    ? `Hi, ${currentProfile?.username || currentUser.email}`
    : "";
}

$("logoutBtn").addEventListener("click", async () => {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.auth.signOut();
  if (error) showInfo("Logout error", error.message);
  else showInfo("Signed out", "You have safely signed out of GameVault.");
});

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    // Defer the profile query so it does not run inside the auth callback.
    setTimeout(() => refreshAccountUI(session?.user || null), 0);
  });
  supabaseClient.auth.getSession().then(({ data }) => refreshAccountUI(data.session?.user || null));
}

const infoDialog = $("infoDialog");
function showInfo(title, message) {
  $("dialogTitle").textContent = title;
  $("dialogText").textContent = message;
  if (!infoDialog.open) infoDialog.showModal();
}
$("dialogOk").addEventListener("click", () => infoDialog.close());
