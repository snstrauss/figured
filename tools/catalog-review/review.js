'use strict';
const {cards, entries, rows} = review;
const chapters = ['Overlapping experiences','Coping and context','Category placement','Names and descriptions','Additions and sources'];
const byId = id => document.getElementById(id);
const key = c => c.refs[0];
const storeKey = 'figured.catalog-review.v1';
const defaults = () => ({at:'D01', answers:{D01:{choice:0}}});
let state = defaults();
let warning = '';
try {
  const saved = JSON.parse(localStorage.getItem(storeKey));
  if (saved && typeof saved.answers === 'object' && saved.answers) {
    state = saved;
    if (state.version !== 2) {
      const coping = state.answers.P07;
      if (coping?.choice === 0) {
        coping.choice = 3;
        coping.custom = 'Track lists and routines as coping strategies in contextual material.';
        coping.stale = true;
      }
      if (state.at === 'Rating') state.at = 'D01';
    }
  }
  state.version = 2;
} catch { warning = 'Could not load a browser draft. Download your resolutions before closing.'; }
const answer = c => state.answers[key(c)] || {};
const keep = 'Keep the current catalog treatment.';
const custom = 'Write my own resolution';
const options = c => [...c.options, keep, custom];
function resolution(c) {
  const a = answer(c), value = options(c)[a.choice];
  return value === custom ? (a.custom || '').trim() : value;
}
const dependencies = {P01:['D11',0], P04:['D17',1], P05:['D04',1], P08:['D24',1]};
function applicable(c) {
  const dep = dependencies[key(c)];
  return !dep || state.answers[dep[0]]?.choice !== dep[1];
}
const visible = () => cards.filter(applicable);
const current = () => visible().find(c => key(c) === state.at) || visible()[0];
const status = c => answer(c).stale ? 'Review again' : resolution(c) ? 'Resolved' : answer(c).later ? 'Deferred' : 'Open';
function persist() {
  try { localStorage.setItem(storeKey, JSON.stringify(state)); }
  catch { warning = 'Browser saving unavailable. Download your draft before closing.'; }
  byId('save').textContent = warning || 'Saved in this browser';
}
function element(tag, content, parent, cls) {
  const el = document.createElement(tag);
  if (content) el.textContent = content;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
}
function go(c) {
  state.at = key(c);
  persist(); render();
  byId('title').focus();
}
function update(c, change, invalidate=false) {
  const previous = resolution(c);
  Object.assign(state.answers[key(c)] ||= {}, change);
  if (invalidate) {
    for (const next of cards.slice(cards.indexOf(c)+1)) {
      if (dependencies[key(next)]?.[0] === key(c) || next.ids.some(id => c.ids.includes(id))) {
        if (resolution(next) && (previous || dependencies[key(next)])) answer(next).stale = true;
      }
    }
  }
  persist(); navigation();
}
function navigation() {
  const c = current(), list = visible();
  const count = list.filter(q => status(q)==='Resolved').length;
  byId('progress').textContent = count+' of '+list.length+' decisions resolved';
  Object.assign(byId('meter'),{max:list.length,value:count});
  byId('chapters').replaceChildren();
  chapters.forEach((name,i) => {
    const btn = element('button',name,byId('chapters'));
    btn.setAttribute('aria-current',String(i+1===c.ch));
    btn.onclick = () => go(list.find(q => q.ch===i+1 && status(q)!=='Resolved') || list.find(q => q.ch===i+1));
  });
  byId('jump').replaceChildren(...list.map(q => new Option(status(q)+' · '+q.q,key(q),false,q===c)));
}
function render() {
  const c = current(), a = answer(c), box = byId('card');
  box.replaceChildren();
  navigation();
  element('div',chapters[c.ch-1],box,'meta');
  const h = element('h1',c.q,box); h.id='title'; h.tabIndex=-1;
  const grid = element('div','',box,'entries');
  for (const id of c.ids) {
    const e=entries[id], item=element('div','',grid,'entry');
    element('strong',e.name,item); element('p',e.generalDescription,item);
  }
  const detail=element('details','',box);
  element('summary','Source wording and audit references',detail);
  element('p','English wording comes from the shared catalog. Hebrew wording comes from its Hebrew translation. Editorial concerns below come from the catalog audit of the compiled Reddit list.',detail);
  for (const ref of c.refs) element('p',ref+' · '+(rows[ref]?.join(' — ') || 'Editorial decision drawn from the audit.'),detail);
  for (const id of c.ids) {
    const e=entries[id];
    element('strong',id+' · '+e.category,detail);
    const hebrew=element('p',e.he.name+' — '+e.he.generalDescription,detail);
    hebrew.lang='he'; hebrew.dir='rtl';
  }
  if (a.stale) {
    element('p','A related decision changed. Check this answer before including it in the document.',box);
    element('button','Confirm existing answer',box).onclick=()=>{update(c,{stale:false});render();};
  }
  const field=element('fieldset','',box); element('legend','Your resolution',field);
  options(c).forEach((value,i)=>{
    const label=element('label','',field,'option'), radio=element('input','',label);
    Object.assign(radio,{type:'radio',name:'resolution',checked:a.choice===i});
    const copy=element('span','',label);
    if(i===0) element('small','Recommended',copy);
    element('span',value,copy);
    radio.onchange=()=>{update(c,{choice:i,stale:false,later:false},true); render(); fieldFocus(i);};
  });
  function textInput(label,prop) {
    const wrapper=element('label',label,box), input=element('textarea','',wrapper);
    input.value=a[prop] || '';
    input.oninput=()=>update(c,{[prop]:input.value},prop==='custom');
  }
  if(options(c)[a.choice]===custom) textInput('Your resolution','custom');
  textInput('Notes (optional)','notes');
  byId('back').disabled=c===visible()[0];
  byId('next').textContent=c===visible().at(-1)?'Review document':'Next';
}
function fieldFocus(i){document.querySelectorAll('input[name="resolution"]')[i]?.focus();}
function move(delta) {
  const list=visible(), next=list[list.indexOf(current())+delta];
  if(next) go(next); else preview();
}
function markdown() {
  const list=visible(), open=list.filter(c=>status(c)!=='Resolved');
  const lines=['# ADHD catalog resolutions','',open.length?'Status: Draft':'Status: Complete',''];
  for(const [i,name] of chapters.entries()){
    lines.push('## '+name,'');
    for(const c of list.filter(q=>q.ch===i+1 && status(q)==='Resolved')){
      lines.push('### '+c.q,'',c.refs.join(', ')+' · '+(c.ids.join(', ') || 'Catalog-wide'),'',resolution(c),'');
      if(answer(c).notes) lines.push(answer(c).notes,'');
    }
  }
  if(open.length) {
    lines.push('## Outstanding decisions','');
    for(const c of open) lines.push('- '+c.refs.join(', ')+' · '+status(c)+' · '+c.q+(answer(c).notes?'\n'+answer(c).notes:''));
  }
  const skipped=cards.filter(c=>!applicable(c));
  if(skipped.length) lines.push('','## Covered by earlier decisions','',...skipped.map(c=>'- '+key(c)+' · Placement superseded by '+dependencies[key(c)][0]));
  return lines.join('\n')+'\n';
}
function preview(){byId('document').textContent=markdown(); document.querySelector('dialog').showModal();}
byId('preview').onclick=preview;
byId('close').onclick=()=>document.querySelector('dialog').close();
byId('download').onclick=()=>{
  const url=URL.createObjectURL(new Blob([markdown()],{type:'text/markdown;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='adhd_catalog_resolutions.md';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
byId('jump').onchange=e=>go(visible().find(c=>key(c)===e.target.value));
byId('next').onclick=()=>move(1);
byId('back').onclick=()=>move(-1);
byId('later').onclick=()=>{update(current(),{later:true,choice:null,stale:false},true);move(1);};
persist();render();
