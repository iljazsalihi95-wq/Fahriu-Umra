const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const city of ['medine','mekke','taif']){
 const html=fs.readFileSync(`web/${city}.html`,'utf8');for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
 assert(html.includes('data-place="${p.id}" onclick="openPlace(this.dataset.place)"'));
 assert(!html.includes('},7000)'));assert(html.includes('readerPause'));
 const source=html.slice(html.indexOf('let readingGeneration='),html.indexOf('function nextP()'));
 const elements={readerPause:{textContent:''},readerStatus:{textContent:''}};
 const calls=[];let voices=[{lang:'sq-AL',name:'Albanian'}];const synth={getVoices:()=>voices,speak:u=>{calls.push(u);synth.speaking=true},cancel:()=>{},pause:()=>calls.push('pause'),resume:()=>calls.push('resume')};
 const context={window:{speechSynthesis:synth,SpeechSynthesisUtterance:function(){},addEventListener(){}},speechSynthesis:synth,SpeechSynthesisUtterance:function(t){this.text=t},document:{getElementById:id=>elements[id],addEventListener(){}},current:{text:{sq:['Paragrafi i parë','Paragrafi i dytë https://example.com']}},lang:'sq',idx:0,timer:null,clearInterval,updateHighlight:()=>{}};
 vm.createContext(context);vm.runInContext(source,context);vm.runInContext('startReading()',context);assert.equal(calls[0].text,'Paragrafi i parë');calls[0].onend();assert.equal(calls[1].text,'Paragrafi i dytë ');
 vm.runInContext('pauseReading();pauseReading()',context);assert.deepEqual(calls.slice(2),['pause','resume']);const stale=calls[1];vm.runInContext('stopReading()',context);stale.onend();assert.equal(calls.length,4);
 voices=[];vm.runInContext('startReading()',context);assert.match(elements.readerStatus.textContent,/Nuk u gjet zë/);assert.equal(calls.length,4);
 delete context.window.speechSynthesis;vm.runInContext('startReading()',context);assert.match(elements.readerStatus.textContent,/nuk mbështetet/);
 assert.equal(fs.readFileSync(`integrations/netlify/${city}.html`,'utf8'),html);
 console.log(city+': syntax, safe IDs, speech sequence, pause/resume, cancellation, missing voice, unsupported speech, mirror OK');
}
