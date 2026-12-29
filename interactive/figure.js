'use strict';
function createGuide($,element,jump,root){
  const slider=$('arcCut');
  const presets=root.querySelectorAll('#choices button');
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function draw(){
    const tick=Number(slider.value), scale=Number(slider.max);
    const divisor=gcd(tick,scale);
    const top=tick/divisor, bottom=scale/divisor;
    const angle=tick===0?'0':(top===1?'':top)+'π'+(bottom===1?'':'/'+bottom);
    const u=tick/scale;
    const delta=tick%255===0?0:Math.sin(2*Math.PI*u)/(2*Math.PI);
    $('arcValue').textContent=angle;
    slider.setAttribute('aria-valuetext',angle);
    for(const button of presets)button.setAttribute('aria-pressed',String(Number(button.dataset.cut)===tick));
    $('arcA').textContent=(2*u).toFixed(4);
    $('arcC').textContent=(2*u-delta).toFixed(4);
    $('arcGap').textContent=delta.toFixed(4).replace('-','−');
    const x=t=>32+298*t;
    const y=t=>171-48*t;
    const curve=Array.from({length:181},(_,i)=>x(i/180)+','+y(2-Math.cos(2*Math.PI*i/180))).join(' ');
    const ticks=['0','π/4','π/2','3π/4','π'].map((label,i)=>
      '<text x="'+x(i/4)+'" y="194">'+label+'</text>').join('');
    const levels=[0,1,2,3].map(i=>'<text x="13" y="'+(y(i)+5)+'">'+i+'</text>').join('');
    $('model').innerHTML=`<svg viewBox="0 0 356 202" role="img" aria-label="The intensity of A₂ is constant at 2. The intensity of C₁ plus D₁ rises from 1 to 3 and returns to 1. The shaded interval ends at ${angle}.">
      <defs><clipPath id="intensityCut"><rect x="32" y="0" width="${298*u}" height="171"/></clipPath></defs>
      <path d="M32 16V171H330" fill="none" stroke="var(--muted)"/>
      <g clip-path="url(#intensityCut)">
        <rect x="32" y="75" width="298" height="96" fill="var(--blue)" opacity=".17"/>
        <polygon points="32,171 ${curve} 330,171" fill="var(--rust)" opacity=".19"/>
      </g>
      <path d="M32 75H330" stroke="var(--blue)" stroke-width="2" stroke-dasharray="7 4"/>
      <polyline points="${curve}" fill="none" stroke="var(--rust)" stroke-width="2.4"/>
      <path d="M${x(u)} 21V171" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="${x(u)}" y="15">x</text>${ticks}${levels}
    </svg>`;
  }
  slider.oninput=draw;
  for(const button of presets)button.onclick=()=>{slider.value=button.dataset.cut;draw()};
  const counts=root.querySelectorAll('#coefficientFigure [data-count]');
  const ratios=root.querySelectorAll('#coefficientFigure [data-ratio]');
  let k=1, ratio='5/17';
  function fraction(n,d){
    const common=gcd(Math.abs(n),d);
    return (n<0?'−':'')+(Math.abs(n)/common)+(d===common?'':'/'+(d/common));
  }
  function coefficients(){
    const [p,q]=ratio.split('/').map(Number), rest=q-p;
    const weights=[
      fraction([rest*rest,2*p*rest,p*p][k],q*q),
      fraction([-rest,rest-p,p][k],q),
      fraction([1,-2,1][k],1)
    ];
    for(const b of counts)b.setAttribute('aria-pressed',String(Number(b.dataset.count)===k));
    for(const b of ratios)b.setAttribute('aria-pressed',String(b.dataset.ratio===ratio));
    $('coefficientTarget').textContent='B = ('+rest+' + '+(p===1?'':p)+'u)/'+q;
    $('coefficientHead').textContent=['Constant','u','u²'][k];
    weights.forEach((value,s)=>{
      const cell=$('weight'+s);
      cell.textContent=value;
      cell.className=value==='0'?'figure-warm':'figure-cool';
    });
    const difference=k===1 ? fraction(rest,q)+' − '+fraction(p,q)+' = '+weights[1]+'. ' : '';
    $('coefficientResult').textContent=difference+(weights[1]==='0'
      ? 'At x = π/2, the entry for k = 1 loses F₁(x)/π.'
      : 'All three multipliers survive for k = '+k+'.');
  }
  for(const b of counts)b.onclick=()=>{k=Number(b.dataset.count);coefficients()};
  for(const b of ratios)b.onclick=()=>{ratio=b.dataset.ratio;coefficients()};
  // Keep the live inputs when a printed plate replaces the experiment.
  const spread=root.querySelector('.spread');
  const figures=[$('intensityFigure'),$('coefficientFigure')];
  const prose=[$('intensityText'),$('coefficientText')];
  const printFigure=element('figure','');
  printFigure.innerHTML='<div class="legend"><span id="figtitle"></span><i id="kind"></i></div><div id="model"></div><figcaption id="caption"></figcaption>';
  function show(key,claim,node){
    const step=profile.visuals[key];
    if(!step.scene){
      for(const figure of figures)figure.remove();
      spread.prepend(printFigure);
      showPlate($,element,step,node);
      return;
    }
    printFigure.remove();
    spread.prepend(...figures);
    $('text').replaceChildren(...prose);
    $('plate').hidden=false;
    $('plate').href=doc+'visual_proof/'+profile.guidePDF+'#page='+(step.plate+1);
    $('plate').textContent='Visual guide · plate '+step.plate;
    const selected=profile.visuals[key].scene==='coefficients';
    $('intensityFigure').hidden=$('intensityText').hidden=selected;
    $('coefficientFigure').hidden=$('coefficientText').hidden=!selected;
    $('guideTitle').textContent=selected?'Which coefficients vanish?':'Equal endpoint costs, different mean counts';
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);
    $('page').textContent='Paper · p. '+node.page+' ↗';
    if(selected)coefficients();
    else draw();
  }
  draw();
  return {show,identify(){},save:()=>({cut:slider.value,k,ratio}),restore(state){
    slider.value=state?.cut??170;
    k=state?.k??1;
    ratio=state?.ratio??'5/17';
    if(!printFigure.parentNode){draw();coefficients()}
  }};
}
