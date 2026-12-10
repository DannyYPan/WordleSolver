(() => {
  if (document.getElementById('wordle-solver-overlay')) return;
  const host = document.createElement('div');
  host.id = 'wordle-solver-overlay';
  Object.assign(host.style, {position:'fixed', right:'12px', bottom:'12px', zIndex:'2147483647'});
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    :host { all: initial; font-family: system-ui, sans-serif; }
    * { box-sizing: border-box; }
    .panel { width: min(300px, calc(100vw - 24px)); color: #202924; background: #f6f5f0; border-radius: 12px; box-shadow: 0 4px 24px #0004; overflow: hidden; }
    button { width: 100%; padding: 12px 15px; background: #365e41; color: white; border: 0; font: bold 14px system-ui, sans-serif; text-align: left; cursor: pointer; }
    button span { float: right; }
    .body { padding: 15px; }
    .label { color: #728077; font-size: 10px; font-weight: bold; letter-spacing: 1px; }
    .best { color: #365e41; font-size: 25px; font-weight: 800; letter-spacing: 3px; margin: 5px 0; }
    p { color: #69766d; font-size: 12px; line-height: 1.4; margin: 8px 0 0; }
    .alternatives { color: #405448; font-size: 11px; font-weight: bold; margin-top: 8px; }
  </style><div class="panel"><button type="button" aria-expanded="true">Wordle Solver <span>−</span></button><div class="body"><div class="label">BEST GUESS</div><div class="best">—</div><p class="status">Loading local dictionary…</p><div class="alternatives"></div></div></div>`;
  document.documentElement.append(host);
  const button=shadow.querySelector('button'), body=shadow.querySelector('.body'), status=shadow.querySelector('.status'), best=shadow.querySelector('.best'), alternatives=shadow.querySelector('.alternatives');
  button.addEventListener('click',()=>{body.hidden=!body.hidden;button.setAttribute('aria-expanded',String(!body.hidden));button.querySelector('span').textContent=body.hidden?'+':'−';});
  let answers=[], guesses=[], last='', generation=0;
  function readBoard(){
    const roots=[document];
    for(let i=0;i<roots.length;i++)for(const el of roots[i].querySelectorAll('*'))if(el!==host&&el.shadowRoot)roots.push(el.shadowRoot);
    for(const root of roots){
      let tiles=[...root.querySelectorAll('[data-testid="tile"]')];
      if(tiles.length<5)tiles=[...root.querySelectorAll('[class*="Row-module_row"] [data-state], game-row game-tile')];
      if(tiles.length<5)continue;
      const rows=[];
      for(let i=0;i+4<tiles.length&&i<30;i+=5){
        const cells=tiles.slice(i,i+5).map(el=>{const inner=el.shadowRoot||el;const state=(el.getAttribute('data-state')||el.getAttribute('evaluation')||inner.querySelector('[data-state]')?.getAttribute('data-state')||'').toLowerCase();const letter=(el.getAttribute('data-letter')||el.getAttribute('letter')||el.textContent||inner.textContent||'').trim().charAt(0).toLowerCase();return {letter,state:({absent:0,present:1,correct:2})[state]};});
        if(!cells.every(x=>/^[a-z]$/.test(x.letter)&&x.state!==undefined))break;
        rows.push({word:cells.map(c=>c.letter).join(''),pattern:cells.map(c=>c.state).join('')});
      }
      return rows;
    }
    return null;
  }
  function refresh(){
    if(!answers.length||!guesses.length)return;
    const rows=readBoard(), key=JSON.stringify(rows); if(key===last)return;last=key;const run=++generation;
    best.textContent='—';alternatives.textContent='';
    if(!rows){status.textContent='Waiting for the Wordle board. Open the game to begin.';return;}
    if(!rows.length){status.textContent='Watching the board. Submit a guess to see a recommendation.';return;}
    status.textContent='Calculating locally…';
    setTimeout(()=>{if(run!==generation)return;try{const result=WordleSolver.solve(answers,guesses,rows);if(!result.ranked.length){status.textContent='No matching words found. Check the board or use manual input.';return;}best.textContent=result.ranked[0].word.toUpperCase();status.textContent=result.candidates.length+' possible '+(result.fallback?'dictionary words':'common answers')+'.'+(result.broadCount>result.candidates.length?' '+(result.broadCount-result.candidates.length)+' additional dictionary matches.':'');alternatives.textContent=result.ranked.length>1?'Also try: '+result.ranked.slice(1).map(x=>x.word.toUpperCase()).join(' · '):'';}catch(e){status.textContent='Unable to calculate a guess.';}},25);
  }
  Promise.all(['answers.txt','words.txt'].map(async name=>{const response=await fetch(chrome.runtime.getURL(name));if(!response.ok)throw Error('Dictionary unavailable');return (await response.text()).split(/\s+/).filter(w=>/^[a-z]{5}$/.test(w));})).then(lists=>{[answers,guesses]=lists;refresh();}).catch(()=>{status.textContent='Could not load the local dictionary. Reload the extension.';});
  let timer;const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(refresh,300);});observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true});
  setInterval(refresh,2000);
})();
