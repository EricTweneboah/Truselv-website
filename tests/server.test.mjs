import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createHandler, validateInquiry, checkoutReady } from '../server.mjs';
import {validWorkEmail, validateResourceLead} from '../resource-access.mjs';
import {createPurchaseToken} from '../purchase-access.mjs';

const base = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
const ready = { ...base, salesReady: true, legalName: 'Test seller', companyNumber: '12345678', registeredOffice: 'Test address' };
const purchaseSecret = 'test-purchase-secret-that-is-at-least-32-characters';
const purchaseToken = await createPurchaseToken(purchaseSecret, {email:'buyer@example.com', maxQuantity:50, expiresAt:new Date(Date.now()+86400000).toISOString()});
const enabledEnv = { SITE_URL: 'https://truselv.example', CHECKOUT_ENABLED: 'true', STRIPE_SECRET_KEY: 'sk_test_fake', STRIPE_PRICE_ID: 'price_test', STRIPE_PUBLISHABLE_KEY: 'pk_test_fake', STRIPE_WEBHOOK_SECRET:'whsec_fake', RESEND_API_KEY:'resend_fake', INQUIRY_FROM:'website@truselv.co.uk', PURCHASE_LINK_SECRET: purchaseSecret };
async function fixture(t, config = base, env = {}, fetcher = () => { throw new Error('Unexpected external request'); }) {
  const server = http.createServer(createHandler({ config, env: { SITE_URL: 'https://truselv.example', ...env }, fetcher }));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const url = `http://127.0.0.1:${server.address().port}`;
  return { get: (path, options) => fetch(url + path, options), post: (path, data, origin = 'https://truselv.example') => fetch(url + path, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(data) }) };
}

test('static files and byte-range video work; source secrets stay private', async t => {
  const api = await fixture(t);
  const home = await api.get('/'); assert.equal(home.status, 200); assert.match(await home.text(), /The person/);
  const retired = await api.get('/home-improvements', { redirect: 'manual' }); assert.equal(retired.status, 301); assert.equal(retired.headers.get('location'), '/');
  const cleanUrl = await api.get('/tess', { redirect: 'manual' }); assert.equal(cleanUrl.status, 200);
  for (const path of ['/.env','/site.config.json','/server.mjs','/.git/config','/scripts/build_site.py']) assert.equal((await api.get(path)).status, 404);
  const range = await api.get('/assets/welcome.mp4', { headers: { Range: 'bytes=0-99' } });
  assert.equal(range.status, 206); assert.equal((await range.arrayBuffer()).byteLength, 100);
  assert.equal((await api.get('/assets/welcome.mp4', { headers: { Range: 'bytes=9999999999-' } })).status, 416);
  const config = await (await api.get('/js/site-config.js')).text(); assert.match(config, /"checkoutEndpoint":""/); assert.doesNotMatch(config, /sk_test/);
});
test('local server hides private shop routes without an invitation', async t => {
  const api = await fixture(t);
  for (const path of ['/shop','/shop/','/shop.html']) {
    const response = await api.get(path,{redirect:'manual'});
    assert.equal(response.status,302);
    assert.equal(response.headers.get('location'),'/book-demo?purchase=demo-first');
  }
});
test('checkout stays disabled without explicit complete configuration', async t => {
  assert.equal(checkoutReady(base, enabledEnv), true);
  assert.equal(checkoutReady({...base,salesReady:false}, {...enabledEnv, STRIPE_SECRET_KEY: 'sk_live_fake', STRIPE_PUBLISHABLE_KEY: 'pk_live_fake'}), false);
  assert.equal(checkoutReady(ready, {...enabledEnv, STRIPE_PUBLISHABLE_KEY: 'pk_live_fake'}), false);
  assert.equal(checkoutReady(ready, {}), false);
  const api = await fixture(t);
  assert.equal((await api.post('/api/checkout', { quantity: 1 })).status, 503);
  assert.equal((await api.post('/api/inquiries', {})).status, 503);
});
test('Resend demo uses fixed support recipient and visitor Reply-To', async t => {
  const api = await fixture(t, base, {RESEND_API_KEY:'secret-email-key',INQUIRY_FROM:'website@truselv.co.uk'}, async (url,options) => {
    if(url.startsWith('https://api.resend.com/suppressions/'))return new Response(JSON.stringify({name:'not_found'}),{status:404});
    assert.equal(url,'https://api.resend.com/emails/batch');
    const emails = JSON.parse(options.body);
    assert.equal(emails.length,2);
    assert.deepEqual(emails[0].to,['support@truselv.co.uk']); assert.equal(emails[0].reply_to,'visitor@example.com'); assert.match(emails[0].text,/Bedbord/);
    assert.deepEqual(emails[1].to,['visitor@example.com']); assert.equal(emails[1].reply_to,'support@truselv.co.uk'); assert.match(emails[1].text,/No demo time is confirmed yet/);
    return new Response(JSON.stringify({data:[{id:'support-message'},{id:'visitor-message'}]}));
  });
  const data = {kind:'demo',name:'Test Visitor',email:'visitor@example.com',organisation:'Example care',role:'Manager',product:'Bedbord',message:'Please arrange a product demonstration.',privacy:'on',to:'attacker@example.com'};
  assert.deepEqual(await (await api.post('/api/inquiries',data)).json(),{accepted:true,acknowledged:true});
});

test('suppressed support address prevents false success and sends no acknowledgement', async t => {
  let sends=0;
  const api=await fixture(t,base,{RESEND_API_KEY:'secret-email-key',INQUIRY_FROM:'website@truselv.co.uk'},async url=>{
    if(url.endsWith('/suppressions/support%40truselv.co.uk'))return new Response(JSON.stringify({origin:'bounce'}));
    sends++;return new Response('{}');
  });
  const data={kind:'demo',name:'Test Visitor',email:'visitor@example.com',organisation:'Example care',role:'Manager',product:'TESS',message:'Please arrange a demonstration.',privacy:'on'};
  const response=await api.post('/api/inquiries',data);
  assert.equal(response.status,503);
  assert.equal(sends,0);
});

test('trust requests require a work email and send only the selected framework to support', async t => {
  let delivered = 0;
  const api = await fixture(t, base, {RESEND_API_KEY:'secret-email-key',INQUIRY_FROM:'website@truselv.co.uk'}, async (url,options) => {
    assert.equal(url,'https://api.resend.com/emails');
    const email=JSON.parse(options.body);
    assert.deepEqual(email.to,['support@truselv.co.uk']);
    assert.equal(email.reply_to,'manager@carehome.example');
    assert.match(email.subject,/Cyber Essentials/);
    delivered++;
    return new Response(JSON.stringify({id:'accepted-trust-request'}));
  });
  const request={framework:'Cyber Essentials',email:'manager@carehome.example',privacy:'on'};
  assert.equal((await api.post('/api/trust-request',{...request,email:'person@gmail.com'})).status,422);
  assert.equal((await api.post('/api/trust-request',{...request,framework:'ISO certified'})).status,422);
  assert.deepEqual(await (await api.post('/api/trust-request',request)).json(),{accepted:true});
  assert.equal(delivered,1);
});
test('resource access rejects personal email domains and issues a signed access cookie for work email', async t => {
  assert.equal(validWorkEmail('person@gmail.com'),false);
  assert.equal(validWorkEmail('manager@carehome.example'),true);
  const lead={resource:'tess-product-brief.pdf',firstName:'Test',lastName:'Manager',email:'manager@carehome.example',organisation:'Example Care',postcode:'BS1 1AA',privacy:'on'};
  assert.equal(validateResourceLead(lead),null);
  assert.match(validateResourceLead({...lead,email:'person@outlook.com'}),/work email/);
  const api=await fixture(t,base,{RESEND_API_KEY:'secret-email-key',INQUIRY_FROM:'website@truselv.co.uk',RESOURCE_ACCESS_SECRET:'test-resource-secret'},async(url,options)=>{
    assert.equal(url,'https://api.resend.com/emails');
    const email=JSON.parse(options.body);
    assert.deepEqual(email.to,['support@truselv.co.uk']);
    assert.equal(email.reply_to,'manager@carehome.example');
    assert.match(email.text,/Marketing consent: No/);
    return new Response(JSON.stringify({id:'accepted-resource-lead'}));
  });
  const response=await api.post('/api/resource-access',lead);
  assert.equal(response.status,200);
  assert.match(response.headers.get('set-cookie'),/^truselv_resource_access=v1\./);
  assert.deepEqual(await response.json(),{accepted:true,downloadUrl:'/downloads/tess-product-brief.pdf'});
});
test('resource marketing consent enrols the work contact in the configured Resend segment', async t => {
  const calls=[];
  const api=await fixture(t,base,{RESEND_API_KEY:'secret-email-key',INQUIRY_FROM:'website@truselv.co.uk',RESOURCE_ACCESS_SECRET:'test-resource-secret',RESEND_MARKETING_SEGMENT_ID:'segment-123'},async(url,options)=>{
    if (url.includes('/tax_rates')) return Response.json({data:[{id:'txr_uk20',active:true,inclusive:false,country:'GB',percentage:20,tax_type:'vat'}]});
    calls.push([url,options]);
    return new Response(JSON.stringify({id:'accepted'}),{status:url.endsWith('/contacts')?201:200});
  });
  const response=await api.post('/api/resource-access',{resource:'tess-product-brief.pdf',firstName:'Test',lastName:'Manager',email:'manager@carehome.example',organisation:'Example Care',privacy:'on',marketing:'on'});
  assert.equal(response.status,200);
  assert.equal(calls[1][0],'https://api.resend.com/contacts');
  assert.deepEqual(JSON.parse(calls[1][1].body),{email:'manager@carehome.example',first_name:'Test',last_name:'Manager',unsubscribed:false});
  assert.equal(calls[2][0],'https://api.resend.com/contacts/manager%40carehome.example/segments/segment-123');
});
test('cross-origin requests, invalid quantities and unacknowledged terms are rejected', async t => {
  const api = await fixture(t, ready, enabledEnv);
  assert.equal((await api.post('/api/checkout', {}, 'https://other.example')).status, 403);
  for (const quantity of [0,-1,1.5,51,'2',null]) assert.equal((await api.post('/api/checkout', { quantity, email: 'buyer@example.com', termsAccepted: true, shippingAddress: {line1:'1 Test Road',city:'London',postal_code:'SW1A 1AA',country:'GB'} })).status, 422);
  assert.equal((await api.post('/api/checkout', { quantity: 1, email: 'buyer@example.com', termsAccepted: false })).status, 422);
});
test('embedded checkout uses verified server price and configured parameters, ignoring client amounts', async t => {
  const calls = [];
  const api = await fixture(t, ready, enabledEnv, async (url, options) => {
    if (url.includes('/tax_rates')) return Response.json({data:[{id:'txr_uk20',active:true,inclusive:false,country:'GB',percentage:20,tax_type:'vat'}]});
    calls.push([url,options]);
    return new Response(JSON.stringify(url.includes('/prices/') ? { active: true, type: 'one_time', currency: 'gbp', unit_amount: 11900, tax_behavior: 'unspecified' } : { client_secret: 'cs_test_secret', id: 'cs_test_12345678901' }), { status: 200 });
  });
  const response = await api.post('/api/checkout', { quantity: 2, email: 'buyer@example.com', purchaseToken, termsAccepted: true, shippingAddress: {line1:'1 Test Road',city:'London',postal_code:'SW1A 1AA',country:'GB'}, amount: 1, shippingAmount: 1, price: 'cheap', success_url: 'https://bad.example' });
  assert.equal(response.status, 200);
  const fields = new URLSearchParams(calls[1][1].body);
  assert.equal(fields.get('line_items[0][tax_rates][0]'), 'txr_uk20');
  assert.equal(fields.get('line_items[0][quantity]'), '2'); assert.equal(fields.get('line_items[0][price]'), 'price_test');
  assert.deepEqual(fields.getAll('shipping_address_collection[allowed_countries][0]'), ['GB']);
  assert.equal(fields.has('shipping_address_collection[allowed_countries][1]'), false);
  assert.equal(fields.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]'), '0');
  assert.equal(fields.get('shipping_options[1][shipping_rate_data][fixed_amount][amount]'), '499');
  assert.equal(fields.get('shipping_options[1][shipping_rate_data][fixed_amount][currency]'), 'gbp');
  assert.equal(fields.get('shipping_options[1][shipping_rate_data][display_name]'), 'Next working day (order before 6pm UK time)');
  assert.equal(fields.get('mode'), 'payment'); assert.equal(fields.get('ui_mode'), 'form'); assert.equal(fields.has('success_url'), false); assert.equal(fields.get('billing_address_collection'), 'auto'); assert.equal(fields.get('automatic_tax[enabled]'), 'false'); assert.match(calls[1][1].headers['Stripe-Version'], /custom_checkout_payment_form_preview=v1/); assert.deepEqual(await response.json(), {client_secret:'cs_test_secret',session_id:'cs_test_12345678901'});
});
test('checkout rejects altered, wrong-email and over-limit purchase invitations', async t => {
  const api = await fixture(t, ready, enabledEnv);
  const order = {quantity:2,email:'buyer@example.com',termsAccepted:true,shippingAddress:{line1:'1 Test Road',city:'London',postal_code:'SW1A 1AA',country:'GB'}};
  assert.equal((await api.post('/api/checkout', {...order,purchaseToken:`${purchaseToken}changed`})).status, 403);
  assert.equal((await api.post('/api/checkout', {...order,email:'someone@example.com',purchaseToken})).status, 403);
  const oneTablet = await createPurchaseToken(purchaseSecret, {email:'buyer@example.com',maxQuantity:1,expiresAt:new Date(Date.now()+86400000).toISOString()});
  assert.equal((await api.post('/api/checkout', {...order,purchaseToken:oneTablet})).status, 403);
});

test('checkout creates and applies exclusive UK VAT, and fails closed for a wrong rate', async t => {
  const order = {quantity:1,email:'buyer@example.com',purchaseToken,termsAccepted:true,shippingAddress:{line1:'1 Test Road',city:'London',postal_code:'SW1A 1AA',country:'GB'}};
  let sessionFields, rateFields;
  const api = await fixture(t, ready, enabledEnv, async (url, options) => {
    if (url.includes('/prices/')) return Response.json({active:true,type:'one_time',currency:'gbp',unit_amount:11900,tax_behavior:'unspecified'});
    if (url.includes('/tax_rates?')) return Response.json({data:[]});
    if (url.endsWith('/tax_rates')) {rateFields=new URLSearchParams(options.body);return Response.json({id:'txr_new',active:true,inclusive:false,country:'GB',percentage:20,tax_type:'vat'});}
    sessionFields=new URLSearchParams(options.body);return Response.json({client_secret:'test',id:'cs_test_created'});
  });
  assert.equal((await api.post('/api/checkout',order)).status,200);
  assert.equal(rateFields.get('percentage'),'20');assert.equal(rateFields.get('inclusive'),'false');
  assert.equal(sessionFields.get('line_items[0][tax_rates][0]'),'txr_new');
  const bad = await fixture(t, ready, enabledEnv, async url => {
    if(url.includes('/prices/'))return Response.json({active:true,type:'one_time',currency:'gbp',unit_amount:11900,tax_behavior:'inclusive'});
    throw new Error('Inclusive price must not reach checkout');
  });
  assert.equal((await bad.post('/api/checkout',order)).status,503);
});
test('a changed price or recurring price cannot be charged', async t => {
  const api = await fixture(t, ready, enabledEnv, async () => new Response(JSON.stringify({ active: true, type: 'recurring', currency: 'gbp', unit_amount: 11900, tax_behavior: 'unspecified' })));
  assert.equal((await api.post('/api/checkout', { quantity: 1, email: 'buyer@example.com', purchaseToken, termsAccepted: true, shippingAddress: {line1:'1 Test Road',city:'London',postal_code:'SW1A 1AA',country:'GB'} })).status, 503);
});
test('order status only reports confirmed TESS payments and returns no personal data', async t => {
  let paid = false;
  const api = await fixture(t, ready, enabledEnv, async () => new Response(JSON.stringify({ payment_status: paid ? 'paid' : 'unpaid', status: 'complete', mode: 'payment', line_items: { data: [{ price: { id: 'price_test' } }] }, customer_details: { email: 'private@example.com' } })));
  const path = '/api/order-status?session_id=cs_test_12345678901';
  assert.deepEqual(await (await api.get(path)).json(), { paid: false }); paid = true;
  assert.deepEqual(await (await api.get(path)).json(), { paid: true });
});
test('enquiry validation and provider failure cannot show false success', async t => {
  const data = { kind: 'contact', name: 'Test Person', email: 'test@example.com', message: 'A product question for the team.', privacy: 'on' };
  assert.equal(validateInquiry(data), null); assert.notEqual(validateInquiry({ ...data, email: 'bad\r\n@example.com' }), null);
  assert.notEqual(validateInquiry({ ...data, website: 'spam' }), null);
  assert.notEqual(validateInquiry({ ...data, privacy: false }), null);
  let success = false;
  const api = await fixture(t, base, { RESEND_API_KEY: 'fake', INQUIRY_FROM: 'website@example.com' }, async url => {
    if(url.includes('/suppressions/'))return new Response('{}',{status:404});
    return new Response(JSON.stringify(success ? {data:[{id:'support'},{id:'visitor'}]} : { error: 'failed' }), { status: success ? 200 : 500 });
  });
  assert.equal((await api.post('/api/inquiries', data)).status, 502); success = true;
  assert.deepEqual(await (await api.post('/api/inquiries', data)).json(), { accepted: true, acknowledged: true });
});

test('checkout requires a complete delivery address', async t => {
 const api = await fixture(t, ready, enabledEnv);
 for (const shippingAddress of [undefined, {}, {line1:"1 Road",city:"Paris",postal_code:"75001",country:"FR"}, {line1:' ',city:'London',postal_code:'SW1A 1AA',country:'GB'}, {line1:'1 Road',city:'',postal_code:'SW1A 1AA',country:'GB'}]) {
  assert.equal((await api.post('/api/checkout',{quantity:1,email:'buyer@example.com',termsAccepted:true,shippingAddress})).status,422);
 }
});
