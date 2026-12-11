import React,{useEffect,useId,useRef,useState} from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./gallery.css";
import bobo from "./photo-bobo_tlv";
import kazablan from "./photo-kazablan";
import kitan from "./photo-kitan";
import { base44 } from "@/api/base44Client";
import { fitImg } from "@/lib/img";

const OFFERS = [
  {
    id: "samba",
    num: 1,
    cat: "כל בוקר הטבה חדשה",
    brand: "Adidas",
    productName: "נעלי סמבה",
    labelOld: "מחיר שוק",
    priceOld: "519",
    priceNew: "299",
    saving: "220",
    desc: "נעלי אדידס מדגם סמבה OG.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/b7485969d_-2026-02-18T150744909.png",
  },
  {
    id: "kate_hill",
    num: 2,
    cat: "כל בוקר הטבה חדשה",
    brand: "Kate Hill",
    productName: "שלוש מזוודות קייט היל",
    labelOld: "מחיר שוק",
    priceOld: "1,999",
    priceNew: "249",
    saving: "1,750",
    desc: "סט 3 מזוודות קשיחות Kate Hill עם חומר PC מתרחב, גלגלים 360°, מנעול קומבינציה. גדלים: 20״, 24״, 28״ · שנה אחריות יבואן רשמי.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/8fb586f26_-2026-03-15T180501791.png",
  },
  {
    id: "kazablan",
    num: 3,
    cat: "תרבות ופנאי",
    brand: "הבימה",
    productName: "קזבלן בהבימה",
    labelOld: "מחיר שוק",
    priceOld: "350",
    priceNew: "77",
    saving: "273",
    desc: "כרטיס למחזמר קזבלן בהבימה, בכיכובו של איתי לוי.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/bb4b910ed_-2026-03-22T140039783.png",
  },
  {
    id: "alo_yoga",
    num: 4,
    cat: "אופנה ומותגים",
    brand: "Alo Yoga",
    productName: "טייץ אלו יוגה",
    labelOld: "מחיר שוק",
    priceOld: "499",
    priceNew: "224",
    saving: "275",
    desc: "טייץ יוגה של Alo Yoga מבד גמיש ונושם.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/82cf01fcc_87.png",
  },
  {
    id: "bobo_tlv",
    num: 5,
    cat: "נופש וחופשות",
    brand: "BoBo TLV",
    productName: "לילה לזוג במלון בובו תל אביב",
    labelOld: "מחיר שוק",
    priceOld: "1,790",
    priceNew: "899",
    saving: "891",
    desc: "לילה לזוג במלון בובו תל אביב · כולל לינה, עיסוי זוגי וארוחת בוקר זוגית.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/cf3b11fa5_-2026-03-22T133529822.png",
  },
  {
    id: "nespresso",
    num: 6,
    cat: "חשמל ואלקטרוניקה",
    brand: "Nespresso",
    productName: "מכונת נספרסו עם מקציף וקפסולות",
    labelOld: "מחיר שוק",
    priceOld: "833",
    priceNew: "589",
    saving: "244",
    desc: "מכונת נספרסו מדגם Inissia, עם מקציף חלב, 60 קפסולות ומשלוח.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/96816d966_92.png",
  },
  {
    id: "samsung",
    num: 7,
    cat: "חשמל ואלקטרוניקה",
    brand: "Samsung",
    productName: "סמסונג גלאקסי S25+",
    labelOld: "מחיר KSP",
    priceOld: "3,388",
    priceNew: "2,499",
    saving: "889",
    desc: "סמסונג גלאקסי S25+ עם מסך 6.7 אינץ׳ ומצלמה משולשת.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/c7ef06ffc_-2026-02-18T141936848.png",
  },
  {
    id: "iphone",
    num: 8,
    cat: "חשמל ואלקטרוניקה",
    brand: "Apple",
    productName: "iPhone 16 Pro",
    labelOld: "מחיר שוק",
    priceOld: "4,590",
    priceNew: "3,890",
    saving: "700",
    desc: "iPhone 16 Pro עם מעבד A18 Pro, מצלמת 48MP ומסגרת טיטניום.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/92d8c129a_-2026-02-18T150849922.png",
  },
  {
    id: "kitan",
    num: 9,
    cat: "בית וצריכה",
    brand: "Kitan",
    productName: "שמיכת כיתן",
    labelOld: "מחיר כיתן",
    priceOld: "449",
    priceNew: "139",
    saving: "310",
    desc: "שמיכת מזגן קיצית של כיתן. המחיר כולל משלוח.",
    img: "https://media.base44.com/images/public/69bc4105141d932b80ba9f27/6186b6abc_-2026-03-22T123739070.png",
  },
];


const CLEAN_PHOTOS = { bobo_tlv:bobo, kazablan, kitan };
const FRAMES={
 samba:[17,44.4,73,27.2], kate_hill:[22,43,52,42], alo_yoga:[41.5,38.4,20,56.3],
 nespresso:[21.5,48.2,50,35.9], samsung:[35.7,48.6,34.5,44.3], iphone:[28,46.2,45,42.8],
};
function Photo({offer}){
 const clip = useId();
 const clean = CLEAN_PHOTOS[offer.id];
 if (clean) return <img src={clean} alt={offer.productName} decoding="async" />;
 const [x,y,w,h]=FRAMES[offer.id], box=[x,y*1.25,w,h*1.25];
 return <svg role="img" aria-label={offer.productName} viewBox={box.join(" ")} preserveAspectRatio="xMidYMid meet">
   <defs><clipPath id={clip}>{offer.id==="alo_yoga" ? <polygon points="41.5,48 61.5,48 61.5,98 58.8,98 58.8,118.4 41.5,118.4"/> : <rect x={box[0]} y={box[1]} width={box[2]} height={box[3]} rx="1.4"/>}</clipPath></defs>
   <image href={fitImg(offer.img,640,800,76)} width="100" height="125" preserveAspectRatio="none" clipPath={"url(#"+clip+")"} onError={e=>{if(e.currentTarget.getAttribute("href")!==offer.img)e.currentTarget.setAttribute("href",offer.img);}} />
 </svg>;
}
function MixedText({value}) {
  return value.split(/((?:iPhone 16 Pro|S25\+|A18 Pro|48MP|Inissia|Alo Yoga|Kate Hill|OG))/).map((s,i)=>i%2?<bdi key={i} lang="en" dir="ltr">{s}</bdi>:s);
}
const money=(n)=><bdi dir="ltr">{n} ₪</bdi>;
function Prices({o}){
 return <span className="bb-offer-prices"><strong>{money(o.priceNew)}</strong><del aria-label={`${o.labelOld}: ${o.priceOld} שקלים`}>{money(o.priceOld)}</del><span>חיסכון {money(o.saving)}</span></span>;
}
export default function FeaturedOffersSlider(){
 const rail=useRef(null), cards=useRef([]), dialog=useRef(null), opener=useRef(null), [selected,setSelected]=useState(0), [current,setCurrent]=useState(0);
 useEffect(()=>{ const el=rail.current;if(!el)return;const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){io.disconnect();Promise.resolve(base44.analytics.track({eventName:"benefits_viewed"})).catch(()=>{});}},{threshold:.25});io.observe(el);return()=>io.disconnect();},[]);
 const go=(i)=>{
  i=(i+OFFERS.length)%OFFERS.length;
  const a=rail.current?.getBoundingClientRect(), b=cards.current[i]?.getBoundingClientRect();
  if(a&&b) rail.current.scrollBy({left:b.right-a.right, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  setCurrent(i);
 };
 const onScroll=()=>{const a=rail.current?.getBoundingClientRect(); if(!a) return;
  if(Math.abs(rail.current.scrollLeft)>=rail.current.scrollWidth-rail.current.clientWidth-2){setCurrent(OFFERS.length-1);return;}
  let n=0, distance=Infinity;
  cards.current.forEach((el,i)=>{const d=Math.abs(el.getBoundingClientRect().right-a.right);if(d<distance){n=i;distance=d;}});setCurrent(n);
 };
 const open=(i,e)=>{opener.current=e.currentTarget;setSelected(i);dialog.current.showModal();Promise.resolve(base44.analytics.track({eventName:"benefit_opened"})).catch(()=>{});};
 const close=()=>dialog.current.close();
 const o=OFFERS[selected];
 return <section id="benefits" className="bb-section bb-offer-gallery" aria-labelledby="bb-gallery-title">
  <div className="bb-gallery-top"><div className="bb-gallery-intro"><h2 id="bb-gallery-title">ככה נראות ההטבות במועדון</h2><p>דוגמאות ממועדונים שאנחנו מפעילים. בחרו כרטיס לפרטים.</p></div>
   <div className="bb-gallery-controls bb-gallery-pager" aria-label="דפדוף בהטבות">
    <button type="button" aria-label="הטבה קודמת" onClick={()=>go(current-1)}><ChevronRight aria-hidden="true" /></button>
    <span className="bb-gallery-count" aria-live="polite"><bdi dir="ltr">{current+1}</bdi> מתוך <bdi dir="ltr">{OFFERS.length}</bdi></span>
    <button type="button" aria-label="הטבה הבאה" onClick={()=>go(current+1)}><ChevronLeft aria-hidden="true" /></button>
   </div>
  </div>
  <ul ref={rail} className="bb-gallery-rail" onScroll={onScroll} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(current+(e.key==="ArrowLeft"?1:-1));}}} aria-label="דוגמאות להטבות" tabIndex={0}>
    {OFFERS.map((o,i)=><li key={o.id} ref={el=>cards.current[i]=el}>
      <button type="button" className="bb-offer-card" aria-haspopup="dialog" onClick={e=>open(i,e)}>
      <span className="bb-offer-media"><Photo offer={o}/></span>
      <span className="bb-offer-copy"><bdi className="bb-offer-brand">{o.brand}</bdi><strong className="bb-offer-name"><MixedText value={o.productName} /></strong><Prices o={o}/></span>
      </button>
    </li>)}
  </ul>
  <p className="bb-gallery-footnote">המחירים הם דוגמאות מפרסומים קודמים, לא הצעה בתוקף.</p>
  <dialog ref={dialog} className="bb-offer-dialog" aria-labelledby="bb-offer-modal-title" onClose={()=>opener.current?.focus({preventScroll:true})} onClick={e=>{if(e.target===dialog.current)close();}} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();setSelected((selected+(e.key==="ArrowLeft"?1:-1)+OFFERS.length)%OFFERS.length);}}}>
   <div className="bb-offer-dialog-inner">
    <div className="bb-dialog-nav bb-gallery-controls"><button type="button" aria-label="סגירה" autoFocus onClick={close}><X aria-hidden="true"/></button>
      <button type="button" aria-label="הטבה קודמת" onClick={()=>setSelected((selected+OFFERS.length-1)%OFFERS.length)}><ChevronRight aria-hidden="true"/></button>
      <button type="button" aria-label="הטבה הבאה" onClick={()=>setSelected((selected+1)%OFFERS.length)}><ChevronLeft aria-hidden="true"/></button></div>
    <div className="bb-offer-media" key={o.id}><Photo offer={o}/></div>
    <div className="bb-offer-copy"><bdi className="bb-offer-brand">{o.brand}</bdi><h3 id="bb-offer-modal-title" aria-live="polite"><MixedText value={o.productName} /></h3><p><MixedText value={o.desc} /></p><Prices o={o}/><p className="bb-gallery-footnote">דוגמה מפרסום קודם. אינה הצעה בתוקף.</p></div>
   </div>
  </dialog>
 </section>;
}

