'use client';

import {useEffect,useState} from 'react';
import styles from './CameraIntro.module.css';

type CameraIntroProps={onDone?:()=>void};

const criticalImages=['/media/couple-1.jpg','/media/couple-2.jpg','/media/couple-3.jpg','/media/editorial-1.jpg','/media/editorial-2.jpg'];

export default function CameraIntro({onDone}:CameraIntroProps){
  const [ready,setReady]=useState(false);
  const [flash,setFlash]=useState(false);

  useEffect(()=>{
    let cancelled=false;
    const started=performance.now();
    const loadImage=(src:string)=>new Promise<void>(resolve=>{
      const img=new Image();
      img.onload=()=>resolve();
      img.onerror=()=>resolve();
      img.src=src;
    });

    Promise.all(criticalImages.map(loadImage)).then(async()=>{
      const elapsed=performance.now()-started;
      await new Promise(r=>window.setTimeout(r,Math.max(0,1200-elapsed)));
      if(cancelled)return;
      setReady(true);
      await new Promise(r=>window.setTimeout(r,520));
      if(cancelled)return;
      setFlash(true);
      await new Promise(r=>window.setTimeout(r,180));
      if(cancelled)return;
      onDone?.();
    });
    return()=>{cancelled=true};
  },[onDone]);

  return <div className={`${styles.intro} ${ready?styles.ready:''} ${flash?styles.flashOn:''}`} aria-hidden="true">
    <div className={styles.black}/>
    <div className={styles.viewfinder}>
      <div className={styles.topMeta}><span>UK / 001</span><span>EST. 2015</span></div>
      <span className={`${styles.corner} ${styles.tl}`}/>
      <span className={`${styles.corner} ${styles.tr}`}/>
      <span className={`${styles.corner} ${styles.bl}`}/>
      <span className={`${styles.corner} ${styles.br}`}/>
      <div className={styles.focusZone}>
        <span className={`${styles.focusCorner} ${styles.focusTl}`}/>
        <span className={`${styles.focusCorner} ${styles.focusTr}`}/>
        <span className={`${styles.focusCorner} ${styles.focusBl}`}/>
        <span className={`${styles.focusCorner} ${styles.focusBr}`}/>
        <span className={styles.focusDot}/>
      </div>
      <div className={styles.exposureLine}><span/><span/><span/><span className={styles.exposureActive}/><span/><span/><span/></div>
      <div className={styles.bottomMeta}><span>1/125</span><span>F1.4</span><span>ISO 200</span></div>
      <div className={styles.hold}><strong>HOLD STILL</strong><small>FRAMING A STORY</small></div>
      <div className={styles.readyLabel}>{ready?'READY':''}</div>
    </div>
    <div className={styles.flash}/>
  </div>;
}
