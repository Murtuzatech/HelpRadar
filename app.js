/*
╔══════════════════════════════════════════════════════════╗
║              HELPR ADAR PRO  ·  app.js                   ║
║                                                          ║
║  SECTION A · SHARED DATA                                 ║
║    A1. SERVICE_TYPES  (9 categories)                     ║
║    A2. DEMO_CARDS     (9 main dashboard cards)           ║
║    A3. FORMS          (9 owner registration forms)       ║
║    A4. PRODUCTS       (Online shopping items)            ║
║    A5. LBL            (Field label map for modal)        ║
║    A6. STATE & STORAGE                                   ║
║                                                          ║
║  SECTION B · NAVIGATION                                  ║
║    B1. showScreen()                                      ║
║    B2. goBackToMain()  ← NEW: card → back to 9 cards    ║
║                                                          ║
║  SECTION C · AUTH                                        ║
║    C1. toggleUView / toggleOView                         ║
║    C2. handleUserLogin / handleOwnerLogin                ║
║                                                          ║
║  SECTION D · MAIN DASHBOARD                             ║
║    D1. renderMainCards()  ← CARD CLICK → OPENS DASHBOARD║
║    D2. filterCards()                                     ║
║    D3. updateHeroCount()                                 ║
║                                                          ║
║  SECTION E · CATEGORY DASHBOARDS                        ║
║    E1. openCategoryDash(type) ← CORE NEW LOGIC          ║
║    E2. loadCategoryList(type, containerId)               ║
║                                                          ║
║  SECTION F · ONLINE SHOPPING                            ║
║    F1. renderShopCategories()                            ║
║    F2. renderProducts()                                  ║
║    F3. filterProducts()                                  ║
║    F4. addToCart()                                       ║
║                                                          ║
║  SECTION G · OWNER DASHBOARD                            ║
║    G1. showOwnerSub()                                    ║
║    G2. renderOwnerTypeButtons()                          ║
║    G3. openOwnerForm()                                   ║
║    G4. submitOwnerForm()                                 ║
║    G5. renderOwnerHomeList()                             ║
║                                                          ║
║  SECTION H · MODAL                                       ║
║    H1. viewAllRegistered()                               ║
║    H2. closeModal / closeModalOutside                    ║
║                                                          ║
║  SECTION I · UTILITIES                                   ║
║    I1. callService / callEmergency                       ║
║    I2. getDirections / getDirectionsFor                  ║
║    I3. openGoogleMaps                                    ║
║    I4. showToast                                         ║
╚══════════════════════════════════════════════════════════╝
*/


/* ══════════════════════════════════════════
   SECTION A · SHARED DATA
══════════════════════════════════════════ */

/* ─── A1. SERVICE TYPES ─── */
const SERVICE_TYPES = [
  {
    id: 'hospital',   icon: '🏥', name: 'Hospital',
    iconBg: 'ib-red',    callColor: '#dc2626',
    emergencyLabel: '🚨 Emergency', emergencyNum: '108',
    emergencyColor: '#dc2626',      emergencyBg: '#fee2e2',
    facilities: ['🏥 ICU', '🚑 Ambulance', '💉 OPD', '🩺 Specialists'],
    tag: 'Medical Emergency · 24/7',
    dashScreen: 'hospitalDash'
  },
  {
    id: 'police',     icon: '🚔', name: 'Police Station',
    iconBg: 'ib-blue',   callColor: '#1e5fcc',
    emergencyLabel: '🆘 Emergency',  emergencyNum: '100',
    emergencyColor: '#1e5fcc',       emergencyBg: '#dbeafe',
    facilities: ['📋 FIR Filing', '🔍 Investigation', '🚔 Patrol', '👮 Security'],
    tag: 'Law & Order · 24/7',
    dashScreen: 'policeDash'
  },
  {
    id: 'restaurant', icon: '🍽️', name: 'Restaurant',
    iconBg: 'ib-orange', callColor: '#ea580c',
    emergencyLabel: '📞 Reserve',    emergencyNum: 'Book Now',
    emergencyColor: '#ea580c',       emergencyBg: '#ffedd5',
    facilities: ['🍽️ Dine In', '🛵 Delivery', '🎂 Events', '🅿️ Parking'],
    tag: 'Food & Dining',
    dashScreen: 'restaurantDash'
  },
  {
    id: 'grocery',    icon: '🛒', name: 'Grocery Store',
    iconBg: 'ib-green',  callColor: '#16a34a',
    emergencyLabel: '🚚 Delivery',   emergencyNum: 'Order Now',
    emergencyColor: '#16a34a',       emergencyBg: '#dcfce7',
    facilities: ['🥦 Fresh Produce', '🧴 Daily Needs', '🚚 Delivery', '💳 Cards'],
    tag: 'Essentials · 30 Min Delivery',
    dashScreen: 'groceryDash'
  },
  {
    id: 'fuel',       icon: '⛽', name: 'Fuel Station',
    iconBg: 'ib-teal',   callColor: '#0f9e6e',
    emergencyLabel: '⛽ Fuel Help',  emergencyNum: 'Roadside',
    emergencyColor: '#0f9e6e',       emergencyBg: '#ccfbf1',
    facilities: ['⛽ Petrol', '🛢️ Diesel', '💨 CNG', '💧 Air & Water'],
    tag: 'Fuel & Roadside Aid',
    dashScreen: 'fuelDash'
  },
  {
    id: 'atm',        icon: '🏧', name: 'Bank / ATM',
    iconBg: 'ib-navy',   callColor: '#1e5fcc',
    emergencyLabel: '🔒 Card Block', emergencyNum: 'Helpline',
    emergencyColor: '#1e5fcc',       emergencyBg: '#e0e7ff',
    facilities: ['💵 Cash', '💳 Card Services', '🔒 Locker', '📑 Banking'],
    tag: 'Banking & Finance · 24/7',
    dashScreen: 'atmDash'
  },
  {
    id: 'shop',       icon: '🛍️', name: 'Online Shopping',
    iconBg: 'ib-purple', callColor: '#7c3aed',
    emergencyLabel: '🛒 Shop Now',   emergencyNum: 'Order',
    emergencyColor: '#7c3aed',       emergencyBg: '#ede9fe',
    facilities: ['📦 Fast Delivery', '🔄 Easy Returns', '💳 Secure Pay', '⭐ Verified'],
    tag: 'Shop Online · Fast Delivery',
    dashScreen: 'shopDash'
  },
  {
    id: 'pharmacy',   icon: '💊', name: 'Pharmacy',
    iconBg: 'ib-purple', callColor: '#7c3aed',
    emergencyLabel: '💊 Urgent Med', emergencyNum: 'Medicine',
    emergencyColor: '#7c3aed',       emergencyBg: '#ede9fe',
    facilities: ['💊 Medicines', '🧪 Lab Tests', '🚚 Home Delivery', '📋 Rx'],
    tag: 'Pharmacy · Medicine · 24/7',
    dashScreen: 'pharmacyDash'
  },
  {
    id: 'fire',       icon: '🚒', name: 'Fire Brigade',
    iconBg: 'ib-rose',   callColor: '#dc2626',
    emergencyLabel: '🔥 Fire Alert', emergencyNum: '101',
    emergencyColor: '#dc2626',       emergencyBg: '#fee2e2',
    facilities: ['🚒 Fire Fighting', '🧯 Rescue', '⚠️ Hazmat', '🏥 First Aid'],
    tag: 'Fire & Rescue · 24/7',
    dashScreen: 'fireDash'
  },
];

/* ─── A2. DEMO CARDS ─── */
const DEMO_CARDS = [
  { id:1, type:'hospital',   name:'City Hospital',          status:'Open Now',       dist:'2.5 km' },
  { id:2, type:'police',     name:'City Police Station',    status:'24/7 Service',   dist:'1.8 km' },
  { id:3, type:'restaurant', name:'Tasty Bites Restaurant', status:'Open Now',       dist:'500 m'  },
  { id:4, type:'grocery',    name:'Quick Mart',             status:'Open',           dist:'350 m'  },
  { id:5, type:'fuel',       name:'City Fuel Station',      status:'Open 24 Hrs',    dist:'1.2 km' },
  { id:6, type:'atm',        name:'HDFC Bank ATM',          status:'Cash Available', dist:'600 m'  },
  { id:7, type:'shop',       name:'HelpRadar Shop',         status:'Online 24/7',    dist:'Online' },
  { id:8, type:'pharmacy',   name:'Medicare Pharmacy',      status:'Open',           dist:'750 m'  },
  { id:9, type:'fire',       name:'City Fire Station',      status:'Active',         dist:'3.5 km' },
];

/* ─── A3. OWNER REGISTRATION FORMS ─── */
const FORMS = {
  hospital: { title:'🏥 Hospital Registration', sub:'Register your hospital on HelpRadar', submitLabel:'Register Hospital',
    fields:[
      {n:'hospitalName',l:'Hospital Name',t:'text'},{n:'ownerName',l:'Owner Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},{n:'emergency',l:'Emergency Contact',t:'tel'},
      {n:'address',l:'Hospital Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'openTime',l:'Opening Time',t:'time'},{n:'closeTime',l:'Closing Time',t:'time'},
      {n:'workingDays',l:'Working Days/Week',t:'number',a:'min="1" max="7"'},
      {n:'emergencyServices',l:'Emergency Services',t:'select',o:['Yes','No']},
      {n:'numDoctors',l:'Number of Doctors',t:'number'},
      {n:'facilities',l:'Facilities (ICU, Ambulance…)',t:'text',f:true},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  police: { title:'🚔 Police Station Registration', sub:'Register your station', submitLabel:'Register Station',
    fields:[
      {n:'stationName',l:'Station Name',t:'text'},{n:'officerName',l:'Officer In-Charge',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},{n:'helpline',l:'Emergency Helpline',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'workingHours',l:'Working Hours',t:'select',o:['24/7','Specific Hours']},
      {n:'numOfficers',l:'Number of Officers',t:'number'},
      {n:'services',l:'Services Available',t:'text',f:true},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  restaurant: { title:'🍽️ Restaurant Registration', sub:'Register your restaurant', submitLabel:'Register Restaurant',
    fields:[
      {n:'restaurantName',l:'Restaurant Name',t:'text'},{n:'ownerName',l:'Owner Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'openTime',l:'Opening Time',t:'time'},{n:'closeTime',l:'Closing Time',t:'time'},
      {n:'workingDays',l:'Working Days/Week',t:'number',a:'min="1" max="7"'},
      {n:'cuisine',l:'Cuisine Type',t:'select',o:['Veg','Non-Veg','Both','Fast Food','Multi-Cuisine']},
      {n:'seating',l:'Seating Capacity',t:'number'},
      {n:'delivery',l:'Online Delivery',t:'select',o:['Yes','No']},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  grocery: { title:'🛒 Grocery Store Registration', sub:'Register your store', submitLabel:'Register Store',
    fields:[
      {n:'storeName',l:'Store Name',t:'text'},{n:'ownerName',l:'Owner Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'openTime',l:'Opening Time',t:'time'},{n:'closeTime',l:'Closing Time',t:'time'},
      {n:'workingDays',l:'Working Days/Week',t:'number',a:'min="1" max="7"'},
      {n:'delivery',l:'Home Delivery',t:'select',o:['Yes','No']},
      {n:'categories',l:'Product Categories',t:'text',f:true},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  fuel: { title:'⛽ Fuel Station Registration', sub:'Register your fuel station', submitLabel:'Register Fuel Station',
    fields:[
      {n:'stationName',l:'Station Name',t:'text'},{n:'ownerName',l:'Owner Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'hours',l:'Opening Hours',t:'select',o:['24/7','Specific Hours']},
      {n:'fuelTypes',l:'Fuel Types (Petrol, Diesel, CNG…)',t:'text',f:true},
      {n:'airWater',l:'Air & Water Facility',t:'select',o:['Yes','No']},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  atm: { title:'🏧 Bank / ATM Registration', sub:'Register your ATM or branch', submitLabel:'Register ATM',
    fields:[
      {n:'atmName',l:'ATM Name / Branch',t:'text'},{n:'bankName',l:'Bank Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'availability',l:'Availability',t:'select',o:['24/7','Limited Hours']},
      {n:'cashStatus',l:'Cash Status',t:'select',o:['Available','Not Available','Low Cash']},
      {n:'security',l:'Security Available',t:'select',o:['Yes','No']},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  shop: { title:'🛍️ Online Shop Registration', sub:'Register your online shop', submitLabel:'Register Shop',
    fields:[
      {n:'shopName',l:'Shop Name',t:'text'},{n:'ownerName',l:'Owner Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'category',l:'Shop Category',t:'text'},
      {n:'delivery',l:'Home Delivery',t:'select',o:['Yes','No']},
      {n:'paymentModes',l:'Payment Modes',t:'text',f:true},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  pharmacy: { title:'💊 Pharmacy Registration', sub:'Register your pharmacy', submitLabel:'Register Pharmacy',
    fields:[
      {n:'storeName',l:'Store Name',t:'text'},{n:'ownerName',l:'Owner Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'openTime',l:'Opening Time',t:'time'},{n:'closeTime',l:'Closing Time',t:'time'},
      {n:'workingDays',l:'Working Days/Week',t:'number',a:'min="1" max="7"'},
      {n:'delivery',l:'Home Delivery',t:'select',o:['Yes','No']},
      {n:'prescription',l:'Prescription Required',t:'select',o:['Yes','No','Both']},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
  fire: { title:'🚒 Fire Brigade Registration', sub:'Register your fire station', submitLabel:'Register Fire Station',
    fields:[
      {n:'stationName',l:'Station Name',t:'text'},{n:'officerName',l:'Officer Name',t:'text'},
      {n:'contact',l:'Contact Number',t:'tel'},{n:'emergencyNum',l:'Emergency Number',t:'tel'},
      {n:'address',l:'Address',t:'text',f:true},{n:'city',l:'City',t:'text'},
      {n:'availability',l:'Availability',t:'select',o:['24/7','Limited Hours']},
      {n:'trucks',l:'Number of Fire Trucks',t:'number'},
      {n:'serviceArea',l:'Service Area',t:'text',f:true},
      {n:'description',l:'Description',t:'textarea',f:true},
    ]},
};

/* ─── A4. ONLINE SHOPPING PRODUCTS ─── */
const SHOP_CATEGORIES = ['All','Electronics','Clothing','Grocery','Home','Beauty','Sports'];
const PRODUCTS = [
  {id:1,name:'Wireless Earbuds',price:1499,og:2999,cat:'Electronics',emoji:'🎧',rating:'★★★★☆',discount:'50%'},
  {id:2,name:'Running Shoes',price:999,og:1999,cat:'Clothing',emoji:'👟',rating:'★★★★★',discount:'50%'},
  {id:3,name:'Rice 5 Kg',price:299,og:350,cat:'Grocery',emoji:'🌾',rating:'★★★★☆',discount:'15%'},
  {id:4,name:'Bluetooth Speaker',price:899,og:1500,cat:'Electronics',emoji:'🔊',rating:'★★★★☆',discount:'40%'},
  {id:5,name:'Cotton T-Shirt',price:399,og:799,cat:'Clothing',emoji:'👕',rating:'★★★★★',discount:'50%'},
  {id:6,name:'Cooking Oil 2L',price:199,og:250,cat:'Grocery',emoji:'🫙',rating:'★★★★☆',discount:'20%'},
  {id:7,name:'Smart Watch',price:2499,og:4999,cat:'Electronics',emoji:'⌚',rating:'★★★★★',discount:'50%'},
  {id:8,name:'Bedsheet Set',price:699,og:1200,cat:'Home',emoji:'🛏️',rating:'★★★★☆',discount:'42%'},
  {id:9,name:'Face Cream SPF',price:349,og:599,cat:'Beauty',emoji:'🧴',rating:'★★★★★',discount:'42%'},
  {id:10,name:'Yoga Mat',price:599,og:999,cat:'Sports',emoji:'🧘',rating:'★★★★☆',discount:'40%'},
  {id:11,name:'Mixer Grinder',price:1999,og:3500,cat:'Home',emoji:'🥤',rating:'★★★★☆',discount:'43%'},
  {id:12,name:'Protein Powder',price:1299,og:2000,cat:'Sports',emoji:'💪',rating:'★★★★★',discount:'35%'},
];

/* ─── A5. LABEL MAP ─── */
const LBL = {
  hospitalName:'🏥 Hospital', stationName:'🏢 Station', restaurantName:'🍽️ Restaurant',
  storeName:'🏪 Store', atmName:'🏧 ATM', shopName:'🛍️ Shop',
  ownerName:'👤 Owner', officerName:'👮 Officer', bankName:'🏦 Bank',
  contact:'📞 Contact', emergency:'🚨 Emergency', helpline:'🚨 Helpline',
  emergencyNum:'🚨 Emrg No.', address:'📍 Address', city:'🏙️ City',
  openTime:'🕐 Opens', closeTime:'🕐 Closes', workingDays:'📅 Days/Week',
  workingHours:'🕐 Hours', hours:'🕐 Hours', availability:'🕐 Status',
  emergencyServices:'🚑 Emrg Svc', numDoctors:'👨‍⚕️ Doctors', numOfficers:'👮 Officers',
  facilities:'🏥 Facilities', services:'⚙️ Services', cuisine:'🍴 Cuisine',
  seating:'💺 Seating', delivery:'🚚 Delivery', categories:'📦 Categories',
  fuelTypes:'⛽ Fuel Types', airWater:'💨 Air/Water', cashStatus:'💵 Cash',
  security:'🔒 Security', prescription:'💊 Prescription', trucks:'🚒 Trucks',
  serviceArea:'📍 Area', category:'🏷️ Category', paymentModes:'💳 Payment',
  description:'📝 Notes',
};

/* ─── A6. STATE & STORAGE ─── */
let activeFilter     = 'all';
let currentFormType  = null;
let activeShopCat    = 'All';
let cartCount        = 0;
let cartTotal        = 0;

const getOwners  = () => JSON.parse(localStorage.getItem('helpRadarOwners') || '{}');
const saveOwners = d  => localStorage.setItem('helpRadarOwners', JSON.stringify(d));


/* ══════════════════════════════════════════
   SECTION B · NAVIGATION
══════════════════════════════════════════ */

/* ─── B1. showScreen — switch screens ─── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── B2. goBackToMain — back to 9 cards ─── */
/* Called by every category dashboard "← Back" button */
function goBackToMain() {
  renderMainCards();   /* refresh card badges */
  updateHeroCount();
  showScreen('mainDashboard');
}


/* ══════════════════════════════════════════
   SECTION C · AUTH
══════════════════════════════════════════ */

function toggleUView(v) {
  document.getElementById('uLoginView').style.display  = v === 'login'  ? '' : 'none';
  document.getElementById('uSignupView').style.display = v === 'signup' ? '' : 'none';
}
function toggleOView(v) {
  document.getElementById('oLoginView').style.display  = v === 'login'  ? '' : 'none';
  document.getElementById('oSignupView').style.display = v === 'signup' ? '' : 'none';
}

/* User Login → Main Dashboard (9 cards) */
function handleUserLogin() {
  activeFilter = 'all';
  renderMainCards();
  updateHeroCount();
  showScreen('mainDashboard');
}

/* Owner Login → Owner Dashboard */
function handleOwnerLogin() {
  showOwnerSub('ownerHome');
  renderOwnerHomeList();
  renderOwnerTypeButtons();
  showScreen('ownerDashboard');
}


/* ══════════════════════════════════════════
   SECTION D · MAIN DASHBOARD (9 Cards)
══════════════════════════════════════════ */

/*
 ─── D1. renderMainCards ───────────────────
 Builds the 9 service category cards.
 CLICK LOGIC: Clicking any card calls
 openCategoryDash(type) which opens the
 dedicated full-screen dashboard for that
 service type.
*/
function renderMainCards() {
  const query  = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const owners = getOwners();

  const filtered = DEMO_CARDS.filter(c =>
    (!query || c.name.toLowerCase().includes(query) || c.type.includes(query))
  );

  if (filtered.length === 0) {
    document.getElementById('mainCardsGrid').innerHTML =
      `<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--txt-muted);font-weight:600">No services found.</p>`;
    return;
  }

  document.getElementById('mainCardsGrid').innerHTML = filtered.map(card => {
    const svc   = SERVICE_TYPES.find(s => s.id === card.type);
    const count = (owners[card.type] || []).length;
    const regBadge = count > 0 ? `<span style="background:#eff6ff;color:var(--blue);border:1px solid rgba(30,95,204,.15);border-radius:20px;padding:2px 9px;font-size:11px;font-weight:700">+${count} registered</span>` : '';
    const isCallable = /^\d+$/.test(svc.emergencyNum);
    const facilChips = (svc.facilities || []).slice(0, 3).map(f => `<span class="facil-chip">${f}</span>`).join('');

    return `
      <!-- CARD CLICK → opens ${svc.name} Dashboard -->
      <div class="cat-card" onclick="openCategoryDash('${card.type}')">

        <!-- Top band with service color -->
        <div class="cat-card-band" style="background:${svc.emergencyBg}">
          <div class="cat-icon ${svc.iconBg}">${svc.icon}</div>
          <div>
            <div class="cat-name">${card.name}</div>
            <div class="cat-tag">${svc.tag}</div>
          </div>
        </div>

        <!-- Status + distance + registered badge -->
        <div class="cat-card-body">
          <span style="display:flex;align-items:center;gap:4px;background:#dcfce7;color:#15803d;border-radius:20px;padding:3px 10px;font-size:11px;font-weight:700">
            <span style="width:6px;height:6px;border-radius:50%;background:#16a34a;display:inline-block"></span>${card.status}
          </span>
          <span style="font-size:11px;font-weight:600;color:var(--txt-muted)">📍 ${card.dist} Away</span>
          ${regBadge}
        </div>

        <!-- Facility chips -->
        <div class="cat-facils">${facilChips}</div>

        <!-- Emergency strip -->
        <div class="emrg-strip" style="background:${svc.emergencyBg};border-color:${svc.emergencyColor}20">
          <div class="emrg-left">
            <div class="emrg-pulse" style="background:${svc.emergencyColor}"></div>
            <span class="emrg-lbl" style="color:${svc.emergencyColor}">${svc.emergencyLabel}</span>
          </div>
          ${isCallable
            ? `<button class="emrg-btn" style="background:${svc.emergencyColor}" onclick="event.stopPropagation();callEmergency('${svc.emergencyNum}','${svc.name}')">📞 ${svc.emergencyNum}</button>`
            : `<button class="emrg-btn emrg-btn-soft" style="color:${svc.emergencyColor};border-color:${svc.emergencyColor}40" onclick="event.stopPropagation();callService('${card.name}')">${svc.emergencyNum}</button>`
          }
        </div>

        <div class="cat-card-divider"></div>

        <!-- Action buttons (stopPropagation so card click doesn't fire) -->
        <div class="cat-card-actions">
          <button class="c-btn" style="background:${svc.callColor}" onclick="event.stopPropagation();callService('${card.name}')">📞 Call</button>
          <button class="c-btn c-btn-outline" onclick="event.stopPropagation();getDirections('${card.name}')">📍 Directions</button>
          <button class="c-btn c-btn-navy" onclick="event.stopPropagation();openCategoryDash('${card.type}')">🏢 Open Dashboard</button>
        </div>

      </div>`;
  }).join('');
}

/* ─── D2. filterCards ─── */
function filterCards() { renderMainCards(); }

/* ─── D3. updateHeroCount ─── */
function updateHeroCount() {
  const owners = getOwners();
  const total  = Object.values(owners).reduce((s, a) => s + a.length, 0);
  const el = document.getElementById('regCountHero');
  if (el) el.textContent = total;
}


/* ══════════════════════════════════════════
   SECTION E · CATEGORY DASHBOARDS
══════════════════════════════════════════ */

/*
 ─── E1. openCategoryDash(type) ─────────────
 CORE LOGIC: Called when user clicks any card.
 Opens the full dedicated dashboard for that
 service type, and loads the registered owners
 list for that category.
*/
function openCategoryDash(type) {
  const svc = SERVICE_TYPES.find(s => s.id === type);
  if (!svc) return;

  /* Load registered owners into the category dashboard */
  loadCategoryList(type);

  /* Special: Online Shopping needs product grid */
  if (type === 'shop') {
    renderShopCategories();
    renderProducts();
  }

  showScreen(svc.dashScreen);
}

/*
 ─── E2. loadCategoryList(type) ──────────────
 Loads registered owners of this type into
 the category dashboard's list section.
*/
function loadCategoryList(type) {
  const containerId = type + 'List';
  const el = document.getElementById(containerId);
  if (!el) return;

  const owners = getOwners();
  const list   = owners[type] || [];
  const svc    = SERVICE_TYPES.find(s => s.id === type);

  if (list.length === 0) {
    el.innerHTML = `<div style="padding:20px 0;color:var(--txt-muted);font-size:13px">No ${svc.name}s registered yet. Owners can register via the Owner portal.</div>`;
    return;
  }

  el.innerHTML = `<div class="service-list">` + list.slice(0, 3).map((item, i) => {
    const nk = Object.keys(item).find(k => k.toLowerCase().includes('name') && !k.toLowerCase().includes('owner') && !k.toLowerCase().includes('bank'));
    const name = nk ? item[nk] : `${svc.name} #${i + 1}`;
    return `
      <div class="service-item">
        <div class="service-item-top">
          <div>
            <div class="service-item-name">${svc.icon} ${name}</div>
            <div class="service-item-meta">
              ${item.city ? `<span class="dist-chip">📍 ${item.city}</span>` : ''}
              ${item.contact ? `<span class="dist-chip">📞 ${item.contact}</span>` : ''}
              <span class="badge-open"><span class="dot"></span>Registered</span>
              ${i === 0 ? '<span class="nearest-badge">📍 Nearest</span>' : ''}
            </div>
          </div>
          <span class="verified">✅ Verified</span>
        </div>
        <div class="feat-tags">
          ${item.openTime && item.closeTime ? `<span class="feat-tag">🕐 ${item.openTime}–${item.closeTime}</span>` : ''}
          ${item.workingDays ? `<span class="feat-tag">📅 ${item.workingDays} days/week</span>` : ''}
          ${item.facilities ? `<span class="feat-tag">🏥 ${item.facilities.substring(0,25)}…</span>` : ''}
        </div>
        <div class="service-item-actions">
          ${item.contact ? `<button class="act-btn act-primary" onclick="callService('${name}')">📞 Call</button>` : ''}
          ${item.address ? `<button class="act-btn act-outline" onclick="getDirectionsFor('${item.address}','${item.city||''}')">📍 Directions</button>` : ''}
        </div>
      </div>`;
  }).join('') + `</div>`;
}


/* ══════════════════════════════════════════
   SECTION F · ONLINE SHOPPING
══════════════════════════════════════════ */

/* ─── F1. renderShopCategories ─── */
function renderShopCategories() {
  document.getElementById('shopCatBar').innerHTML = SHOP_CATEGORIES.map(c =>
    `<button class="shop-cat-btn ${c === activeShopCat ? 'active' : ''}" onclick="setShopCat('${c}')">${c}</button>`
  ).join('');
}

function setShopCat(cat) { activeShopCat = cat; renderShopCategories(); renderProducts(); }

/* ─── F2. renderProducts ─── */
function renderProducts() {
  const query = (document.getElementById('shopSearch')?.value || '').toLowerCase().trim();
  const filtered = PRODUCTS.filter(p =>
    (activeShopCat === 'All' || p.cat === activeShopCat) &&
    (!query || p.name.toLowerCase().includes(query))
  );

  if (filtered.length === 0) {
    document.getElementById('productsGrid').innerHTML =
      `<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--txt-muted);font-weight:600">No products found.</p>`;
    return;
  }

  document.getElementById('productsGrid').innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div style="display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:6px">
          <span class="product-price">₹${p.price.toLocaleString()}</span>
          <span class="product-og">₹${p.og.toLocaleString()}</span>
          <span class="product-discount">${p.discount} OFF</span>
        </div>
        <div class="product-stars">${p.rating} <span style="color:var(--txt-muted);font-weight:400">(${Math.floor(Math.random()*900)+100})</span></div>
      </div>
      <div class="product-actions">
        <button class="p-btn p-btn-primary" onclick="addToCart(${p.id},'${p.name}',${p.price})">🛒 Add to Cart</button>
        <button class="p-btn p-btn-outline" onclick="showToast('💛 Added to Wishlist!')">♡</button>
      </div>
    </div>`
  ).join('');
}

/* ─── F3. filterProducts ─── */
function filterProducts() { renderProducts(); }

/* ─── F4. addToCart ─── */
function addToCart(id, name, price) {
  cartCount++;
  cartTotal += price;
  document.getElementById('cartBadge').textContent = cartCount;
  document.getElementById('cartItemsText').innerHTML = `<strong>${cartCount} item${cartCount > 1 ? 's' : ''}</strong> — ₹${cartTotal.toLocaleString()}`;
  document.getElementById('cartBar').classList.add('visible');
  showToast(`✅ "${name}" added to cart!`);
}


/* ══════════════════════════════════════════
   SECTION G · OWNER DASHBOARD
══════════════════════════════════════════ */

/* ─── G1. showOwnerSub ─── */
function showOwnerSub(id) {
  document.querySelectorAll('.sub-view').forEach(v => v.classList.remove('active'));
  document.getElementById(
    id === 'ownerHome'   ? 'ownerHome'      :
    id === 'typeSelect'  ? 'ownerTypeSelect' : 'ownerForm'
  ).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── G2. renderOwnerTypeButtons ─── */
function renderOwnerTypeButtons() {
  document.getElementById('typeGrid9').innerHTML = SERVICE_TYPES.map(t => `
    <div class="type-btn-card" onclick="openOwnerForm('${t.id}')">
      <div class="type-btn-icon">${t.icon}</div>
      <div class="type-btn-name">${t.name}</div>
    </div>`
  ).join('');
}

/* ─── G3. openOwnerForm ─── */
function openOwnerForm(typeId) {
  currentFormType = typeId;
  const cfg = FORMS[typeId];
  document.getElementById('regFormTitle').textContent = cfg.title;
  document.getElementById('regFormSub').textContent   = cfg.sub;
  document.getElementById('regSubmitBtn').textContent = cfg.submitLabel;

  document.getElementById('regFormFields').innerHTML = cfg.fields.map(f => {
    const cls = 'rg' + (f.f ? ' full' : '');
    let inp = '';
    if (f.t === 'select') {
      inp = `<select id="rf_${f.n}">${f.o.map(o => `<option>${o}</option>`).join('')}</select>`;
    } else if (f.t === 'textarea') {
      inp = `<textarea id="rf_${f.n}" placeholder="Enter details…"></textarea>`;
    } else {
      inp = `<input type="${f.t}" id="rf_${f.n}" placeholder="${f.l}" ${f.a || ''}/>`;
    }
    return `<div class="${cls}"><label>${f.l}</label>${inp}</div>`;
  }).join('');

  showOwnerSub('ownerForm');
}

/* ─── G4. submitOwnerForm ─── */
function submitOwnerForm() {
  const cfg  = FORMS[currentFormType];
  const data = { type: currentFormType, registeredAt: new Date().toLocaleString() };
  let valid  = true;

  cfg.fields.forEach(f => {
    const el = document.getElementById('rf_' + f.n);
    if (!el) return;
    data[f.n] = el.value.trim();
    if (!el.value.trim() && f.t !== 'textarea' && f.t !== 'select') {
      el.style.borderColor = '#dc2626'; valid = false;
    } else { el.style.borderColor = ''; }
  });

  if (!valid) { alert('⚠️ Please fill all required fields.'); return; }

  const stored = getOwners();
  if (!stored[currentFormType]) stored[currentFormType] = [];
  stored[currentFormType].push(data);
  saveOwners(stored);

  const svc = SERVICE_TYPES.find(s => s.id === currentFormType);
  const nk  = Object.keys(data).find(k => k.toLowerCase().includes('name') && !k.toLowerCase().includes('owner') && !k.toLowerCase().includes('bank'));
  showToast(`✅ "${nk ? data[nk] : svc.name}" registered on HelpRadar!`);

  renderOwnerHomeList();
  showOwnerSub('ownerHome');
  updateHeroCount();
}

/* ─── G5. renderOwnerHomeList ─── */
function renderOwnerHomeList() {
  const owners = getOwners();
  const el     = document.getElementById('ownerRegList');
  const all    = Object.values(owners).flat();

  if (all.length === 0) {
    el.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--txt-muted)">
      <div style="font-size:52px;margin-bottom:14px">🏢</div>
      <div style="font-family:'Sora',sans-serif;font-size:20px;font-weight:700;color:var(--navy);margin-bottom:8px">No services registered yet</div>
      <p style="font-size:13px;line-height:1.6">Click <strong>Register New Service</strong> above to add your first listing.</p>
    </div>`;
    return;
  }

  el.innerHTML = all.map(item => {
    const svc  = SERVICE_TYPES.find(s => s.id === item.type);
    const nk   = Object.keys(item).find(k => k.toLowerCase().includes('name') && !k.toLowerCase().includes('owner') && !k.toLowerCase().includes('bank'));
    const name = nk ? item[nk] : svc.name;
    return `
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:18px 22px;margin-bottom:14px;display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;transition:box-shadow .2s" onmouseover="this.style.boxShadow='var(--sh-md)'" onmouseout="this.style.boxShadow='none'">
        <div>
          <div style="font-family:'Sora',sans-serif;font-size:16px;font-weight:700;color:var(--navy);margin-bottom:4px">${svc.icon} ${name}</div>
          <div style="font-size:12px;color:var(--txt-muted);margin-bottom:8px">${item.registeredAt || ''}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${item.city    ? `<span style="background:var(--off);border:1px solid var(--border-d);border-radius:20px;padding:3px 10px;font-size:11px;font-weight:700;color:var(--txt-mid)">📍 ${item.city}</span>` : ''}
            ${item.contact ? `<span style="background:var(--off);border:1px solid var(--border-d);border-radius:20px;padding:3px 10px;font-size:11px;font-weight:700;color:var(--txt-mid)">📞 ${item.contact}</span>` : ''}
            <span style="background:#f0fdf9;color:var(--teal);border:1px solid rgba(15,158,110,.2);border-radius:20px;padding:3px 10px;font-size:11px;font-weight:700">${svc.name}</span>
          </div>
        </div>
        <button onclick="showToast('📋 Details view coming soon!')" style="padding:8px 16px;background:var(--off);border:1.5px solid var(--border-d);border-radius:var(--r-sm);font-size:12px;font-weight:700;color:var(--txt-mid);cursor:pointer">View Details</button>
      </div>`;
  }).join('');
}


/* ══════════════════════════════════════════
   SECTION H · MODAL (View All Registered)
══════════════════════════════════════════ */

/* ─── H1. viewAllRegistered ─── */
function viewAllRegistered(typeId) {
  const svc    = SERVICE_TYPES.find(s => s.id === typeId);
  const owners = getOwners();
  const list   = owners[typeId] || [];
  const skip   = new Set(['type', 'registeredAt']);

  document.getElementById('modalTitle').textContent = `${svc.icon} All Registered ${svc.name}s`;

  const body = document.getElementById('modalBody');

  if (list.length === 0) {
    body.innerHTML = `
      <div class="modal-empty">
        <div class="e-ico">${svc.icon}</div>
        <h3>No ${svc.name}s Registered Yet</h3>
        <p>Owners can register by clicking <strong>Owner</strong> on the home screen and signing in.</p>
      </div>`;
  } else {
    body.innerHTML = list.map((item, i) => {
      const nk   = Object.keys(item).find(k => k.toLowerCase().includes('name') && !k.toLowerCase().includes('owner') && !k.toLowerCase().includes('bank'));
      const name = nk ? item[nk] : `${svc.name} #${i + 1}`;
      const details = Object.entries(item).filter(([k, v]) => v && !skip.has(k))
        .map(([k, v]) => `<div class="d-pair">${LBL[k] || k}: <strong>${k === 'workingDays' ? v + ' days/wk' : v}</strong></div>`).join('');

      return `
        <div class="modal-reg-item">
          <div class="modal-item-head">
            <span class="modal-item-name">${svc.icon} ${name}</span>
            ${i === 0 ? '<span style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;border-radius:20px;padding:3px 12px;font-size:11px;font-weight:700">📍 Nearest</span>' : ''}
          </div>
          <div class="modal-item-details">${details}</div>
          <div class="modal-item-actions">
            ${item.address ? `<button class="m-act m-act-blue" onclick="getDirectionsFor('${item.address}','${item.city||''}')">📍 Get Directions</button>` : ''}
            ${item.contact ? `<button class="m-act m-act-red" onclick="callService('${name}')">📞 Call</button>` : ''}
          </div>
          ${item.registeredAt ? `<div class="m-timestamp">Registered: ${item.registeredAt}</div>` : ''}
        </div>`;
    }).join('');
  }

  document.getElementById('listModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ─── H2. closeModal ─── */
function closeModal() {
  document.getElementById('listModal').classList.remove('open');
  document.body.style.overflow = '';
}
function closeModalOutside(e) { if (e.target.id === 'listModal') closeModal(); }


/* ══════════════════════════════════════════
   SECTION I · UTILITY FUNCTIONS
══════════════════════════════════════════ */

/* ─── I1. Call functions ─── */
function callService(name) { alert(`📞 Calling ${name}…\n(In a real app this dials the number.)`); }
function callEmergency(num, name) { alert(`🚨 Emergency call to ${num} for ${name}…\n(In a real app this immediately dials ${num}.)`); }

/* ─── I2. Directions ─── */
function getDirections(name) { window.open(`https://www.google.com/maps/search/${encodeURIComponent(name)}`, '_blank'); }
function getDirectionsFor(address, city) {
  window.open(`https://www.google.com/maps/search/${encodeURIComponent([address, city].filter(Boolean).join(', '))}`, '_blank');
}

/* ─── I3. Open Google Maps at user location ─── */
function openGoogleMaps() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      p => window.open(`https://www.google.com/maps/@${p.coords.latitude},${p.coords.longitude},15z`, '_blank'),
      () => window.open('https://www.google.com/maps', '_blank')
    );
  } else { window.open('https://www.google.com/maps', '_blank'); }
}

/* ─── I4. Toast notification ─── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}