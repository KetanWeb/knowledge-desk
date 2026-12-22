const assert=require('node:assert/strict');
const fs=require('node:fs');const Module=require('node:module');
const path=require('node:path');
const filename=path.join(__dirname,'index.html');
const code=fs.readFileSync(filename,'utf8').split('<script>')[1].split('</script>')[0];
const m=new Module(filename,module);m._compile(code,filename);
const {normalize,indexDocuments,search,sampleDocs}=m.exports;
const index=indexDocuments(sampleDocs);
for(const [query,id] of [['refund request','KB-01'],['standard shipping delivery','KB-02'],['account MFA authenticator','KB-03'],['major incident priority','KB-04'],['annual leave requests','KB-05'],['expense receipt reimbursement','KB-06']]){
 const rows=search(query,index);assert.equal(rows[0].doc.id,id);assert(rows.every((r,i)=>i===0||r.raw<=rows[i-1].raw)); 
}
assert.deepEqual(search('unicorn cryptocurrency',index),[]);
assert.deepEqual(search('what is it',index),[]);
assert.equal(index.rows.length,12);
const added=indexDocuments([...sampleDocs,{id:'KB-07',title:'Office equipment',passages:['Employees collect keyboards from facilities.']}]);
assert.equal(search('keyboards',added)[0].doc.id,'KB-07');
assert.equal(normalize('Customers requests')[0],'customer');
console.log('PASS: six representative queries, ranking order, two no-match cases, passage count, custom indexing, plural normalization');
// Exercise browser logic using a lightweight DOM harness (not a real browser layout test).
const vm=require('node:vm');
const ids=['doc-count','passage-count','docs','result','download','question','search-form','examples','add-form','doc-title','doc-body','add-message','reset'];
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.dataset={};this.value='';this.listeners={}}
 set textContent(t){this.text=t;this.children=[]}
 get textContent(){return (this.text||'')+this.children.map(e=>e.textContent).join(' ')}
 replaceChildren(...nodes){this.text='';this.children=nodes}
 append(...nodes){this.children.push(...nodes)}
 addEventListener(k,cb){this.listeners[k]=cb}
 reset(){elements['doc-title'].value='';elements['doc-body'].value=''}
 click(){if(this.onclick)this.onclick();if(this.tag==='a')download=true}
}
const elements=Object.fromEntries(ids.map(id=>[id,new Node('div')]));
elements.question.value='How many days for a refund?';let download=false;
vm.runInNewContext(code,{structuredClone,document:{getElementById:id=>elements[id],createElement:tag=>new Node(tag)},URL:{createObjectURL:()=>'blob:demo',revokeObjectURL(){}},Blob, setTimeout:fn=>fn()});
assert.match(elements.result.textContent,/30 days/);assert.equal(elements.download.hidden,false);
elements.examples.listeners.click({target:{dataset:{q:'annual leave'}}});assert.match(elements.result.textContent,/ten calendar days/);
elements.question.value='holographic unicorn';
elements['search-form'].listeners.submit({preventDefault(){}});assert.match(elements.result.textContent,/No supporting passage/);assert.equal(elements.download.hidden,true);
elements['doc-title'].value='Workstation policy';elements['doc-body'].value='Collect keyboards from facilities.';elements['add-form'].listeners.submit({preventDefault(){}});assert.equal(elements['doc-count'].textContent,'7');assert.match(elements['add-message'].textContent,/indexed/);
elements.question.value='keyboards';elements['search-form'].listeners.submit({preventDefault(){}});assert.match(elements.result.textContent,/Collect keyboards/);elements.download.click();assert(download);
elements.reset.click();assert.equal(elements['doc-count'].textContent,'6');assert.match(elements.result.textContent,/No supporting passage/);
console.log('PASS: DOM harness initial result, example button, custom query, no-match state, add document, export, and reset controls');
