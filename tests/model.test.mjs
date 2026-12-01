import{test}from'node:test';import assert from'node:assert/strict';import{initialData,validateGlucose,validateDose,recordDose,loadData,STORAGE_KEY,recordReading,validateReadingDate,validateReadingFields}from'../src/lib/model.js';
test('rejects invalid glucose and accepts unusual positive measurements',()=>{for(const input of['','abc','-5','0','NaN','Infinity','7.4abc'])assert.ok(validateGlucose(input));for(const input of['7.4','1.2','40','.5'])assert.equal(validateGlucose(input),'')});
test('dose recording updates only selected dose and prevents duplicate timestamp changes',()=>{const initial=initialData();const recorded=recordDose(initial,'noon','2026-11-04T12:05');assert.equal(recorded.doses[1].status,'Taken');assert.equal(initial.doses[1].status,'Upcoming');assert.equal(recordDose(recorded,'noon','later').doses[1].completed,'2026-11-04T12:05');assert.equal(recorded.doses[2].status,'Upcoming')});
test('saved state survives reload; malformed storage falls back',()=>{const data=recordDose(initialData(),'noon','2026-11-04T12:05');const map=new Map([[STORAGE_KEY,JSON.stringify(data)]]);assert.deepEqual(loadData({getItem:k=>map.get(k)}),data);assert.deepEqual(loadData({getItem:()=>'{broken'}),initialData());assert.deepEqual(loadData({getItem:()=>'{"doses":[{}],"readings":[]}'}),initialData())});

test('fresh start has no accepted injections or completion timestamps',()=>{const data=initialData();assert.ok(data.doses.every(d=>d.status!=='Taken'&&!d.completed));assert.equal(data.doses[0].status,'Due')});

test('dose validation explains invalid inputs and requires scheduled amount',()=>{assert.match(validateDose('-5',6),/negative/);assert.match(validateDose('0',6),/greater than zero/);assert.match(validateDose('',6),/Enter a dose/);for(const raw of ['abc','Infinity','6abc'])assert.match(validateDose(raw,6),/valid number/);assert.match(validateDose('7',6),/scheduled dose of 6 units/);assert.equal(validateDose('6',6),'');assert.equal(validateDose('18',18),'')});

test('Phase 3 reading recording preserves input data and prevents repeat IDs',()=>{const original=initialData();const r={id:'new',value:8.2,date:'2026-11-04T13:00'};const updated=recordReading(original,r);assert.equal(updated.readings.length,original.readings.length+1);assert.deepEqual(updated.readings[0],r);assert.equal(original.readings.length,3);assert.strictEqual(recordReading(updated,r),updated)});
test('Phase 3 rejects invalid measurement dates and values',()=>{const data=initialData();for(const r of [{id:'bad',value:-1,date:'2026-11-04T13:00'},{id:'bad',value:7.4,date:'invalid'}])assert.strictEqual(recordReading(data,r),data);assert.ok(validateReadingDate(''));assert.equal(validateReadingDate('2026-11-04T13:00'),'')});
test('Phase 3 storage namespace is separate from Output C',()=>{assert.equal(STORAGE_KEY,'glucocare-phase3-v4');assert.deepEqual(loadData({getItem:k=>['glucocare-v4','glucocare-phase3-v1','glucocare-phase3-v2','glucocare-phase3-v3'].includes(k)?JSON.stringify(recordDose(initialData(),'noon','2026-11-04T12:05')):null}),initialData())});

test('reading validation reports independent value and date errors',()=>{
  const invalid=validateReadingFields('-5','');
  assert.match(invalid.value,/greater than zero/);
  assert.match(invalid.date,/date and time/);
  assert.deepEqual(validateReadingFields('8.2',''),{value:'',date:invalid.date});
  assert.deepEqual(validateReadingFields('-5','2026-11-04T13:00'),{value:invalid.value,date:''});
  assert.deepEqual(validateReadingFields('8.2','2026-11-04T13:00'),{value:'',date:''});
});

test('recording accepts positive decimals that normalize to scientific notation',()=>{
  const data=initialData();
  const value='0.0000001';
  const date='2026-11-04T13:00';
  assert.equal(validateReadingFields(value,date).value,'');
  const reading={id:'small',value:Number(value),date};
  assert.deepEqual(recordReading(data,reading).readings[0],reading);
});
