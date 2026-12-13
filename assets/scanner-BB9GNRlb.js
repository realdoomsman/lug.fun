const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/coded-Cmeepw1N.js","assets/preload-helper-BlTxHScW.js","assets/sound-BQ9RbXXb.js","assets/format-DCjt8b_s.js"])))=>i.map(i=>d[i]);
import{_ as M}from"./preload-helper-BlTxHScW.js";import{w as p,a as D,b as v,f as $,B as x,t as P}from"./sound-BQ9RbXXb.js";import{e as a}from"./format-DCjt8b_s.js";import{e as B,a as H,p as O,A as L,N as R}from"./locale-BKzi_rYG.js";const j=/^[1-9A-HJ-NP-Za-km-z]{32,44}$/,z=x.products.flex.name,I=x.products.diamond.name;function U(o){const l=o.filter(d=>d.flex>0||d.diamond>0).length,r=o.some(d=>d.holding.value>=20),c=p();return o.length===0?c.scanVerdictEmpty:l===0?c.scanVerdictAir:l===o.length?c.scanVerdictClean:v(r&&l<=2?c.scanVerdictBig:c.scanVerdictSome,{ok:l,n:o.length})}function Y(o,l){const r=document.querySelector("[data-scan-form]"),c=r.querySelector("input"),d=r.querySelector("button"),k=document.querySelector("[data-scan-err]"),N=document.querySelector("[data-presets]"),g=document.querySelector("[data-tags]"),A=document.querySelector("[data-total]");if(r.hasAttribute("data-not-open"))return{weigh:async()=>null};const T=r.hasAttribute("data-mock");let y=null,h=0;const _=e=>{y=e;const s=e.wallet,f=e.quotes.slice().sort((t,u)=>Math.max(u.flex,u.diamond)-Math.max(t.flex,t.diamond)),n=e.totals,i=p();A.innerHTML=`
      <span class="lbl">${T?`<b class="demo-tag">${a(i.scanDemoTag)}</b> `:""}${a(v(i.scanTotalHead,{label:s.label,addr:`${s.address.slice(0,4)}…${s.address.slice(-4)}`,value:$(n.value)}))}</span>
      <b class="total-n" data-scan-best>${$(n.best)}<small>SOL</small></b>
      <p class="total-sub">${a(v(i.scanTotalSub,{flex:$(n.flexSum),dia:$(n.diaSum)}))}${n.note?` ${a(n.note)}`:""}</p>
      <p class="total-say">${a(U(f))} <span>— ${a(x.mascot.name)}</span></p>
      ${o?`<button type="button" class="btn btn--ink" data-to-yard>${a(i.scanToYard)}</button>`:""}`,g.innerHTML=f.map((t,u)=>{const m=t.reason??(t.flex===0&&t.diamond===0?v(i.ledTooLight,{note:t.flexNote}):null),E=(C,S,V)=>`
        <div class="t-line ${S>0?"":"t-line--off"}"><span class="t-k">${C}</span><b>${S>0?$(S):"—"}</b><span class="t-n">${a(V)}</span></div>`;return`
      <li class="tag ${m?"tag--no":""}" style="--i:${u}">
        <div class="tag-hang">
          <span class="tag-string" aria-hidden="true"></span>
          <div class="tag-card"><div class="tag-in">
            <span class="tag-hole" aria-hidden="true"></span>
            <div class="tag-top">
              <span class="tag-coin" style="--c:${a(t.coin.color)}" aria-hidden="true"></span>
              <h3>${t.coin.mint&&!m?`<a href="/coin/${a(t.coin.mint)}">$${a(t.coin.ticker)}</a>`:`$${a(t.coin.ticker)}`}</h3>
              ${t.tier?`<span class="tag-tier">${a(t.tier)}</span>`:""}
            </div>
            <p class="tag-w">${a(t.holding.amount)} · <b>${t.holding.value>0?`${$(t.holding.value)} SOL`:a(i.scanNoPrice)}</b></p>
            ${m?`<p class="tag-no"><b>${a(i.scanWontCarry)}</b>${a(m)}</p>`:`${E(z.toUpperCase(),t.flex,t.flexNote)}${E(I.toUpperCase(),t.diamond,t.diamondNote)}`}
          </div></div>
        </div>
      </li>`}).join(""),g.classList.remove("swing"),l||(g.offsetWidth,g.classList.add("swing")),P(.9)},b=e=>{k.textContent=e};async function w(e,s){const f=++h;c.value=e,k.textContent="",d.disabled=!0,r.setAttribute("aria-busy","true");try{const[n,i,{localizeScan:t}]=await Promise.all([B(H(),e),O(),M(()=>import("./coded-Cmeepw1N.js"),__vite__mapDeps([0,1,2,3])).then(async m=>(await m.loadReasons(),m))]);if(f!==h)return null;const u=t(D(n,i,s?{id:e,label:s}:{}),n);return _(u),u}catch(n){return f!==h||(n instanceof L&&n.status===400?b(p().scanErrAddress):n instanceof L&&n.rateLimited?b(p().scanErrRate):n instanceof R?b(p().scanErrNetwork):b(p().scanErrOther)),null}finally{f===h&&(d.disabled=!1,r.removeAttribute("aria-busy"))}}return N?.addEventListener("click",e=>{const s=e.target.closest("[data-w]");s&&w(s.dataset.w,s.textContent??void 0)}),r.addEventListener("submit",e=>{e.preventDefault();const s=c.value.trim();if(!j.test(s)){b(p().scanErrAddress);return}w(s)}),A.addEventListener("click",e=>{!e.target.closest("[data-to-yard]")||!y||!o||(o.load(y.quotes),document.querySelector(".yard")?.scrollIntoView({behavior:l?"auto":"smooth"}))}),{weigh:w}}export{Y as initScanner};
