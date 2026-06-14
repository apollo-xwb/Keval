import { useState, useEffect } from "react";

const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --green:   #1B5E20;
      --green2:  #2E7D32;
      --gold:    #FFD43B;
      --flame:   #FF6B00;
      --cream:   #FFF8EE;
      --dark:    #0D1A0A;
      --charcoal:#1A2A15;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--dark); color: var(--cream); font-family: 'DM Sans', sans-serif; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes sunRise {
      from { transform: translateY(30px) scale(0.92); opacity: 0; }
      to   { transform: translateY(0) scale(1); opacity: 1; }
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255,212,59,0.4); }
      50%       { box-shadow: 0 0 0 12px rgba(255,212,59,0); }
    }
    @keyframes ticker {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes zoomIn {
      from { transform: scale(1.08); }
      to   { transform: scale(1); }
    }
    .food-card:hover .food-img { transform: scale(1.07); }
    .food-card:hover { border-color: var(--gold) !important; transform: translateY(-4px); }
  `}</style>
);

/* ── IMAGES ── */
const IMGS = {
  bunny1:  "https://www.mykitchen.co.za/wp-content/uploads/2016/07/Bunny-Chow.jpg",
  bunny2:  "https://thebigtastybite.com/wp-content/uploads/2021/07/DSC_3744.jpg",
  roti1:   "https://www.taste.co.za/wp-content/uploads/2021/03/mutton-curry-roti.jpg",
  roti2:   "https://www.taste.co.za/wp-content/uploads/2022/06/chicken-curry-roti.jpg",
  curry1:  "https://www.mykitchen.co.za/wp-content/uploads/2016/07/Bunny-Chow.jpg",
  curryRice: "https://www.taste.co.za/wp-content/uploads/2020/09/mutton-curry-rice.jpg",
  gatsby: "https://0815bbq.com/wp-content/uploads/2023/10/gatsby-sandwich-cape-town.jpg",
};

const NAV_ITEMS = ["Home","About","Menu","Order","Find Us","Brand Brief"];

function Nav({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:999,
      background: scrolled ? "rgba(13,26,10,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,212,59,0.15)" : "none",
      transition:"all 0.3s", padding:"0 24px",
      display:"flex", alignItems:"center", justifyContent:"space-between", height:"64px",
    }}>
      <div style={{ fontFamily:"'Bebas Neue'", fontSize:"22px", color:"var(--gold)", letterSpacing:"3px", cursor:"pointer" }}
           onClick={() => setActive("Home")}>
        🌅 SUNRISE
      </div>
      <div style={{ display:"flex", gap:"24px" }}>
        {NAV_ITEMS.map(item => (
          <button key={item} onClick={() => setActive(item)} style={{
            background:"none", border:"none", cursor:"pointer",
            fontFamily:"'DM Sans'", fontSize:"13px", fontWeight:500,
            color: active===item ? "var(--gold)" : "rgba(255,248,238,0.7)",
            borderBottom: active===item ? "2px solid var(--gold)" : "2px solid transparent",
            paddingBottom:"2px", transition:"all 0.2s",
          }}>{item}</button>
        ))}
      </div>
      <a href="tel:0216893250" style={{
        background:"var(--gold)", color:"var(--dark)",
        fontFamily:"'DM Sans'", fontWeight:700, fontSize:"12px",
        padding:"8px 18px", borderRadius:"4px", textDecoration:"none", letterSpacing:"0.5px",
      }}>ORDER NOW</a>
    </nav>
  );
}

function Ticker() {
  const items = ["🌅 NOW OPEN IN MOWBRAY","🍛 DURBAN-STYLE CURRIES","🫓 LEGENDARY ROTIS","🐰 BUNNY CHOWS","🚗 UBER EATS & MR D","📍 94 MAIN ROAD, MOWBRAY","📞 021 689 3250","⏰ TUES–SUN · 9:30–21:00"];
  const doubled = [...items,...items];
  return (
    <div style={{ background:"var(--gold)", overflow:"hidden", padding:"10px 0" }}>
      <div style={{ display:"flex", gap:"48px", whiteSpace:"nowrap", animation:"ticker 28s linear infinite" }}>
        {doubled.map((item,i) => (
          <span key={i} style={{ fontFamily:"'Bebas Neue'", fontSize:"15px", color:"var(--dark)", letterSpacing:"2px" }}>{item}</span>
        ))}
      </div>
    </div>
  );
}

/* ── HERO with food imagery strip ── */
function Hero({ setActive }) {
  const heroFoods = [
    { img: IMGS.bunny1, label: "Bunny Chow" },
    { img: IMGS.roti1,  label: "Curry Roti" },
    { img: IMGS.gatsby, label: "Roti Gatsby" },
    { img: IMGS.curryRice, label: "Curry & Rice" },
  ];
  return (
    <section style={{
      minHeight:"100vh",
      background:`radial-gradient(ellipse at 50% 60%, rgba(255,107,0,0.18) 0%, transparent 65%),
                  radial-gradient(ellipse at 80% 20%, rgba(255,212,59,0.10) 0%, transparent 50%),
                  var(--dark)`,
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      textAlign:"center", padding:"100px 24px 60px", position:"relative", overflow:"hidden",
    }}>
      <div style={{ animation:"sunRise 0.9s ease forwards", marginBottom:"24px" }}>
        <svg viewBox="0 0 120 70" width="120" height="70">
          <defs>
            <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD43B"/>
              <stop offset="100%" stopColor="#FF6B00"/>
            </linearGradient>
          </defs>
          <path d="M20 68 A40 40 0 0 1 100 68 Z" fill="url(#sg)"/>
          <ellipse cx="60" cy="68" rx="40" ry="16" fill="url(#sg)"/>
          {[[-32,-18],[-20,-28],[-8,-32],[8,-32],[20,-28],[32,-18]].map(([dx,dy],i) => (
            <line key={i} x1={60} y1={68} x2={60+dx} y2={68+dy} stroke="#FF6B00" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
          ))}
          <rect x="10" y="66" width="100" height="3" rx="1.5" fill="#2E7D32"/>
        </svg>
      </div>

      <div style={{ animation:"fadeUp 0.8s 0.2s ease both" }}>
        <p style={{ fontFamily:"'DM Sans'", fontSize:"12px", letterSpacing:"5px", color:"var(--gold)", marginBottom:"14px", fontWeight:500 }}>
          MOWBRAY, CAPE TOWN — EST. 1990 IN DURBAN
        </p>
      </div>
      <div style={{ animation:"fadeUp 0.8s 0.35s ease both" }}>
        <h1 style={{
          fontFamily:"'Bebas Neue'", fontSize:"clamp(56px, 12vw, 110px)", lineHeight:0.92,
          letterSpacing:"4px", marginBottom:"8px",
          background:"linear-gradient(135deg, #FFD43B 0%, #FF6B00 50%, #FFD43B 100%)",
          backgroundSize:"200% auto", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          animation:"shimmer 4s linear infinite",
        }}>SUNRISE<br/>CHIP 'N RANCH</h1>
      </div>
      <div style={{ animation:"fadeUp 0.8s 0.5s ease both" }}>
        <p style={{
          fontFamily:"'Lora'", fontStyle:"italic",
          fontSize:"clamp(17px, 3vw, 24px)", color:"rgba(255,248,238,0.85)",
          marginBottom:"36px", marginTop:"16px", maxWidth:"520px",
        }}>
          "Durban flavour. Cape Town soul. Thirty-five years of feeding people with heart."
        </p>
      </div>
      <div style={{ animation:"fadeUp 0.8s 0.65s ease both", display:"flex", gap:"14px", flexWrap:"wrap", justifyContent:"center", marginBottom:"56px" }}>
        <button onClick={() => setActive("Order")} style={{
          background:"var(--gold)", color:"var(--dark)", fontFamily:"'DM Sans'", fontWeight:700,
          fontSize:"15px", padding:"14px 32px", borderRadius:"4px", border:"none", cursor:"pointer",
          animation:"pulse 2.5s infinite", letterSpacing:"0.5px",
        }}>ORDER ONLINE</button>
        <button onClick={() => setActive("Menu")} style={{
          background:"transparent", color:"var(--cream)", fontFamily:"'DM Sans'", fontWeight:600,
          fontSize:"15px", padding:"14px 32px", borderRadius:"4px",
          border:"1px solid rgba(255,248,238,0.3)", cursor:"pointer",
        }}>VIEW MENU</button>
      </div>

      {/* Food image strip */}
      <div style={{ animation:"fadeUp 0.8s 0.8s ease both", width:"100%", maxWidth:"900px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:"12px" }}>
          {heroFoods.map((f,i) => (
            <div key={i} style={{ position:"relative", borderRadius:"8px", overflow:"hidden", aspectRatio:"1/1" }}>
              <img src={f.img} alt={f.label} style={{
                width:"100%", height:"100%", objectFit:"cover",
                display:"block", transition:"transform 0.5s ease",
              }}
                onMouseEnter={e => e.currentTarget.style.transform="scale(1.07)"}
                onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
                onError={e => { e.currentTarget.style.background="#1A2A15"; e.currentTarget.src=""; }}
              />
              <div style={{
                position:"absolute", inset:0,
                background:"linear-gradient(to top, rgba(13,26,10,0.75) 0%, transparent 55%)",
              }}/>
              <span style={{
                position:"absolute", bottom:"10px", left:"12px",
                fontFamily:"'Bebas Neue'", fontSize:"14px", color:"var(--gold)", letterSpacing:"2px",
              }}>{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position:"absolute", bottom:"28px", left:"50%", transform:"translateX(-50%)", opacity:0.35 }}>
        <div style={{ width:"1px", height:"40px", background:"var(--gold)", margin:"0 auto 6px" }}/>
        <p style={{ fontSize:"10px", letterSpacing:"3px", fontFamily:"'DM Sans'" }}>SCROLL</p>
      </div>
    </section>
  );
}

/* ── ABOUT ── */
function About() {
  return (
    <section style={{ padding:"90px 24px", maxWidth:"960px", margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"60px", alignItems:"center" }}>
        <div>
          <p style={{ fontFamily:"'DM Sans'", fontSize:"11px", letterSpacing:"4px", color:"var(--gold)", marginBottom:"16px", fontWeight:500 }}>THE STORY</p>
          <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:"clamp(42px,6vw,64px)", lineHeight:0.95, color:"var(--cream)", marginBottom:"24px", letterSpacing:"2px" }}>
            BORN IN DURBAN.<br/><span style={{ color:"var(--gold)" }}>RAISED IN CAPE TOWN.</span>
          </h2>
          <p style={{ fontFamily:"'Lora'", fontSize:"16px", lineHeight:1.9, color:"rgba(255,248,238,0.8)", marginBottom:"18px" }}>
            Sunrise Chip 'N Ranch started with a dream and a roti. In 1990, Baboo and Lala Birjanund took over a small Durban takeaway, renamed it, and began making the biggest, most flavourful rotis South Africa had ever tasted.
          </p>
          <p style={{ fontFamily:"'Lora'", fontSize:"16px", lineHeight:1.9, color:"rgba(255,248,238,0.8)", marginBottom:"28px" }}>
            In 1999, they spotted Cape Town's appetite for the real thing. Today, son Vikash, his wife Jenny, and their three sons run the Mowbray branch — same recipes, same heart, 35 years on.
          </p>
          <div style={{ display:"flex", gap:"32px" }}>
            {[["35+","Years of flavour"],["3","Generations"],["1990","The original"]].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"'Bebas Neue'", fontSize:"36px", color:"var(--gold)", lineHeight:1 }}>{v}</div>
                <div style={{ fontFamily:"'DM Sans'", fontSize:"12px", color:"rgba(255,248,238,0.5)", letterSpacing:"1px", marginTop:"4px" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Food imagery collage */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" }}>
          {[
            { img: IMGS.bunny2, label:"Bunny Chow", tall: true },
            { img: IMGS.roti2,  label:"Chicken Roti", tall: false },
            { img: IMGS.curryRice, label:"Curry & Rice", tall: false },
            { img: IMGS.gatsby, label:"Roti Gatsby", tall: false },
          ].map((f,i) => (
            <div key={i} style={{
              position:"relative", borderRadius:"6px", overflow:"hidden",
              aspectRatio: i===0 ? "3/4" : "1/1",
              gridRow: i===0 ? "span 2" : "auto",
            }}>
              <img src={f.img} alt={f.label} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                   onError={e => { e.currentTarget.parentElement.style.background="#1A2A15"; e.currentTarget.style.display="none"; }}/>
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(13,26,10,0.7) 0%, transparent 50%)" }}/>
              <span style={{ position:"absolute", bottom:"8px", left:"10px", fontFamily:"'Bebas Neue'", fontSize:"12px", color:"var(--gold)", letterSpacing:"2px" }}>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── MENU ── */
const MENU_DATA = [
  { cat:"🫓 Rotis", color:"#FF6B00", items:[
    { name:"Meat Curry Roti", desc:"Legendary-size roti with authentic Durban meat curry", price:"From R65", img: IMGS.roti1 },
    { name:"Veg Curry Roti", desc:"Bean & cheese or full veg curry, old-school style", price:"From R55", img: IMGS.roti2 },
    { name:"Roti Gatsby", desc:"The CPT invention — overfilled, iconic, dangerous", price:"From R95", img: IMGS.gatsby },
    { name:"Full-House Gatsby", desc:"Everything in. Not for the faint-hearted.", price:"From R120", img: IMGS.gatsby },
  ]},
  { cat:"🐰 Bunny Chows", color:"#FFD43B", items:[
    { name:"¼ Meat Bunny", desc:"Hollowed bread filled with rich Durban meat curry", price:"From R55", img: IMGS.bunny1 },
    { name:"½ Meat Bunny", desc:"The real deal, full portion", price:"From R85", img: IMGS.bunny2 },
    { name:"¼ Veg Bunny", desc:"Vegetarian curry, no compromise on flavour", price:"From R45", img: IMGS.bunny1 },
    { name:"½ Veg Bunny", desc:"Full veg bunny, Durban-certified", price:"From R70", img: IMGS.bunny2 },
  ]},
  { cat:"🍛 Curry & Rice", color:"#81C784", items:[
    { name:"Meat Curry & Rice", desc:"Classic. Generous. The way ouma intended.", price:"From R65", img: IMGS.curryRice },
    { name:"Veg Curry & Rice", desc:"Full-flavour vegetarian plate", price:"From R55", img: IMGS.curryRice },
    { name:"Family Special", desc:"Feed the whole crew — curry, roti, rice combo", price:"POA", img: IMGS.roti1 },
  ]},
  { cat:"🍔 Burgers & Sides", color:"#CE93D8", items:[
    { name:"Burger & Chips", desc:"Proper burger, proper chips, proper value", price:"From R55", img: null },
    { name:"Chips Regular", desc:"Golden, crispy, Mowbray-approved", price:"From R25", img: null },
    { name:"Chips Large", desc:"For when regular just won't cut it", price:"From R35", img: null },
  ]},
];

function Menu() {
  const [activeCat, setActiveCat] = useState(0);
  return (
    <section style={{ padding:"90px 24px", background:"var(--charcoal)" }}>
      <div style={{ maxWidth:"940px", margin:"0 auto" }}>
        <p style={{ fontFamily:"'DM Sans'", fontSize:"11px", letterSpacing:"4px", color:"var(--gold)", marginBottom:"14px", fontWeight:500, textAlign:"center" }}>WHAT WE SERVE</p>
        <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:"clamp(42px,6vw,64px)", color:"var(--cream)", textAlign:"center", marginBottom:"36px", letterSpacing:"3px" }}>THE MENU</h2>

        <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", justifyContent:"center", marginBottom:"36px" }}>
          {MENU_DATA.map((c,i) => (
            <button key={i} onClick={() => setActiveCat(i)} style={{
              background: activeCat===i ? MENU_DATA[i].color : "transparent",
              color: activeCat===i ? "var(--dark)" : "rgba(255,248,238,0.6)",
              fontFamily:"'DM Sans'", fontWeight:600, fontSize:"13px",
              padding:"8px 20px", borderRadius:"4px",
              border: activeCat===i ? `1px solid ${MENU_DATA[i].color}` : "1px solid rgba(255,248,238,0.2)",
              cursor:"pointer", transition:"all 0.2s",
            }}>{c.cat}</button>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px,1fr))", gap:"16px" }}>
          {MENU_DATA[activeCat].items.map((item) => (
            <div key={item.name} className="food-card" style={{
              background:"rgba(255,248,238,0.04)",
              border:"1px solid rgba(255,212,59,0.15)",
              borderRadius:"8px", overflow:"hidden",
              transition:"border-color 0.25s, transform 0.25s",
              cursor:"default",
            }}>
              {item.img && (
                <div style={{ height:"180px", overflow:"hidden", position:"relative" }}>
                  <img src={item.img} alt={item.name} className="food-img" style={{
                    width:"100%", height:"100%", objectFit:"cover", display:"block",
                    transition:"transform 0.5s ease",
                  }}
                    onError={e => { e.currentTarget.parentElement.style.display="none"; }}
                  />
                  <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(26,42,21,0.6) 0%, transparent 60%)" }}/>
                  <span style={{
                    position:"absolute", top:"10px", right:"10px",
                    background: MENU_DATA[activeCat].color,
                    color:"var(--dark)", fontFamily:"'Bebas Neue'", fontSize:"13px",
                    letterSpacing:"1px", padding:"3px 10px", borderRadius:"3px",
                  }}>{item.price}</span>
                </div>
              )}
              <div style={{ padding:"16px 18px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"6px" }}>
                  <h3 style={{ fontFamily:"'DM Sans'", fontWeight:700, fontSize:"15px", color:"var(--cream)" }}>{item.name}</h3>
                  {!item.img && <span style={{ fontFamily:"'Bebas Neue'", fontSize:"15px", color:MENU_DATA[activeCat].color, letterSpacing:"1px", marginLeft:"8px", whiteSpace:"nowrap" }}>{item.price}</span>}
                </div>
                <p style={{ fontFamily:"'DM Sans'", fontSize:"13px", color:"rgba(255,248,238,0.5)", lineHeight:1.6 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p style={{ textAlign:"center", fontFamily:"'Lora'", fontStyle:"italic", fontSize:"14px", color:"rgba(255,248,238,0.35)", marginTop:"28px" }}>
          Full menu on Uber Eats &amp; Mr D Food. Prices may vary.
        </p>
      </div>
    </section>
  );
}

/* ── ORDER ── */

const UberEatsLogo = () => (
  <svg viewBox="0 0 200 60" width="120" height="36">
    <rect width="200" height="60" rx="6" fill="#06C167"/>
    <text x="16" y="42" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="28" fill="white" letterSpacing="-1">Uber</text>
    <text x="85" y="42" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="28" fill="white" letterSpacing="-1">Eats</text>
    <circle cx="77" cy="30" r="4" fill="white"/>
  </svg>
);

const MrDLogo = () => (
  <svg viewBox="0 0 200 60" width="120" height="36">
    <rect width="200" height="60" rx="6" fill="#E63B2E"/>
    <text x="14" y="43" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="30" fill="white" letterSpacing="-1">Mr D</text>
    <rect x="90" y="12" width="2" height="36" fill="rgba(255,255,255,0.4)" rx="1"/>
    <text x="100" y="34" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="white">FOOD</text>
    <text x="100" y="50" fontFamily="Arial, sans-serif" fontWeight="400" fontSize="11" fill="rgba(255,255,255,0.8)">DELIVERY</text>
  </svg>
);

function Order() {
  return (
    <section style={{ padding:"90px 24px", maxWidth:"860px", margin:"0 auto", textAlign:"center" }}>
      <p style={{ fontFamily:"'DM Sans'", fontSize:"11px", letterSpacing:"4px", color:"var(--gold)", marginBottom:"14px", fontWeight:500 }}>HOW TO GET IT</p>
      <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:"clamp(42px,6vw,64px)", color:"var(--cream)", marginBottom:"14px", letterSpacing:"3px" }}>ORDER YOUR WAY</h2>
      <p style={{ fontFamily:"'Lora'", fontStyle:"italic", fontSize:"18px", color:"rgba(255,248,238,0.65)", marginBottom:"52px" }}>"Feeling lazy? We got you."</p>

      {/* Delivery platform cards — prominent */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px", marginBottom:"24px" }}>
        {/* Uber Eats */}
        <div style={{
          background:"#042a1a",
          border:"2px solid #06C167",
          borderRadius:"12px", padding:"32px 24px",
          display:"flex", flexDirection:"column", alignItems:"center", gap:"16px",
          position:"relative", overflow:"hidden",
        }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:"4px", background:"#06C167" }}/>
          <img
            src="https://logosdownload.com/logo/uber-eats-logo-big.png"
            alt="Uber Eats"
            style={{ height:"44px", objectFit:"contain", filter:"brightness(0) invert(1)" }}
            onError={e => { e.currentTarget.style.display="none"; e.currentTarget.nextSibling.style.display="flex"; }}
          />
          <div style={{ display:"none", alignItems:"center", justifyContent:"center" }}>
            <UberEatsLogo/>
          </div>
          <p style={{ fontFamily:"'DM Sans'", fontSize:"13px", color:"rgba(255,248,238,0.6)", margin:0 }}>
            Fast delivery to Mowbray &amp; surrounds
          </p>
          <div style={{
            background:"#06C167", color:"white",
            fontFamily:"'DM Sans'", fontWeight:700, fontSize:"12px",
            padding:"4px 14px", borderRadius:"20px", letterSpacing:"1px",
          }}>🎉 R50 OFF FIRST ORDER</div>
          <a href="https://www.ubereats.com/za/store/sunrise-chip-n-ranch" target="_blank" rel="noreferrer" style={{
            display:"block", width:"100%", background:"#06C167", color:"white",
            fontFamily:"'DM Sans'", fontWeight:700, fontSize:"14px",
            padding:"13px 0", borderRadius:"6px", textDecoration:"none", letterSpacing:"0.5px",
          }}>ORDER ON UBER EATS →</a>
        </div>

        {/* Mr D Food */}
        <div style={{
          background:"#2a0a09",
          border:"2px solid #E63B2E",
          borderRadius:"12px", padding:"32px 24px",
          display:"flex", flexDirection:"column", alignItems:"center", gap:"16px",
          position:"relative", overflow:"hidden",
        }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:"4px", background:"#E63B2E" }}/>
          <img
            src="https://play-lh.googleusercontent.com/Uw-hmGmW50ttLOhfm1aUgF0B1MHGY8BFD7Wh3qH7ZSMqWBBVAFENalC7DVSVjvlmXQ=w240-h480-rw"
            alt="Mr D Food"
            style={{ height:"44px", width:"44px", objectFit:"contain", borderRadius:"10px" }}
            onError={e => { e.currentTarget.style.display="none"; e.currentTarget.nextSibling.style.display="flex"; }}
          />
          <div style={{ display:"none", alignItems:"center", justifyContent:"center" }}>
            <MrDLogo/>
          </div>
          <p style={{ fontFamily:"'DM Sans'", fontSize:"13px", color:"rgba(255,248,238,0.6)", margin:0 }}>
            Speedy delivery, Cape Town wide
          </p>
          <div style={{
            background:"#E63B2E", color:"white",
            fontFamily:"'DM Sans'", fontWeight:700, fontSize:"12px",
            padding:"4px 14px", borderRadius:"20px", letterSpacing:"1px",
          }}>📍 MOWBRAY &amp; SURROUNDS</div>
          <a href="https://www.mrd.com/restaurants" target="_blank" rel="noreferrer" style={{
            display:"block", width:"100%", background:"#E63B2E", color:"white",
            fontFamily:"'DM Sans'", fontWeight:700, fontSize:"14px",
            padding:"13px 0", borderRadius:"6px", textDecoration:"none", letterSpacing:"0.5px",
          }}>ORDER ON MR D →</a>
        </div>
      </div>

      {/* Also available strip */}
      <div style={{
        background:"var(--charcoal)", border:"1px solid rgba(255,248,238,0.1)",
        borderRadius:"12px", padding:"20px 24px",
        display:"flex", gap:"0", marginBottom:"24px",
        overflow:"hidden",
      }}>
        {[
          { icon:"📞", title:"Call to Order", sub:"021 689 3250", color:"var(--gold)", href:"tel:0216893250", bg:"rgba(255,212,59,0.08)" },
          { icon:"🚶", title:"Walk In", sub:"94 Main Rd, Mowbray", color:"#81C784", href:"https://maps.google.com/?q=94+Main+Road+Mowbray+Cape+Town", bg:"rgba(129,194,132,0.08)" },
        ].map((o, i) => (
          <a key={o.title} href={o.href} style={{
            flex:1, display:"flex", alignItems:"center", gap:"14px",
            textDecoration:"none", padding:"10px 20px",
            borderRight: i===0 ? "1px solid rgba(255,248,238,0.1)" : "none",
            background: o.bg,
          }}>
            <span style={{ fontSize:"28px" }}>{o.icon}</span>
            <div style={{ textAlign:"left" }}>
              <div style={{ fontFamily:"'DM Sans'", fontWeight:700, fontSize:"14px", color: o.color }}>{o.title}</div>
              <div style={{ fontFamily:"'DM Sans'", fontSize:"12px", color:"rgba(255,248,238,0.5)" }}>{o.sub}</div>
            </div>
          </a>
        ))}
      </div>

      {/* Hours */}
      <div style={{ background:"var(--charcoal)", border:"1px solid rgba(255,212,59,0.2)", borderRadius:"8px", padding:"22px 28px", display:"flex", alignItems:"center", gap:"20px", textAlign:"left", flexWrap:"wrap" }}>
        <span style={{ fontSize:"32px" }}>⏰</span>
        <div>
          <div style={{ fontFamily:"'Bebas Neue'", fontSize:"20px", color:"var(--gold)", letterSpacing:"2px", marginBottom:"4px" }}>TRADING HOURS</div>
          <div style={{ fontFamily:"'DM Sans'", fontSize:"14px", color:"rgba(255,248,238,0.7)", lineHeight:1.8 }}>
            Tuesday – Sunday: 9:30 AM – 9:00 PM<br/>
            <span style={{ color:"rgba(255,107,0,0.8)" }}>Closed Mondays</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FIND US ── */
function FindUs() {
  return (
    <section style={{ padding:"90px 24px", background:"var(--charcoal)" }}>
      <div style={{ maxWidth:"860px", margin:"0 auto" }}>
        <p style={{ fontFamily:"'DM Sans'", fontSize:"11px", letterSpacing:"4px", color:"var(--gold)", marginBottom:"14px", fontWeight:500 }}>COME FIND US</p>
        <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:"clamp(42px,6vw,64px)", color:"var(--cream)", marginBottom:"40px", letterSpacing:"3px" }}>WE'RE IN MOWBRAY</h2>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"40px", alignItems:"start" }}>
          <div>
            {[["📍","Address","94 Main Road, Mowbray\nCape Town, 7700"],["📞","Phone","021 689 3250"],["⏰","Hours","Tue–Sun: 9:30–21:00\nClosed Mondays"],["🛵","Delivery","Uber Eats & Mr D Food"],["📱","Social","@SunriseChipNRanchCPT"]].map(([icon,label,val]) => (
              <div key={label} style={{ display:"flex", gap:"16px", marginBottom:"24px" }}>
                <span style={{ fontSize:"20px", flexShrink:0, marginTop:"2px" }}>{icon}</span>
                <div>
                  <div style={{ fontFamily:"'DM Sans'", fontWeight:700, fontSize:"13px", color:"var(--gold)", letterSpacing:"1px", marginBottom:"4px" }}>{label}</div>
                  <div style={{ fontFamily:"'DM Sans'", fontSize:"14px", color:"rgba(255,248,238,0.7)", lineHeight:1.7, whiteSpace:"pre-line" }}>{val}</div>
                </div>
              </div>
            ))}
            <a href="https://maps.google.com/?q=94+Main+Road+Mowbray+Cape+Town" target="_blank" rel="noreferrer"
               style={{ display:"inline-block", background:"var(--gold)", color:"var(--dark)", fontFamily:"'DM Sans'", fontWeight:700, fontSize:"14px", padding:"12px 28px", borderRadius:"4px", textDecoration:"none", marginTop:"8px" }}>GET DIRECTIONS →</a>
          </div>
          <div style={{ background:"rgba(255,248,238,0.04)", border:"1px solid rgba(255,212,59,0.2)", borderRadius:"4px", height:"340px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
            <span style={{ fontSize:"48px", marginBottom:"14px" }}>🗺️</span>
            <p style={{ fontFamily:"'DM Sans'", fontSize:"14px", color:"rgba(255,248,238,0.5)", textAlign:"center", maxWidth:"200px", lineHeight:1.7 }}>94 Main Road<br/>Mowbray, Cape Town<br/>Near UCT &amp; Rondebosch</p>
            <a href="https://maps.google.com/?q=94+Main+Road+Mowbray+Cape+Town" target="_blank" rel="noreferrer"
               style={{ marginTop:"16px", color:"var(--gold)", fontFamily:"'DM Sans'", fontSize:"13px", fontWeight:600 }}>Open in Google Maps ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── BRAND BRIEF ── */
const BRIEF_SECTIONS = [
  { label:"Brand Positioning", icon:"🎯", color:"#FFD43B", content:`POSITIONING STATEMENT\nSunrise Chip 'N Ranch is Cape Town's most beloved Durban-style takeaway — a third-generation family institution serving legendary rotis, bunny chows, and curry gatsbys to students, workers, and locals from 94 Main Road, Mowbray.\n\nTAGLINE CONCEPTS\n→ "Durban flavour. Cape Town soul." (Primary)\n→ "Legendary since 1990."\n→ "Real curry. Real family. Real flavour."\n→ "The OG Durban takeaway in your city."` },
  { label:"About Page Copy", icon:"📖", color:"#81C784", content:`PARAGRAPH 1\nWe're Sunrise Chip 'N Ranch — a Durban-born, Cape Town-raised family takeaway serving the real thing since 1990. Baboo and Lala Birjanund started with a dream and a roti at 89 Sparks Road, Overport. Thirty-five years later, their son Vikash, his wife Jenny, and their three sons are still at it — at 94 Main Road, Mowbray.\n\nPARAGRAPH 2\nWe specialise in authentic Durban Indian curry — meat and veg — served the way it was always meant to be: in a roti, in a bunny chow, on rice, or in a gatsby that'll rearrange your life. No shortcuts. No compromises. Same recipes, same heart.` },
  { label:"Website Structure", icon:"🏗️", color:"#FF6B00", content:`MAIN PAGES\n1. Home — Hero, ticker, food strip, about snippet, menu preview, order CTA\n2. About — Founders story, family photo, milestones timeline\n3. Menu — Full categorised menu with food imagery\n4. Order — Uber Eats, Mr D, phone, walk-in, hours\n5. Find Us — Address, map embed, trading hours\n6. Gallery — Food shots, family photos, store photos\n\nFOOTER\nAddress · Phone · Hours · Uber Eats · Mr D · Instagram · Facebook` },
  { label:"Hero Banner Copy", icon:"🌅", color:"#FFD43B", content:`OPTION 1 (Emotional)\nHeadline: "Durban flavour. Cape Town soul."\nSub: "Authentic Durban-style curry, rotis & bunny chows — made by the same family since 1990. Now at 94 Main Road, Mowbray."\nCTA: "Order Now" / "See the Menu"\n\nOPTION 2 (Punchy)\nHeadline: "The legendary roti is here."\nSub: "Sunrise Chip 'N Ranch — Durban's finest, now in Mowbray. Walk in or order on Uber Eats."\n\nOPTION 3 (Student energy)\nHeadline: "Feeling hungry? We got you."\nSub: "Real Durban curry, huge rotis, proper bunny chows. Affordable. Always."` },
  { label:"Tone of Voice", icon:"🎤", color:"#64B5F6", content:`VOICE PROFILE\nWarm, direct, proudly South African. Casual without being sloppy. Confident without being arrogant.\n\nFORMALITY LEVEL: 3/10\nSLANG LEVEL: Light SA English — "lekker", "heita", "sorted" — natural, never forced.\nTARGET AUDIENCE: Students 18–26, young professionals, Cape Town locals, Durban diaspora.\n\nDO:\n✓ Use "you" and "we" language\n✓ Reference student life: late nights, exams, end of month\n✓ Keep it short — these people scroll fast\n✓ Lead with the food, back it with the story\n\nDON'T:\n✗ Overly formal corporate copy\n✗ Generic "quality ingredients" filler\n✗ Ignore the heritage — it's a superpower` },
  { label:"Social Media Guide", icon:"📱", color:"#CE93D8", content:`CAPTION FORMAT\n[Emoji] [Hook — max 8 words]\n[1–2 sentences of flavour copy]\n[CTA]\n[5–8 hashtags]\n\nEXAMPLE POST 1 — Product\n🌅 The roti that started it all.\nBean and cheese. Chips and curry. Or both.\n94 Main Road, Mowbray. Walk in or order on Uber Eats.\n#SunriseChipNRanch #DurbanCurry #CapeTownFood #RotiLife #MowbrayEats\n\nEXAMPLE POST 2 — Relatable\n😮‍💨 It's 7PM. You've got nothing in the fridge.\nBunny chow from R45. Just saying.\n#SunriseChipNRanch #StudentFood #BunnyChow #CapeTownTakeaway\n\nEXAMPLE POST 3 — Heritage\n👨‍👩‍👦 Three generations. One recipe. Zero compromises.\nOur family has been making this curry since 1990.\n#FamilyBusiness #DurbanStyle #Since1990 #SunriseChipNRanch` },
];

function BrandBrief() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding:"90px 24px", maxWidth:"860px", margin:"0 auto" }}>
      <p style={{ fontFamily:"'DM Sans'", fontSize:"11px", letterSpacing:"4px", color:"var(--gold)", marginBottom:"14px", fontWeight:500 }}>FOR CONSOLER CONSULTING</p>
      <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:"clamp(42px,6vw,64px)", color:"var(--cream)", marginBottom:"14px", letterSpacing:"3px" }}>BRAND &amp; WEBSITE BRIEF</h2>
      <p style={{ fontFamily:"'Lora'", fontStyle:"italic", fontSize:"16px", color:"rgba(255,248,238,0.55)", marginBottom:"44px" }}>Full copywriting framework — click each section to expand.</p>
      <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
        {BRIEF_SECTIONS.map((s,i) => (
          <div key={i} style={{ background:"var(--charcoal)", border:`1px solid ${open===i ? s.color : "rgba(255,248,238,0.1)"}`, borderRadius:"4px", overflow:"hidden", transition:"border-color 0.2s" }}>
            <button onClick={() => setOpen(open===i ? null : i)} style={{ width:"100%", background:"none", border:"none", cursor:"pointer", padding:"20px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                <span style={{ fontSize:"22px" }}>{s.icon}</span>
                <span style={{ fontFamily:"'Bebas Neue'", fontSize:"20px", color: open===i ? s.color : "var(--cream)", letterSpacing:"2px" }}>{s.label.toUpperCase()}</span>
              </div>
              <span style={{ color:"rgba(255,248,238,0.4)", fontSize:"18px" }}>{open===i ? "▲" : "▼"}</span>
            </button>
            {open===i && (
              <div style={{ padding:"0 24px 24px" }}>
                <div style={{ borderTop:"1px solid rgba(255,248,238,0.08)", paddingTop:"20px" }}>
                  {s.content.split("\n").map((line,j) => {
                    if (line.startsWith("→")||line.startsWith("✓")||line.startsWith("✗")||line.match(/^EXAMPLE/)) return <p key={j} style={{ fontFamily:"'DM Sans'", fontSize:"14px", color: line.startsWith("✓") ? "#81C784" : line.startsWith("✗") ? "#FF6B00" : "rgba(255,248,238,0.75)", lineHeight:1.9, margin:"2px 0" }}>{line}</p>;
                    if (line.match(/^[A-Z\s&0-9.]+$/) && line.length>3) return <p key={j} style={{ fontFamily:"'Bebas Neue'", fontSize:"16px", color:s.color, letterSpacing:"2px", marginTop:"18px", marginBottom:"6px" }}>{line}</p>;
                    if (line.trim()==="") return <br key={j}/>;
                    return <p key={j} style={{ fontFamily:"'DM Sans'", fontSize:"14px", color:"rgba(255,248,238,0.7)", lineHeight:1.9 }}>{line}</p>;
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer({ setActive }) {
  return (
    <footer style={{ background:"var(--dark)", borderTop:"1px solid rgba(255,212,59,0.15)", padding:"48px 24px 28px", textAlign:"center" }}>
      <div style={{ fontFamily:"'Bebas Neue'", fontSize:"32px", color:"var(--gold)", letterSpacing:"4px", marginBottom:"8px" }}>🌅 SUNRISE CHIP 'N RANCH</div>
      <p style={{ fontFamily:"'DM Sans'", fontSize:"13px", color:"rgba(255,248,238,0.45)", marginBottom:"24px" }}>94 Main Road, Mowbray, Cape Town 7700 · 021 689 3250 · Tue–Sun 9:30–21:00</p>
      <div style={{ display:"flex", gap:"20px", justifyContent:"center", flexWrap:"wrap", marginBottom:"28px" }}>
        {["Home","About","Menu","Order","Find Us"].map(item => (
          <button key={item} onClick={() => setActive(item)} style={{ background:"none", border:"none", cursor:"pointer", fontFamily:"'DM Sans'", fontSize:"13px", color:"rgba(255,248,238,0.45)" }}>{item}</button>
        ))}
      </div>
      <p style={{ fontFamily:"'DM Sans'", fontSize:"11px", color:"rgba(255,248,238,0.25)", letterSpacing:"1px" }}>© 2025 SUNRISE CHIP 'N RANCH CPT · MANAGED BY CONSOLER CONSULTING</p>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");
  const handleSetActive = (page) => { setActive(page); window.scrollTo({ top:0, behavior:"smooth" }); };

  return (
    <>
      <FontLink/>
      <Nav active={active} setActive={handleSetActive}/>
      <Ticker/>
      {active==="Home" && <><Hero setActive={handleSetActive}/><About/><Menu/><Order/></>}
      {active==="About" && <About/>}
      {active==="Menu" && <Menu/>}
      {active==="Order" && <Order/>}
      {active==="Find Us" && <FindUs/>}
      {active==="Brand Brief" && <BrandBrief/>}
      <Footer setActive={handleSetActive}/>
    </>
  );
}