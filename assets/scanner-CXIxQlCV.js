const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/coded-CFWK9_rE.js","assets/preload-helper-BlTxHScW.js","assets/sound-BbgyJwq7.js","assets/format-DCjt8b_s.js"])))=>i.map(i=>d[i]);
import{_ as x}from"./preload-helper-BlTxHScW.js";import{w as u,a as T,b as w,f as $,t as N}from"./sound-BbgyJwq7.js";import{e as a}from"./format-DCjt8b_s.js";import{e as O,a as V,o as C,A as L,N as M}from"./locale-h90S2sJJ.js";const P="LUG",j="LUG",B={name:P,mascot:{name:j}},D=/^[1-9A-HJ-NP-Za-km-z]{32,44}$/;function H(r){const l=r.filter(m=>m.flex>0).length,c=r.some(m=>m.holding.value>=20),i=u();return r.length===0?i.scanVerdictEmpty:l===0?i.scanVerdictAir:l===r.length?i.scanVerdictClean:w(c&&l<=2?i.scanVerdictBig:i.scanVerdictSome,{ok:l,n:r.length})}function R(r,l){const c=document.querySelector("[data-scan-form]"),i=c.querySelector("input"),m=c.querySelector("button"),S=document.querySelector("[data-scan-err]"),k=document.querySelector("[data-presets]"),g=document.querySelector("[data-tags]"),A=document.querySelector("[data-total]");if(c.hasAttribute("data-not-open"))return{weigh:async()=>null};const E=c.hasAttribute("data-mock");let h=null,v=0;const _=e=>{h=e;const n=e.wallet,f=e.quotes.slice().sort((t,p)=>p.flex-t.flex),s=e.totals,o=u();A.innerHTML=`
      <span class="lbl">${E?`<b class="demo-tag">${a(o.scanDemoTag)}</b> `:""}${a(w(o.scanTotalHead,{label:n.label,addr:`${n.address.slice(0,4)}…${n.address.slice(-4)}`,value:$(s.value)}))}</span>
      <b class="total-n" data-scan-best>${$(s.best)}<small>SOL</small></b>
      <p class="total-sub">${a(o.scanTotalSub)}${s.note?` ${a(s.note)}`:""}</p>
      <p class="total-say">${a(H(f))} <span>— ${a(B.mascot.name)}</span></p>
      ${r?`<button type="button" class="btn btn--ink" data-to-yard>${a(o.scanToYard)}</button>`:""}`,g.innerHTML=f.map((t,p)=>{const d=t.reason??(t.flex===0?w(o.ledTooLight,{note:t.flexNote}):null);return`
      <li class="tag ${d?"tag--no":""}" style="--i:${p}">
        <div class="tag-hang">
          <span class="tag-string" aria-hidden="true"></span>
          <div class="tag-card"><div class="tag-in">
            <span class="tag-hole" aria-hidden="true"></span>
            <div class="tag-top">
              <span class="tag-coin" style="--c:${a(t.coin.color)}" aria-hidden="true"></span>
              <h3>${t.coin.mint&&!d?`<a href="/coin/${a(t.coin.mint)}">$${a(t.coin.ticker)}</a>`:`$${a(t.coin.ticker)}`}</h3>
              ${t.tier?`<span class="tag-tier">${a(t.tier)}</span>`:""}
            </div>
            <p class="tag-w">${a(t.holding.amount)} · <b>${t.holding.value>0?`${$(t.holding.value)} SOL`:a(o.scanNoPrice)}</b></p>
            ${d?`<p class="tag-no"><b>${a(o.scanWontCarry)}</b>${a(d)}</p>`:`<div class="t-line"><span class="t-k">${a(o.tagLoan)}</span><b>${$(t.flex)}</b><span class="t-n">${a(t.flexNote)}</span></div>`}
          </div></div>
        </div>
      </li>`}).join(""),g.classList.remove("swing"),l||(g.offsetWidth,g.classList.add("swing")),N(.9)},b=e=>{S.textContent=e};async function y(e,n){const f=++v;i.value=e,S.textContent="",m.disabled=!0,c.setAttribute("aria-busy","true");try{const[s,o,{localizeScan:t}]=await Promise.all([O(V(),e),C(),x(()=>import("./coded-CFWK9_rE.js"),__vite__mapDeps([0,1,2,3])).then(async d=>(await d.loadReasons(),d))]);if(f!==v)return null;const p=t(T(s,o,n?{id:e,label:n}:{}),s);return _(p),p}catch(s){return f!==v||(s instanceof L&&s.status===400?b(u().scanErrAddress):s instanceof L&&s.rateLimited?b(u().scanErrRate):s instanceof M?b(u().scanErrNetwork):b(u().scanErrOther)),null}finally{f===v&&(m.disabled=!1,c.removeAttribute("aria-busy"))}}return k?.addEventListener("click",e=>{const n=e.target.closest("[data-w]");n&&y(n.dataset.w,n.textContent??void 0)}),c.addEventListener("submit",e=>{e.preventDefault();const n=i.value.trim();if(!D.test(n)){b(u().scanErrAddress);return}y(n)}),A.addEventListener("click",e=>{!e.target.closest("[data-to-yard]")||!h||!r||(r.load(h.quotes),document.querySelector(".yard")?.scrollIntoView({behavior:l?"auto":"smooth"}))}),{weigh:y}}const W=Object.freeze(Object.defineProperty({__proto__:null,initScanner:R},Symbol.toStringTag,{value:"Module"}));export{B,R as i,W as s};
