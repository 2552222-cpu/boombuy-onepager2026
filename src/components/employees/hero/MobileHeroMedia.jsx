import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { VIDEO_SRC } from "./heroShared";

const POSTER = "data:image/webp;

export default function MobileHeroMedia({ reducedMotion, buttonStyle }) {
  const video = useRef(null);
  const manualPause = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (reducedMotion) { el.pause(); return; }
    let inView = false;
    function update() {
      if (inView && !document.hidden && !manualPause.current) el.play().catch(() => {});
      else if (!el.paused) el.pause();
    }
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { inView=entry.isIntersecting; update(); }, {threshold:.35});
    observer.observe(el);
    document.addEventListener("visibilitychange",update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange",update); };
  }, [reducedMotion]);

  function toggle() {
    const el=video.current;
    if (!el) return;
    if (!el.paused) { manualPause.current=true; el.pause(); return; }
    manualPause.current=false;
    if (el.ended) el.currentTime=0;
    setError(false);
    el.play().catch(()=>setError(true));
  }

  return (
    <>
      <video ref={video} aria-label="סרטון המחשה: כך מועדון העובדים מרכז את ההטבות"
        src={VIDEO_SRC} poster={POSTER} width={1280} height={720}
        muted playsInline loop={!reducedMotion} preload="none"
        onPlaying={()=>{setPlaying(true);setEnded(false);}} onPause={()=>setPlaying(false)}
        onEnded={()=>{setPlaying(false);setEnded(true);}} onError={()=>setError(true)}
        style={{display:"block",width:"100%",height:"100%",objectFit:"contain",background:"#141219"}}>
        <track kind="captions" srcLang="he" label="עברית" src="/hero-captions.vtt" />
      </video>
      <button type="button" onClick={toggle} style={{...buttonStyle,minHeight:44}}
        aria-label={playing ? "לעצור את הסרטון" : ended ? "להפעיל את הסרטון שוב" : "להפעיל את סרטון ההמחשה"}>
        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        {playing ? "עצירה" : ended ? "צפייה חוזרת" : "לצפייה בסרטון"}
      </button>
      {error && <a href={VIDEO_SRC} style={{position:"absolute",top:4,insetInlineStart:8,color:"white",background:"#141219"}}>לפתיחת הסרטון בנפרד</a>}
    </>
  );
}