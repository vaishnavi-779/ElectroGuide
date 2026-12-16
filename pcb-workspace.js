(() => {
const svg=document.getElementById('pcb-board'); if(!svg)return;
const NS='http://www.w3.org/2000/svg', partsLayer=document.getElementById('pcb-parts'), tracesLayer=document.getElementById('pcb-traces'), status=document.getElementById('pcb-workspace-status');
let parts=[],traces=[],nextId=1,routeMode=false,routeStart=null,drag=null;
const specs={
 'ESP32 module':{w:130,h:72,pads:[[14,18],[14,54],[116,18],[116,54]],labels:['3V3','GND','TX','RX']},
 'Resistor':{w:100,h:48,pads:[[12,24],[88,24]],labels:['1','2']},
 'LED':{w:76,h:48,pads:[[12,24],[64,24]],labels:['A','K']},
 '3-pin sensor':{w:116,h:62,pads:[[14,18],[14,46],[102,32]],labels:['VCC','GND','OUT']},
 'Power connector':{w:116,h:62,pads:[[14,18],[14,46]],labels:['+','−']}
};
const make=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.appendChild(e);return e;};
function say(t){status.textContent=t;}
function point(evt){const p=svg.createSVGPoint();p.x=evt.clientX;p.y=evt.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}
function draw(){
 partsLayer.innerHTML='';tracesLayer.innerHTML='';
 traces.forEach(t=>make('path',{d:`M ${t.x1} ${t.y1} L ${t.x2} ${t.y2}`,class:'pcb-svg-trace'},tracesLayer));
 parts.forEach(part=>{
  const spec=specs[part.type],g=make('g',{transform:`translate(${part.x} ${part.y})`,class:'pcb-svg-part','data-id':part.id},partsLayer);
  make('rect',{x:0,y:0,width:spec.w,height:spec.h,rx:7},g);
  make('text',{x:spec.w/2,y:spec.h/2+4,'text-anchor':'middle'},g).textContent=part.type;
  spec.pads.forEach((xy,i)=>{const pad=make('circle',{cx:xy[0],cy:xy[1],r:7,class:'pcb-svg-pad','data-part':part.id,'data-pad':i},g);make('title',{},pad).textContent=part.id+' '+spec.labels[i];});
 });
}
function add(type){const spec=specs[type];const offset=(parts.length%5)*22;const p={id:'P'+nextId++,type,x:80+offset,y:70+offset};parts.push(p);draw();say(type+' added. Drag it into position; enable routing and select two pads to draw a trace.');}
document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>add(b.dataset.add)));
document.getElementById('pcb-route-toggle').addEventListener('click',e=>{routeMode=!routeMode;routeStart=null;e.currentTarget.setAttribute('aria-pressed',String(routeMode));e.currentTarget.textContent=routeMode?'Exit routing':'Start routing';say(routeMode?'Routing mode: select a start pad, then an end pad.':'Move mode: drag components to reposition them.');});
svg.addEventListener('pointerdown',e=>{const pad=e.target.closest('.pcb-svg-pad');if(pad&&routeMode){e.preventDefault();const id=pad.dataset.part,index=Number(pad.dataset.pad),part=parts.find(x=>x.id===id),xy=specs[part.type].pads[index],pos={x:part.x+xy[0],y:part.y+xy[1]};if(!routeStart){routeStart=pos;pad.classList.add('route-selected');say('Start pad selected. Now select a destination pad.');}else{traces.push({x1:routeStart.x,y1:routeStart.y,x2:pos.x,y2:pos.y});routeStart=null;draw();say('Trace added. Add another connection or export your layout.');}return;}
 const g=e.target.closest('.pcb-svg-part');if(g&&!routeMode){const p=point(e),part=parts.find(x=>x.id===g.dataset.id);drag={id:part.id,dx:p.x-part.x,dy:p.y-part.y};svg.setPointerCapture(e.pointerId);}});
svg.addEventListener('pointermove',e=>{if(!drag)return;const p=point(e),part=parts.find(x=>x.id===drag.id);part.x=Math.max(8,Math.min(890-specs[part.type].w,p.x-drag.dx));part.y=Math.max(8,Math.min(510-specs[part.type].h,p.y-drag.dy));draw();});
svg.addEventListener('pointerup',()=>{if(drag){drag=null;say('Component repositioned.');}});
document.getElementById('pcb-undo').addEventListener('click',()=>{if(traces.length){traces.pop();draw();say('Last trace removed.');}else say('There are no traces to undo.');});
document.getElementById('pcb-clear').addEventListener('click',()=>{parts=[];traces=[];routeStart=null;draw();say('Board cleared. Add components to start again.');});
function download(name,blob){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
document.getElementById('pcb-export-svg').addEventListener('click',()=>{const copy=svg.cloneNode(true);copy.setAttribute('xmlns',NS);download('electroguide-board-preview.svg',new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}));say('SVG board preview exported.');});
document.getElementById('pcb-save-json').addEventListener('click',()=>{download('electroguide-board-layout.json',new Blob([JSON.stringify({format:'ElectroGuide learning PCB layout',version:1,parts,traces,warning:'Not a manufacturing-ready KiCad design. Verify schematic, footprints, nets, clearances and design rules in a full EDA tool.'},null,2)],{type:'application/json'}));say('Layout JSON saved.');});
draw();
})();