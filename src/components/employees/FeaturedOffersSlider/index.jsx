import React,{useEffect,useRef} from "react";
import { ArrowUp } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { scrollToId } from "../uiHelpers";
import "./gallery.css";

// Source: boombuy's published member offers bank (decemberOffers.js on the company site).
// Prices describe the original offers, not prices available today.
const MEDIA = "https://boombuy.co.il/images/dec26-offers/";
const OFFERS = [
  {id:"indigo", kind:"חופשות ותרבות",brand:"Hotel Indigo",title:"לילה והצגה לזוג",photo:"indigo-dec26.webp",alt:"מלון אינדיגו",note:"לילה במלון אינדיגו ברמת גן, ארוחת בוקר ושני כרטיסים להצגה לבחירה.",price:789,from:true},
  {id:"calabria",kind:"הטבות לבית",brand:"Buona Casa",title:"פח Calabria על רגליים, 33 ליטר",photo:"buona-casa-calabria-33-black.jpg",alt:"פח Calabria שחור על רגליים",note:"פח בנפח 33 ליטר עם סגירה שקטה. בפרסום המקורי נכללו 20 שקיות.",price:170,reference:362},
  {id:"vega",kind:"חיסכון בקניות",brand:"VEGA",title:"תנור חימום לבית",photo:"vega-quartz.webp",alt:"תנור חימום קוורץ של VEGA על מעמד",note:"תנור קוורץ בהספק 2,000 ואט, עם מעמד.",price:99,reference:149},
  {id:"leeva",kind:"בית",brand:"Carbon",title:"כורסה שנפתחת למיטת יחיד",photo:"leeva-carbon.webp",alt:"כורסה נפתחת מדגם LEEVA",note:"דגם LEEVA עם שלושה מצבי גב וטעינת USB.",price:999,reference:2890},
];
const numberFormat=new Intl.NumberFormat("en");
function Money({amount}) {return <bdi dir="ltr" className="bb-amount">{numberFormat.format(amount)}&nbsp;₪</bdi>;}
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
        <div className="bb-offer-media">
          <img src={MEDIA+o.photo} alt={o.alt} decoding="async" loading={index===0?"eager":"lazy"} />
        </div>
        <div className="bb-offer-copy">
          <p className="bb-offer-meta">{o.kind}<span aria-hidden="true"> · </span><bdi>{o.brand}</bdi></p>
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
