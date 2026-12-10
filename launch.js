const status=document.querySelector('#status');
const manual=document.querySelector('#manual');
const retry=document.querySelector('#retry');
manual.addEventListener('click',()=>{location.href=chrome.runtime.getURL('popup.html')+'?manual=1';});
retry.addEventListener('click',openPanel);
async function openPanel(){
  status.textContent='Opening the panel…';manual.hidden=true;retry.hidden=true;
  try{
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
    if(!tab?.id)throw new Error('No active tab was found.');
    await chrome.scripting.executeScript({target:{tabId:tab.id},files:['solver.js','content.js']});
    const [check]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{
      const host=document.getElementById('wordle-solver-overlay');
      if(!host)return false;
      const rect=host.getBoundingClientRect(),style=getComputedStyle(host);
      return rect.width>0&&rect.height>0&&style.display!=='none'&&style.visibility!=='hidden'&&rect.bottom>0&&rect.top<innerHeight&&rect.right>0&&rect.left<innerWidth;
    }});
    if(!check?.result)throw new Error('The page did not display the panel.');
    window.close();
  }catch(error){
    status.textContent='Could not open the panel: '+(error.message||'Unknown error')+' You can retry or use the manual solver.';
    retry.hidden=false;manual.hidden=false;
    console.warn('Wordle Solver panel:',error);
  }
}
openPanel();
