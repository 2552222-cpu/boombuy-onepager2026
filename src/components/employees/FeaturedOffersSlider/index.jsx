import React,{useEffect,useRef,useState} from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { scrollToId } from "../uiHelpers";
import "./gallery.css";

// Source: boombuy's published member offers bank (decemberOffers.js on the company site).
// Prices describe the original offers, not prices available today.
const MEDIA = "https://boombuy.co.il/images/dec26-offers/";
const OFFERS = [
  {id:"calabria",kind:"הטבות לבית",brand:"Buona Casa",title:"פח Calabria על רגליים, 33 ליטר",photo:"buona-casa-calabria-33-black.jpg",alt:"פח Calabria שחור על רגליים",note:"פח בנפח 33 ליטר עם סגירה שקטה. בפרסום המקורי נכללו 20 שקיות.",price:170,reference:362},
  {id:"vega",kind:"חיסכון בקניות",brand:"VEGA",title:"תנור חימום לבית",photo:"vega-quartz.webp",alt:"תנור חימום קוורץ של VEGA על מעמד",note:"תנור קוורץ בהספק 2,000 ואט, עם מעמד.",price:99,reference:149},
  {id:"leeva",kind:"בית",brand:"Carbon",title:"כורסה שנפתחת למיטת יחיד",photo:"leeva-carbon.webp",alt:"כורסה נפתחת מדגם LEEVA",note:"דגם LEEVA עם שלושה מצבי גב וטעינת USB.",price:999,reference:2890},
  {id:"indigo", kind:"חופשות ותרבות",brand:"Hotel Indigo",title:"לילה והצגה לזוג",photo:"indigo-dec26.webp",alt:"מלון אינדיגו",note:"לילה במלון אינדיגו ברמת גן, ארוחת בוקר ושני כרטיסים להצגה לבחירה.",price:789,from:true},
];
const numberFormat=new Intl.NumberFormat("en");
function Money({amount}) {return <bdi dir="ltr" className="bb-amount">₪&nbsp;{numberFormat.format(amount)}</bdi>;}
const HERO_OFFERS = [
  {id:"hoka",kind:"הנעלה",brand:"HOKA",title:"HOKA",src:"/images/boombuy-hoka-catalog.webp",alt:"נעל ריצה שחורה של HOKA",price:499,logo:"/catalog/hoka-logo.png"},
  {id:"alo",kind:"אופנה",brand:"Alo Yoga",title:"טייץ נשים של Alo Yoga",src:"https://media.base44.com/images/public/69bc4105141d932b80ba9f27/82cf01fcc_87.png",alt:"טייץ נשים של Alo Yoga",price:224},
  {id:"ninja",kind:"חשמל ואלקטרוניקה",brand:"Ninja",title:"בלנדר ושייקר Nutri Pro-X",src:MEDIA+"ninja-nutri-pro-x.webp",alt:"בלנדר ושייקר Ninja Nutri Pro-X",price:499,reference:1390},
  {id:"olive",kind:"לבית וליוקר המחיה",brand:"סבא חביב",title:"מארז 6 ליטר שמן זית אסף גרניט",src:MEDIA+"saba-habib-asaf-granit-6l.webp",alt:"מארז שמן זית אסף גרניט",price:239,reference:479},
  {id:"iphone",kind:"חשמל ואלקטרוניקה",brand:"Apple",title:"iPhone 16 Pro",src:"https://media.base44.com/images/public/69bc4105141d932b80ba9f27/92d8c129a_-2026-02-18T150849922.png",alt:"iPhone 16 Pro מתוך קטלוג ההטבה",price:3890},
  ...OFFERS.map(offer=>({...offer,src:MEDIA+offer.photo})),
];

const heroImages = new Map();

function prepareHeroImage(src) {
  if (!heroImages.has(src)) {
    const image = new Image();
    image.src = src;
    const ready = image.decode().then(() => true, () => {
      heroImages.delete(src);
      return false;
    });
    heroImages.set(src, ready);
  }
  return heroImages.get(src);
}

export function HeroOffers() {
  const [frame,setFrame] = useState({ index:0, direction:1 });
  const reducedMotion = useReducedMotion();
  const pointer = useRef(null);
  const request = useRef(0);
  const [notice,setNotice] = useState("");
  const offer = HERO_OFFERS[frame.index];
  const total = HERO_OFFERS.length;
  useEffect(() => {
    for (const direction of [1,-1]) {
      prepareHeroImage(HERO_OFFERS[(frame.index + direction + total) % total].src);
    }
  },[frame.index,total]);
  useEffect(() => () => { request.current++; },[]);
  const move = async direction => {
    const id = ++request.current;
    const index = (frame.index + direction + total) % total;
    setNotice("");
    const ready = await prepareHeroImage(HERO_OFFERS[index].src);
    if (id !== request.current) return;
    if (ready) setFrame({index,direction});
    else setNotice("התמונה לא נטענה. אפשר לנסות שוב.");
  };
  const variants = {
    enter:direction=>({opacity:0,x:direction*18}),
    active:{opacity:1,x:0},
    exit:direction=>({opacity:0,x:direction*-12}),
  };
  return <section id="benefits" className="bb-hero-offers" aria-labelledby="bb-hero-offer-title"
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? 1 : -1);
    }}>
    <h2 id="bb-hero-offer-title">הטבות לדוגמה</h2>
    <div className="bb-hero-offer-stage"
      onPointerDown={event=>{pointer.current=[event.clientX,event.clientY];}}
      onPointerCancel={()=>{pointer.current=null;}}
      onPointerUp={event=>{
        if (!pointer.current) return;
        const [x,y]=pointer.current;
        pointer.current=null;
        const dx=event.clientX-x;
        if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(event.clientY-y)*1.4) move(dx>0 ? 1 : -1);
      }}>
      <AnimatePresence initial={false} custom={frame.direction}>
        <motion.div key={offer.id} className="bb-hero-offer-motion" custom={frame.direction}
          variants={variants} initial={reducedMotion ? false : "enter"} animate="active" exit={reducedMotion ? undefined : "exit"}
          transition={{duration:reducedMotion ? 0 : .34,ease:[.22,1,.36,1]}}>
          <div className="bb-hero-offer-picture"><img src={offer.src} alt={offer.alt} decoding="async" draggable={false} fetchPriority={frame.index===0 ? "high" : "auto"} /></div>
          <div className="bb-hero-offer-copy">
            <p className="bb-offer-meta">{offer.kind}{offer.brand && offer.id!=="hoka" && " · "}{offer.logo ? <img src={offer.logo} alt={offer.brand} /> : <bdi>{offer.brand}</bdi>}</p>
            <h3>{offer.title}</h3>
            {offer.note && (offer.from || !Number.isFinite(offer.price)) && <p>{offer.note}</p>}
            {Number.isFinite(offer.price) && <div className="bb-offer-price-line">
              <strong>{offer.from && <span>החל מ־</span>}<Money amount={offer.price}/></strong>
              {offer.reference && <><del aria-label={"מחיר השוואה: "+numberFormat.format(offer.reference)+" שקלים"}><Money amount={offer.reference}/></del><span className="bb-offer-saving">חיסכון <Money amount={offer.reference-offer.price}/></span></>}
            </div>}
          </div>
        </motion.div>
      </AnimatePresence>
      <button className="bb-hero-previous" type="button" onClick={()=>move(-1)} aria-label="הטבה קודמת">›</button>
      <button className="bb-hero-next" type="button" onClick={()=>move(1)} aria-label="הטבה הבאה">‹</button>
    </div>
    <span className="sr-only" aria-live="polite">{notice || offer.title}</span>
    <p className="bb-hero-offer-history">דוגמאות מהטבות שכבר פרסמנו. המחירים אינם בתוקף כיום.</p>
  </section>;
}

export default function FeaturedOffersSlider({backTarget}){
  const list=useRef(null);
  useEffect(()=>{
    if(!list.current || !("IntersectionObserver" in window)) return undefined;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      observer.disconnect();
      Promise.resolve(base44.analytics.track({eventName:"benefits_viewed"})).catch(()=>{});
    },{threshold:0.15});
    observer.observe(list.current);
    return ()=>observer.disconnect();
  },[]);
  const jump=(event)=>{
    const target=document.getElementById(backTarget);
    if(!target) return;
    event.preventDefault();
    target.focus({preventScroll:true});
    scrollToId(backTarget);
  };
  return <section id="benefits" className="bb-section bb-offer-gallery" aria-labelledby="bb-gallery-title">
    <header className="bb-gallery-intro">
      <h2 id="bb-gallery-title">הטבות מהתקופה האחרונה</h2>
      <p>אלה הטבות שכבר הצענו במועדונים שלנו. גללו לראות עוד.</p>
      <p className="bb-gallery-footnote">המחירים מהפרסומים המקוריים. אלה דוגמאות, לא הצעות בתוקף.</p>
    </header>
    <ul className="bb-gallery-scroll" ref={list} role="list" aria-label="דוגמאות להטבות">
      {OFFERS.map((o,index)=><li key={o.id} data-offer-id={o.id} className="bb-offer-card">
        <p className="bb-offer-meta">{o.kind}<span aria-hidden="true"> · </span><bdi>{o.brand}</bdi></p>
        <div className="bb-offer-media">
          <img src={MEDIA+o.photo} alt={o.alt} decoding="async" loading={index===0?"eager":"lazy"} />
        </div>
        <div className="bb-offer-copy">
          <h3>{o.title}</h3>
          <p className="bb-offer-desc">{o.note}</p>
          <div className="bb-offer-price-line">
            <strong>{o.from&&<span>החל מ־</span>}<Money amount={o.price}/></strong>
            {o.reference&&<><del aria-label={"מחיר השוואה בפרסום המקורי: "+numberFormat.format(o.reference)+" שקלים"}><Money amount={o.reference}/></del>
              <span className="bb-offer-saving">חיסכון <Money amount={o.reference-o.price}/></span></>}
          </div>
        </div>
      </li>)}
    </ul>
    {backTarget&&<a className="bb-gallery-back" href={"#"+backTarget} onClick={jump}><ArrowUp size={17} aria-hidden="true"/>חזרה לראש העמוד</a>}
  </section>;
}
