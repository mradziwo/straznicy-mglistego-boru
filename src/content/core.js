// Content registry. Every content file calls OSTOJA.add({...}) with the pack format from docs/CONTENT_PACKS.md.
window.OSTOJA={parts:[],looks:{},
 add(p){this.parts.push(p);Object.assign(this.looks,p.looks||{})},
 build(){const B={items:{},moves:{},species:{},looks:this.looks,maps:{},npcs:{},quests:{},riddles:{},gloss:{},intro:[],endings:{},jobs:{},forage:{}};
  for(const p of this.parts){for(const k of['items','moves','species','maps','npcs','quests','riddles','gloss','endings','jobs'])Object.assign(B[k],p[k]||{});
   for(const t of p.patch||[]){const m=B.maps[t.map];if(m&&m.rows[t.y]){const r=m.rows[t.y];m.rows[t.y]=r.slice(0,t.x)+t.ch+r.slice(t.x+1)}}
   for(const e of p.exits||[]){const m=B.maps[e.map];if(m)(m.exits=m.exits||[]).push(e)}
   for(const e of p.ents||[]){const m=B.maps[e.map];if(m)(m.ents=m.ents||[]).push(e)}
   for(const[m,l]of Object.entries(p.forage||{}))B.forage[m]=(B.forage[m]||[]).concat(l)
   if(p.intro)B.intro=p.intro}
  return B}
};
