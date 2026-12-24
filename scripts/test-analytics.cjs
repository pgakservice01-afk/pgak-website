const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
// `gtmId` stands in for NEXT_PUBLIC_GTM_ID. Next inlines that expression at
// build time; here the sandbox needs a real `process`, or reading it throws.
function helper(window, gtmId) {
 const exports = {};
 const code = ts.transpileModule(fs.readFileSync('lib/analytics.ts','utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
 vm.runInNewContext(code, {exports, window, process:{env:{NEXT_PUBLIC_GTM_ID:gtmId}}}); return exports;
}
test('early events survive before gtag loads with one command and no contact data',()=>{
 const window={location:{pathname:'/pricing'}};helper(window).trackConversion('form_start',{form_name:'quick_quote_request'});
 assert.equal(window.dataLayer.length,1);assert.equal(window.dataLayer[0][0],'event');assert.equal(window.dataLayer[0][1],'form_start');assert.equal(window.dataLayer[0][2].page_path,'/pricing');
 assert.equal(window.dataLayer[0][2].phone,undefined);
});
test('loaded gtag receives a single event without duplicate GTM custom event',()=>{
 const calls=[];const window={location:{pathname:'/'},dataLayer:[],gtag:(...args)=>calls.push(args)};
 helper(window).trackLead('quick_audit_request');assert.equal(calls.length,1);assert.equal(calls[0][1],'generate_lead');assert.equal(window.dataLayer.length,0);
});
test('server rendering does not access window',()=>assert.doesNotThrow(()=>helper(undefined).trackConversion('form_start')));

// --- GTM path. The container owns GA4, so exactly one signal must leave the
// page per conversion: the dataLayer push. A gtag call alongside it would be
// counted again by the container's own GA4 tag.
test('with GTM set, a lead is ONE dataLayer push and NO gtag call',()=>{
 const calls=[];const window={location:{pathname:'/free-audit'},dataLayer:[],gtag:(...args)=>calls.push(args)};
 helper(window,'GTM-TEST123').trackLead('quick_audit_request');
 assert.equal(calls.length,0,'gtag must not be called while GTM owns GA4');
 assert.equal(window.dataLayer.length,1);
 const push=window.dataLayer[0];
 assert.equal(push.event,'generate_lead','GTM triggers key off the `event` property');
 assert.equal(push.form_name,'quick_audit_request');
 assert.equal(push.page_path,'/free-audit');
});
test('with GTM set, the push queues even before the container loads',()=>{
 const window={location:{pathname:'/'}};
 helper(window,'GTM-TEST123').trackConversion('click_phone');
 assert.equal(window.dataLayer.length,1);
 assert.equal(window.dataLayer[0].event,'click_phone');
});
test('the two paths are mutually exclusive, never both',()=>{
 for (const gtmId of [undefined,'GTM-TEST123']) {
  const calls=[];const window={location:{pathname:'/'},dataLayer:[],gtag:(...args)=>calls.push(args)};
  helper(window,gtmId).trackLead('quick_audit_request');
  const signals=calls.length+window.dataLayer.length;
  assert.equal(signals,1,`exactly one signal per conversion (gtmId=${gtmId})`);
 }
});
test('without GTM, no bare `event` object is pushed for a container to pick up',()=>{
 const window={location:{pathname:'/'}};
 helper(window,undefined).trackLead('quick_audit_request');
 assert.equal(window.dataLayer.length,1);
 assert.equal(window.dataLayer[0].event,undefined,'direct path pushes gtag arguments, not a GTM event object');
});
