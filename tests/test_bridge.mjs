import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const secret='synthetic-test-secret-not-a-real-credential';
const context={Date,JSON,Number,Object,String,Array,isFinite,
  PropertiesService:{getScriptProperties:()=>({getProperty:()=>secret})},
  Utilities:{computeHmacSha256Signature:(text,key)=>Array.from(crypto.createHmac('sha256',key).update(text).digest())}};
vm.createContext(context);
vm.runInContext(readFileSync(new URL('../scripts/writer/Bridge.js',import.meta.url),'utf8'),context);
const timestamp=String(Math.floor(Date.now()/1000)),request_id='a'.repeat(32),payload=Buffer.from('{"action":"read"}').toString('base64url');
const signature=crypto.createHmac('sha256',secret).update(`${timestamp}.${request_id}.${payload}`).digest('hex');
context.verifyEnvelope({timestamp,request_id,payload,signature});
assert.throws(()=>context.verifyEnvelope({timestamp,request_id,payload:payload+'x',signature}));
assert.throws(()=>context.verifyEnvelope({timestamp:'1',request_id,payload,signature}));
assert.throws(()=>context.verifyEnvelope({timestamp,request_id,payload,signature:'0'.repeat(64)}));
console.log('Google bridge HMAC contract: valid, changed, expired and forged envelopes checked.');
