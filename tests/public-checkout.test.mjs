import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createApi,publicConfig} from '../api.mjs';
import config from '../site.config.json' with {type:'json'};

const env={SITE_URL:'https://truselv.co.uk',CHECKOUT_ENABLED:'true',STRIPE_SECRET_KEY:'sk_test_fake',STRIPE_PUBLISHABLE_KEY:'pk_test_fake',STRIPE_PRICE_ID:'price_test',STRIPE_WEBHOOK_SECRET:'whsec_fake',RESEND_API_KEY:'resend_fake',INQUIRY_FROM:'website@truselv.co.uk'};
const order={quantity:2,email:'buyer@example.com',termsAccepted:true,shippingAddress:{line1:'1 Test Road',city:'London',postal_code:'SW1A 1AA',country:'GB'}};

test('public checkout creates a priced Stripe session without a purchase link or sending an order email',async()=>{
  const calls=[];
  const fetcher=async(url,options={})=>{
    calls.push({url,options});
    if(url.endsWith('/prices/price_test'))return Response.json({active:true,type:'one_time',currency:'gbp',unit_amount:11900,tax_behavior:'exclusive'});
    if(url.includes('/tax_rates?'))return Response.json({data:[{id:'txr_test',active:true,inclusive:false,country:'GB',percentage:20,tax_type:'vat'}]});
    if(url.endsWith('/checkout/sessions'))return Response.json({client_secret:'cs_test_secret_fake',id:'cs_test_12345678901'});
    throw new Error(`Unexpected provider call: ${url}`);
  };
  assert.equal(publicConfig(config,env).checkoutEndpoint,'/api/checkout');
  const api=createApi({config,env,fetcher});
  const response=await api(new Request(env.SITE_URL+'/api/checkout',{method:'POST',headers:{Origin:env.SITE_URL,'Content-Type':'application/json'},body:JSON.stringify(order)}));
  assert.equal(response.status,200);
  assert.equal((await response.json()).session_id,'cs_test_12345678901');
  assert.equal(calls.length,3);
  const fields=new URLSearchParams(calls[2].options.body);
  assert.equal(fields.get('line_items[0][price]'),'price_test');
  assert.equal(fields.get('line_items[0][quantity]'),'2');
  assert.equal(fields.get('line_items[0][tax_rates][0]'),'txr_test');
  assert.equal(fields.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]'),'0');
  assert.equal(fields.get('shipping_options[1][shipping_rate_data][fixed_amount][amount]'),'499');
});

test('public checkout is hidden when order email delivery is not configured',()=>{
  assert.equal(publicConfig(config,{...env,STRIPE_WEBHOOK_SECRET:''}).checkoutEndpoint,'');
  assert.equal(publicConfig(config,{...env,RESEND_API_KEY:''}).checkoutEndpoint,'');
});
