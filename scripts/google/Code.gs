var PORTAL_RELEASE_ = "0.17.2";
"use strict";var FacultyKdf=(()=>{var H=Object.defineProperty;var et=Object.getOwnPropertyDescriptor;var nt=Object.getOwnPropertyNames;var rt=Object.prototype.hasOwnProperty;var ot=(e,t,n)=>t in e?H(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var st=(e,t)=>{for(var n in t)H(e,n,{get:t[n],enumerable:!0})},ct=(e,t,n,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of nt(t))!rt.call(e,r)&&r!==n&&H(e,r,{get:()=>t[r],enumerable:!(s=et(t,r))||s.enumerable});return e};var it=e=>ct(H({},"__esModule",{value:!0}),e);var d=(e,t,n)=>ot(e,typeof t!="symbol"?t+"":t,n);var Lt={};st(Lt,{derive:()=>At});function F(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var m=e=>e?`"${e}" `:"",V=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function y(e,t=""){if(typeof e!="number")throw new TypeError(m(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(m(t)+"expected integer >= 0, got "+e);return e}function O(e,t="outputLen"){if(y(e,t),e>=2**29)throw new RangeError(m(t)+"expected fewer than 2^29 bytes");return e}function K(e,t=""){if(typeof e!="boolean")throw new TypeError(m(t)+"expected boolean, got type="+typeof e);return e}function _(e,t,n=""){if(F(e)&&(t===void 0||e.length===t))return e;t!==void 0&&y(t,"length");let s=F(e),r=t!==void 0?` of length ${t}`:"",i=s?`length=${e.length}`:`type=${typeof e}`,c=m(n)+"expected Uint8Array"+r+", got "+i;throw s?new RangeError(c):new TypeError(c)}function k(e){if(typeof e!="function"||typeof e.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(e,"tupleMode")&&e.tupleMode)throw new TypeError("expected a byte-stream hash");if(y(e.outputLen),y(e.blockLen),e.outputLen<1||e.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var ft=(e,t)=>{if(e===null||typeof e!="object"||Array.isArray(e)||Object.prototype.toString.call(e)!=="[object Object]")throw new TypeError(m(t==="object"?"":t)+"expected object, got type="+typeof e)},C=(e,t)=>{if(ft(e,t),ArrayBuffer.isView(e))throw new TypeError(`"${t}" expected object, got ArrayBuffer view`);if(V(e,"__proto__"))throw new TypeError(`"${t}.__proto__" is not allowed`)};function A(e,t=!0){if(t!==!0&&t!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof t);if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function U(e,t){_(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function w(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function I(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function at(e){if(typeof e!="string")throw new TypeError("string expected");let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{w(t)}}function M(e,t=""){return typeof e=="string"?at(e):_(e,void 0,t)}function X(e,t,n="opts",s=[]){C(e,"defaults"),t!==void 0&&C(t,n);let r=Object.assign(Object.create(null),e,t);if(t===void 0)return r;let i=Object.getPrototypeOf(t);if((i===Object.prototype||i===null)&&Object.getOwnPropertyNames(t).length===Object.keys(t).length)return r;for(let c of s.concat(Object.keys(e)))if(V(t,c))Object.prototype.propertyIsEnumerable.call(t,c)||(r[c]=t[c]);else if(c in t){for(let o=i;o!==null;o=Object.getPrototypeOf(o))if(V(o,c)){if(o===Object.prototype)break;throw new TypeError(`"${c}" option must be an own property`)}}return r}function G(e,t){try{return O(e.outputLen),e.update(t).digest()}catch(n){throw e.destroy(),n}}function Y(e){let t;try{return t=new Uint8Array(O(e.outputLen)),e.digestInto(t),t}catch(n){throw t&&w(t),e.destroy(),n}}function z(e,t,n,s=!1){let r=Uint8Array.prototype,i=Object.getPrototypeOf,c=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,a=Object.getOwnPropertyDescriptor(i(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,u)=>s&&u!==void 0||!c(f)||i(f)!==r||a.call(f)!=="Uint8Array"||o.call(f,"length")||o.call(f,"buffer")||o.call(f,"byteOffset")||o.call(f,"byteLength")||f.length>t?e(f,u):n(f,f.length),e))}function ut(e,t,n){let s=t(void 0);return e.outputLen=s.outputLen,e.blockLen=s.blockLen,e.canXOF=s.canXOF,e.create=r=>t(r),n&&Object.assign(e,n),Object.freeze(e)}function J(e,t){return ut((s,r)=>{let i=e(r);try{return i.update(s).digest()}catch(c){throw i.destroy(),c}},e,t)}var q=e=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});var T=class{constructor(t,n){d(this,"oHash");d(this,"iHash");d(this,"blockLen");d(this,"outputLen");d(this,"canXOF",!1);d(this,"finished",!1);d(this,"destroyed",!1);if(k(t),_(n,void 0,"key"),this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let s=this.blockLen,r=new Uint8Array(s),i,c;try{if(n.length>s){let o=t.create();try{i=new Uint8Array(O(o.outputLen)),o.update(n).digestInto(i)}finally{o.destroy()}}r.set(i??n);for(let o=0;o<r.length;o++)r[o]^=54;this.iHash.update(r),this.oHash=c=t.create();for(let o=0;o<r.length;o++)r[o]^=106;c.update(r)}catch(o){throw this.iHash.destroy(),c?.destroy(),o}finally{w(r),i&&w(i)}}update(t){return A(this),this.iHash.update(t),this}digestInto(t){A(this),U(t,this),this.finished=!0;let n=t.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return A(this),Y(this)}_cloneInto(t){let n=t;t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:s,iHash:r,finished:i,destroyed:c,blockLen:o,outputLen:a,canXOF:l}=this;return t=t,t.finished=i,t.destroyed=c,t.blockLen=o,t.outputLen=a,t.canXOF=l,t.oHash=s._cloneInto(n?.oHash),t.iHash=r._cloneInto(n?.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Q=(()=>{let e=((t,n,s)=>G(new T(t,n),s));return e.create=(t,n)=>new T(t,n),e})();function lt(e,t,n,s){k(e);let r=X({dkLen:32,asyncTick:10},s,"opts",["c"]),{c:i,dkLen:c,asyncTick:o}=r;if(y(i,"c"),y(c,"dkLen"),y(o,"asyncTick"),i<1)throw new Error('"c" (iterations) must be >= 1');if(c<1)throw new RangeError('"dkLen" must be >= 1');if(c>(2**32-1)*e.outputLen)throw new RangeError("derived key too long");O(c,"dkLen");let a=M(t,"password");try{let l=M(n,"salt");try{let f=new Uint8Array(c),{iHash:u,oHash:p,outputLen:h}=Q.create(e,a),L=new Uint8Array(h),g=pt(u,p,l,L);return{c:i,dkLen:c,asyncTick:o,DK:f,outputLen:h,eng:g}}finally{typeof n=="string"&&w(l)}}finally{typeof t=="string"&&w(a)}}function pt(e,t,n,s){let r=new Uint8Array(4),i=I(r),c=e._cloneInto().update(n),o=t._cloneInto(),a=e._cloneInto,l=t._cloneInto;return{u1:(f,u)=>{i.setInt32(0,f,!1),c._cloneInto(o).update(r).digestInto(s),t._cloneInto(o).update(s).digestInto(s),u.set(s.subarray(0,u.length))},rounds:(f,u)=>{for(let p=1;p<f;p++){a.call(e,o).update(s).digestInto(s),l.call(t,o).update(s).digestInto(s);for(let h=0;h<u.length;h++)u[h]^=s[h]}},output:f=>(e.destroy(),t.destroy(),c.destroy(),o.destroy(),w(s),f)}}function Z(e,t,n,s){let{c:r,dkLen:i,DK:c,outputLen:o,eng:a}=lt(e,t,n,s);for(let l=1,f=0;f<i;l++,f+=o){let u=c.subarray(f,f+o);a.u1(l,u),a.rounds(r,u)}return a.output(c)}var ht=e=>e/2**32|0,dt=e=>e>>>0;function v(e,t,n,s){let r=ht(n),i=dt(n);e.setUint32(t,s?i:r,s),e.setUint32(t+4,s?r:i,s)}var j=class{constructor(t,n,s,r){d(this,"blockLen");d(this,"outputLen");d(this,"canXOF",!1);d(this,"padOffset");d(this,"isLE");d(this,"buffer");d(this,"view");d(this,"finished",!1);d(this,"length",0);d(this,"pos",0);d(this,"destroyed",!1);y(t,"blockLen"),y(n,"outputLen"),y(s,"padOffset"),K(r,"isLE"),this.blockLen=t,this.outputLen=n,this.padOffset=s,this.isLE=r,this.buffer=new Uint8Array(t),this.view=I(this.buffer)}update(t){A(this),_(t);let{view:n,buffer:s,blockLen:r}=this,i=t.length,c=!1;for(let o=0;o<i;){let a=Math.min(r-this.pos,i-o);if(a===r){if(i-o<2*r&&t.byteLength-o>=r){s.set(i===r?t:t.subarray(o,o+r)),this.process(n,0),s.fill(0),o+=r,c=!0;continue}let l=I(t);for(;r<=i-o;o+=r)this.process(l,o);c=!0;continue}s.set(o===0&&a===i?t:t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===r&&(this.process(n,0),this.pos=0,c=!0)}return this.length+=t.length,c&&this.roundClean(),this}digestInto(t){A(this),U(t,this),this.finished=!0;let{buffer:n,view:s,blockLen:r,isLE:i}=this,{pos:c}=this;n[c++]=128,n.fill(0,c),this.padOffset>r-c&&(this.process(s,0),n.fill(0)),v(s,r-8,this.length*8,i),this.process(s,0),this.roundClean();let o=this.outputLen,a=o/4,l=this.get();if(o%4||a>l.length)throw new Error("invalid outputLen");for(let f=0,u=0;f<a;f++,u+=4){let p=l[f];i?(t[u]=p,t[u+1]=p>>>8,t[u+2]=p>>>16,t[u+3]=p>>>24):(t[u]=p>>>24,t[u+1]=p>>>16,t[u+2]=p>>>8,t[u+3]=p)}}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let s=t.slice(0,n);return this.destroy(),s}_cloneIntoMeta(t){let{buffer:n,length:s,finished:r,destroyed:i,pos:c}=this;return t.destroyed=i,t.finished=r,t.length=s,t.pos=c,c&&t.buffer.set(n),t}clone(){return this._cloneInto()}};function R(e,t,n){let s=0;for(let r=2,i=0;i<e.length;r++){let c=2;for(;r%c;)c++;if(c===r){let o=t(r)%1*4294967296|0;e[i++]=o,s=(s<<5)-s+o|0}}if(s!==n)throw new Error("invalid SHA2 constants");return e}var P=R(new Uint32Array(8),Math.sqrt,-1516613119);var S=R(new Int32Array(64),Math.cbrt,-366505483),B=new Int32Array(new ArrayBuffer(64)),$=!1;function yt(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var xt=new Int32Array(8);function W(e,t){let n=e[0],s=e[1],r=e[2],i=e[3],c=e[4],o=e[5],a=e[6],l=e[7],f=0,u=0;for(let p=0;p<64;p+=2){let h=p&15,L=t[h];if(p>=16){let x=t[h+1&15],b=t[h+14&15];L=(L+((x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3)|0)+(t[h+9&15]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0)|0,t[h]=L}f=((l+S[p]|0)+L|0)+(a^c&(o^a))|0,f=f+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&s^r&(n^s))|0,l=a,a=o,o=c,c=i+f|0,i=r,r=s,s=n,n=f+u|0;let g=p+1&15,E=t[g];if(p>=16){let x=t[g+1&15],b=t[g+14&15];E=(E+((x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3)|0)+(t[g+9&15]+((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)|0)|0,t[g]=E}f=((l+S[p+1]|0)+E|0)+(a^c&(o^a))|0,f=f+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,u=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&s^r&(n^s))|0,l=a,a=o,o=c,c=i+f|0,i=r,r=s,s=n,n=f+u|0}e[0]=n+e[0]|0,e[1]=s+e[1]|0,e[2]=r+e[2]|0,e[3]=i+e[3]|0,e[4]=c+e[4]|0,e[5]=o+e[5]|0,e[6]=a+e[6]|0,e[7]=l+e[7]|0}function bt(e,t,n,s,r,i){i.set(n);for(let o=0;;o+=64){let a=Math.min(64,Math.max(0,t-o)),l=0;for(;l+4<=a;l+=4){let h=o+l;r[l>>>2]=e[h]<<24|e[h+1]<<16|e[h+2]<<8|e[h+3]}for(let h=l>>>2;h<16;h++)r[h]=0;let f=0,u=24;for(;l<a;l++,u-=8)f|=e[o+l]<<u;t>=o&&a<64&&(r[l>>>2]=f|128<<u);let p=t-o<56;if(p&&(r[15]=t*8),W(i,r),p)break}let c=new Uint8Array(s);for(let o=0;o<s;o+=4)yt(c,o,i[o>>>2]);return c}function wt(e,t,n,s){let r=!$,i=r?B:new Int32Array(16),c=r?xt:new Int32Array(8);r&&($=!0);try{return bt(e,t,n,s,i,c)}finally{for(let o=0;o<16;o++)i[o]=0;for(let o=0;o<8;o++)c[o]=0;r&&($=!1)}}function gt(e,t){let n=e.outputLen;return z(e,119,(s,r)=>wt(s,r,t,n))}var N=class extends j{constructor(n,s){super(64,n,8,!1);d(this,"S");let r=new Int32Array(8);r.set(s),this.S=r}get(){return this.S}_cloneInto(n){return(n||(n=new this.constructor)).S.set(this.S),this._cloneIntoMeta(n)}process(n,s){for(let r=0;r<16;r++,s+=4)B[r]=n.getInt32(s,!1);W(this.S,B)}roundClean(){for(let n=0;n<16;n++)B[n]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let n=0;n<8;n++)this.S[n]=0}},D=class extends N{constructor(){super(32,P)}};var tt=gt(J(()=>new D,q(1)),P);function At(e,t,n){return Array.from(Z(tt,new Uint8Array(e),new Uint8Array(t),{c:n,dkLen:32})).map(s=>s.toString(16).padStart(2,"0")).join("")}return it(Lt);})();

var PORTAL_CONTENT_ = {
  "modules": [
    {
      "id": "m18",
      "number": "18",
      "title": "DevOps & deployment",
      "tag": "Docker \u00b7 CI/CD \u00b7 Kubernetes",
      "description": "Build, check and release the campus task board.",
      "color": "teal"
    },
    {
      "id": "m21",
      "number": "21",
      "title": "AI-augmented development",
      "tag": "C# \u00b7 Prompting \u00b7 Verification",
      "description": "Work with AI while keeping your code and decisions explainable.",
      "color": "violet"
    }
  ],
  "practicals": [
    {
      "id": "docker-reflection",
      "module_id": "m18",
      "title": "Run and explain the task board",
      "description": "Submit your lab notes and a screenshot or repository link. Explain the services and one issue you resolved."
    },
    {
      "id": "ai-taskboard",
      "module_id": "m21",
      "title": "Repair the C# TaskBoard",
      "description": "Submit the corrected source or repository link and explain how you verified blank titles, selected IDs and pending tasks."
    }
  ],
  "practice": [
    {
      "id": "docker-1",
      "topic": "Docker",
      "prompt": "What does a Compose file describe?",
      "options": [
        "The services and configuration of an application",
        "Only the source code of one class",
        "Only the Git commit history"
      ],
      "answer": 0,
      "explanation": "Compose describes services, images/builds, ports, networks and related configuration."
    },
    {
      "id": "docker-2",
      "topic": "Docker",
      "prompt": "A container has its HTML copied into the image. Its mount list is []. What does [] mean?",
      "options": [
        "The image cannot contain files",
        "There are no mounts attached to that container",
        "Docker is not installed"
      ],
      "answer": 1,
      "explanation": "[] is an empty list of mounts. Files copied into the image do not need a mounted host folder."
    },
    {
      "id": "csharp-1",
      "topic": "C# logic",
      "prompt": "Complete(id) always updates tasks[0]. Which case best reveals the bug?",
      "options": [
        "Complete only the first task",
        "Create no tasks",
        "Create two tasks and complete the second ID"
      ],
      "answer": 2,
      "explanation": "Completing a different ID tests whether the selected task is updated rather than the first task."
    },
    {
      "id": "csharp-2",
      "topic": "C# logic",
      "prompt": "Which condition selects pending tasks?",
      "options": [
        "task.IsDone",
        "!task.IsDone",
        "task.Id == 1"
      ],
      "answer": 1,
      "explanation": "Pending tasks are the ones for which IsDone is false."
    },
    {
      "id": "cicd-1",
      "topic": "CI/CD",
      "prompt": "A program compiles. What does a behavior test add?",
      "options": [
        "It proves all future inputs will work",
        "It replaces the need for requirements",
        "It checks a specified outcome for a chosen scenario"
      ],
      "answer": 2,
      "explanation": "Compilation checks language rules. A behavior test checks an expected outcome for specific inputs."
    }
  ],
  "resources": [
    {
      "id": "m18-docker-guide",
      "module_id": "m18",
      "session_order": 10,
      "title": "Docker and Docker Compose",
      "kind": "Guide",
      "category": "PDF Guides",
      "version": "35",
      "release_label": "Final",
      "download_name": "Module_18_Docker_and_Compose_Guide.pdf",
      "format": "PDF",
      "description": "Final classroom material. 94 pages.",
      "byte_length": 3438555,
      "published": true,
      "file_id": "1D3o9D5sLiYS9KpfM0ciEXU60XK51ttsn",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-cicd-guide",
      "module_id": "m18",
      "session_order": 20,
      "title": "CI/CD and Kubernetes Basics",
      "kind": "Guide",
      "category": "PDF Guides",
      "version": "25",
      "release_label": "Final",
      "download_name": "Module_18_CICD_and_Kubernetes_Guide.pdf",
      "format": "PDF",
      "description": "Final classroom material. 48 pages.",
      "byte_length": 925605,
      "published": true,
      "file_id": "1zjO00vELHU_b6mXv0V6w1APRlmbBdLfb",
      "lesson_id": "m18-cicd"
    },
    {
      "id": "m18-classroom-1a",
      "module_id": "m18",
      "session_order": 30,
      "title": "Classroom Part 1A \u2014 Docker and Web Foundations",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "2",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1A.pptx",
      "format": "PPTX",
      "description": "Final classroom material. 37 slides.",
      "byte_length": 752007,
      "published": true,
      "file_id": "1Y6zpcb5aQSi0l5Jr6LXjZvCHh3Bu3888",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1a-pdf",
      "module_id": "m18",
      "session_order": 31,
      "title": "Classroom Part 1A \u2014 Slide PDF",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "2",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1A.pdf",
      "format": "PDF",
      "description": "Final classroom material. 37 pages.",
      "byte_length": 614404,
      "published": true,
      "file_id": "1dZ-9wkvlRVIHx5QRB6V_4WFyx-gMOauk",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-classroom-1b",
      "module_id": "m18",
      "session_order": 40,
      "title": "Classroom Part 1B \u2014 Our First Docker Container",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "5",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1B.pptx",
      "format": "PPTX",
      "description": "Final classroom material. 37 slides.",
      "byte_length": 1918269,
      "published": true,
      "file_id": "1EgSLD7CNnzeO_IqCNoFZakiE8QEuDTZN",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-classroom-1b-pdf",
      "module_id": "m18",
      "session_order": 41,
      "title": "Classroom Part 1B \u2014 Slide PDF",
      "kind": "Presentation",
      "category": "PPTs",
      "version": "5",
      "release_label": "Final",
      "download_name": "Module_18_Classroom_Part_1B.pdf",
      "format": "PDF",
      "description": "Final classroom material. 37 pages.",
      "byte_length": 1722724,
      "published": true,
      "file_id": "1Qqh3ZH1_0F3Zos6ha-QzzXAYG4Ioavng",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-1",
      "module_id": "m18",
      "session_order": 50,
      "title": "Hands-on Part 1 \u2014 Web Foundations and Docker Setup",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "1",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_1_Web_Foundations_and_Docker_Setup.pdf",
      "format": "PDF",
      "description": "Final classroom material. 59 pages.",
      "byte_length": 9938831,
      "published": true,
      "file_id": "1QPz99qUI_ehzroByH0YBblXAEngzLBzg",
      "lesson_id": "m18-foundations"
    },
    {
      "id": "m18-hands-2",
      "module_id": "m18",
      "session_order": 60,
      "title": "Hands-on Part 2 \u2014 First Docker Container",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "7",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_2_First_Docker_Container.pdf",
      "format": "PDF",
      "description": "Final classroom material. 18 pages.",
      "byte_length": 3189508,
      "published": true,
      "file_id": "1XExiQLyMOpBlkTiqe1Kq2Km7h5kk-3oY",
      "lesson_id": "m18-containers"
    },
    {
      "id": "m18-hands-3",
      "module_id": "m18",
      "session_order": 70,
      "title": "Hands-on Part 3 \u2014 Custom Images and API",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "19",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_3_Custom_Images_and_API.pdf",
      "format": "PDF",
      "description": "Final classroom material. 80 pages.",
      "byte_length": 12337956,
      "published": true,
      "file_id": "12p4XMbxhk7j6WvoPSOFk5-OgqEXxgCTj",
      "lesson_id": "m18-images-api"
    },
    {
      "id": "m18-hands-4",
      "module_id": "m18",
      "session_order": 80,
      "title": "Hands-on Part 4 \u2014 Campus Task Tracker",
      "kind": "Hands-on",
      "category": "Hands-on",
      "version": "7",
      "release_label": "Final",
      "download_name": "Module_18_Hands_On_Part_4_Campus_Task_Tracker.pdf",
      "format": "PDF",
      "description": "Final classroom material. 55 pages.",
      "byte_length": 5560830,
      "published": true,
      "file_id": "1_r6t93Ij7Ev1b8WfQJnrTDFFrciK35qX",
      "lesson_id": "m18-images-api"
    }
  ],
  "module18_milestones": [
    {
      "id": "m18-part1",
      "module_id": "m18",
      "sequence": 1,
      "title": "Part 1 - Web foundations and Docker setup",
      "kind": "ASSIGNMENT",
      "maximum": 1,
      "pass_score": 0.6,
      "published": true,
      "due_date": "",
      "instructions": "Use Hands-on Part 1 and Classroom Part 1A. Create your own index.html. Compare direct file access with an HTTP server, inspect one browser request, explain the host port, and verify Docker Client, Server and Linux-container readiness. Submit your own HTML/source or a GitHub commit, commands/observations and an HTTP result. Work locally; do not stop unrelated services or change campus/network settings. Explain any blocked setup step honestly and ask faculty for support.",
      "rubric": "Web/HTTP comparison with own evidence 0.4; Docker readiness and interpretation 0.4; reproducible notes 0.2. Faculty awards marks; automatic checks verify submission completeness only.",
      "resource_ids": [
        "m18-hands-1",
        "m18-classroom-1a",
        "m18-classroom-1a-pdf",
        "m18-docker-guide"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "web-http",
            "label": "My evidence compares file access and HTTP and identifies the host port."
          },
          {
            "id": "docker-ready",
            "label": "I included Docker readiness output or clearly documented a setup blocker."
          },
          {
            "id": "own-work",
            "label": "The submitted source, output and explanation are my own work."
          }
        ]
      }
    },
    {
      "id": "m18-part2",
      "module_id": "m18",
      "sequence": 2,
      "title": "Part 2 - First Docker container",
      "kind": "ASSIGNMENT",
      "maximum": 1,
      "pass_score": 0.6,
      "published": true,
      "due_date": "",
      "instructions": "Use Hands-on Part 2 and Classroom Part 1B. Pull nginx:alpine, serve your own Part 1 HTML through a read-only bind mount, publish the guide's loopback host port to container port 80, and inspect the HTTP response, logs, ports and mounts. Demonstrate stop/start and container removal; explain which image and host files remain. Include your exact commands and output, a screenshot/output file or repository commit, and one diagnosed issue. Remove only your named lab container.",
      "rubric": "Correct local container/HTTP/mount evidence 0.5; lifecycle and persistence explanation 0.3; reproducible commands 0.2. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-hands-2",
        "m18-classroom-1b",
        "m18-classroom-1b-pdf"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "http-mount",
            "label": "I included HTTP, port mapping and bind-mount evidence from my own container."
          },
          {
            "id": "lifecycle",
            "label": "I recorded lifecycle commands and explained what remains after removing the lab container."
          },
          {
            "id": "own-work",
            "label": "My commands and observations identify my own local lab."
          }
        ]
      }
    },
    {
      "id": "m18-part3",
      "module_id": "m18",
      "sequence": 3,
      "title": "Part 3 - Custom images and C# API",
      "kind": "ASSIGNMENT",
      "maximum": 2,
      "pass_score": 1.2,
      "published": true,
      "due_date": "",
      "instructions": "Follow the final Hands-on Part 3. Run two independent containers from one image; build your own HTML image; change the source and demonstrate why a COPY-based image needs rebuilding and its container recreating. Build and run the C#/ASP.NET Core API using the guide's compatible SDK/runtime stages. Test /health and /api/tasks and compare the SDK and runtime image roles/sizes without treating the guide's exact size as a required result. Submit Dockerfiles/source or a commit, exact build/run commands, real responses and a diagnosed failure. No withdrawn ZIP pack is required.",
      "rubric": "Custom HTML image and rebuild explanation 0.5; working API/multi-stage build 0.8; endpoint evidence and diagnosis 0.5; reproducibility 0.2. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-hands-3",
        "m18-docker-guide"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "images",
            "label": "I included my Dockerfile/source and custom-image rebuild observations."
          },
          {
            "id": "api-tests",
            "label": "I included my API /health and /api/tasks responses or explained a failing check."
          },
          {
            "id": "runtime",
            "label": "I explained the SDK/build and runtime stages and compared my image results."
          },
          {
            "id": "own-work",
            "label": "My evidence identifies my own build and run."
          }
        ]
      }
    },
    {
      "id": "m18-docker",
      "module_id": "m18",
      "sequence": 4,
      "title": "Part 4 - Connected Campus Task Tracker",
      "kind": "ASSIGNMENT",
      "maximum": 3,
      "pass_score": 1.8,
      "published": true,
      "due_date": "",
      "instructions": "Use final Hands-on Part 4. Manually create a user-defined Docker network and start the C# API with alias api and no published API host port. Serve HTML/JavaScript with Nginx, proxy /api/ and /health to api:8080, and publish only the web service on the guide's loopback host port. Show the webpage, /api/tasks and /health, network membership and port output. Explain Chrome -> Nginx -> API -> JSON -> DOM, why localhost is wrong for the upstream, and what would fail if the API stops. Diagnose one issue using your own evidence. Submit source/configuration or commit plus commands/output. Docker Compose, Angular and Part 5 are not required; do not disrupt another student's containers.",
      "rubric": "Connected application and three response checks 1.2; shared network/proxy/port reasoning 0.8; diagnosis and evidence 0.7; reproducibility 0.3. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-hands-4",
        "m18-hands-3",
        "m18-docker-guide"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": true,
        "checklist": [
          {
            "id": "three-checks",
            "label": "I included webpage, /api/tasks and /health results or clearly documented the failing check."
          },
          {
            "id": "network",
            "label": "I included network membership and web/API port evidence."
          },
          {
            "id": "request-path",
            "label": "I explained the browser, proxy, API alias and request path using my own configuration."
          },
          {
            "id": "own-work",
            "label": "I included my own configuration/commit and a diagnosed issue."
          }
        ]
      }
    },
    {
      "id": "m18-reflection",
      "module_id": "m18",
      "sequence": 5,
      "title": "Docker journey reflection - Parts 1 to 4",
      "kind": "REFLECTION",
      "maximum": 3,
      "pass_score": 2,
      "published": true,
      "due_date": "",
      "instructions": "Reflect on your own Parts 1-4. Compare your first HTML/HTTP experiment with the connected tracker. Explain image versus container, host versus container port, bind mount versus COPY, and browser JavaScript versus server-side proxying using your own examples. Describe one real error, your diagnostic commands, the fix or unresolved blocker, feedback you acted on and one measurable next step. Reference your submitted part/commit/output. Do not copy the guide as your reflection.",
      "rubric": "Accurate concepts grounded in own work 1; evidence-backed diagnosis and learning 1; specific improvement/feedback response 1. Faculty judges understanding; completeness checks do not award marks.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ],
      "submission_requirements": {
        "require_artifact": false,
        "require_command_log": false,
        "checklist": [
          {
            "id": "evidence",
            "label": "I referenced my own submitted part, output or commit."
          },
          {
            "id": "reflection",
            "label": "I explained a real challenge and a specific next improvement in my own words."
          }
        ]
      }
    },
    {
      "id": "m18-practice-quiz",
      "module_id": "m18",
      "sequence": 6,
      "title": "Quiz 1 - Docker Parts 1-4",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-module18-final",
      "quiz_version": "2",
      "practice_pass_percent": 70,
      "instructions": "Answer 30 short questions from Hands-on Parts 1-4. Read commands and Dockerfile snippets. Choose the best answer for each scenario. The portal checks and saves your answers. Reach 21/30 (70%) on this quiz to meet the current practice target. Read the fixes and retry. Earlier attempts stay in your history. Practice scores do not add course marks.",
      "rubric": "Automatic objective feedback. Completion requires at least 70% on this quiz/version; faculty-reviewed course contribution is zero.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ],
      "practice_completion_credit": [
        {
          "quiz_version": "1",
          "pass_percent": 70
        }
      ]
    },
    {
      "id": "m18-pipeline",
      "module_id": "m18",
      "sequence": 7,
      "title": "CI/CD and Kubernetes - explain a release plan",
      "kind": "ASSESSMENT",
      "maximum": 10,
      "pass_score": 6,
      "published": true,
      "due_date": "",
      "instructions": "Use the final CI/CD and Kubernetes Basics PDF and Docker/Compose conceptual guide. For your Part 4 application, submit a one-page release plan: source commit -> restore/build -> behavior tests -> image build -> scan -> publish -> controlled deployment -> health verification -> rollback. Specify a normal and failing test, explain why failed checks block release and distinguish Pod, Deployment and Service. Explain how Compose could simplify the current manual setup at concept level. Label planned steps as planned and observed results as observed. No cloud account, actual Kubernetes cluster, Angular app, withdrawn exercise ZIP or unfinished Part 5 is required. Attach your own plan or link its GitHub commit.",
      "rubric": "Coherent application-specific pipeline and gates 4; normal/failing tests and rollback reasoning 3; correct Kubernetes/Compose roles and honest evidence boundaries 3. Faculty-reviewed marks.",
      "resource_ids": [
        "m18-cicd-guide",
        "m18-docker-guide",
        "m18-hands-4"
      ],
      "submission_requirements": {
        "require_artifact": true,
        "require_command_log": false,
        "checklist": [
          {
            "id": "pipeline",
            "label": "My own plan includes test gates, health verification and rollback."
          },
          {
            "id": "reasoning",
            "label": "I included normal/failing test cases and explained Pod, Deployment and Service."
          },
          {
            "id": "honest",
            "label": "I clearly separated proposed steps from checks I actually ran."
          }
        ]
      }
    },
    {
      "id": "m18-quiz-2",
      "module_id": "m18",
      "sequence": 16,
      "title": "Quiz 2 - Docker in practice",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-2",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Answer 20 practical scenarios. Read the command, output or code. Choose one answer for each question. Submit to save your score and see the fixes. Reach 14/20 to complete this practice checkpoint. You can retry. Practice scores do not add course marks.",
      "rubric": "Automatic answer checking with explanations. Completion requires 70% on this quiz version. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ]
    },
    {
      "id": "m18-quiz-3",
      "module_id": "m18",
      "sequence": 17,
      "title": "Quiz 3 - Docker command results",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-3",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Answer 20 practical scenarios. Read each command and its result. Predict the output, find the fault or choose the next command. Submit to save your score and see the fixes. Reach 14/20 to complete this practice checkpoint. You can retry. Practice scores do not add course marks.",
      "rubric": "Automatic answer checking with explanations. Completion requires 70% on this quiz version. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4",
        "m18-docker-guide"
      ]
    },
    {
      "id": "m18-q4-run-lab",
      "module_id": "m18",
      "sequence": 18,
      "title": "Quiz 4 - Build and run it yourself",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-4",
      "quiz_version": "1",
      "practice_pass_percent": 70,
      "instructions": "Do 10 short tasks on your own laptop, from Hands-on Parts 1 to 5. Run the check command after each task. It looks at your real containers and prints your answer. Type the 8-character answer and save. You can stop after any task and continue later. Pass 7 of the 10 tasks to finish this step.",
      "rubric": "The checker inspects the student's own containers, images and pages. Each answer belongs to one student. Completion requires 7 of 10 tasks. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-1",
        "m18-hands-2",
        "m18-hands-3",
        "m18-hands-4"
      ]
    },
    {
      "id": "m18-q4-run-reflection",
      "module_id": "m18",
      "sequence": 19,
      "title": "Quiz 4 reflection - Break it, see it, fix it",
      "kind": "QUIZ",
      "maximum": 0,
      "pass_score": 0,
      "published": true,
      "due_date": "",
      "quiz_id": "docker-quiz-4-reflection",
      "quiz_version": "1",
      "practice_pass_percent": 85,
      "instructions": "Finish Quiz 4, task 9 first. Try four small experiments on your own app: stop the API, use a wrong port, change the page, and start again. Run the check after each one. Then choose what you saw. Get 7 of the 8 answers right to finish this step.",
      "rubric": "Four checks inspect the student's own running app and four questions ask what they saw. Completion requires 7 of 8. Course-mark contribution is zero.",
      "resource_ids": [
        "m18-hands-4"
      ]
    }
  ],
  "quizzes": [
    {
      "id": "docker-module18-final",
      "version": "2",
      "title": "Quiz 1 - Docker Parts 1-4: commands, images and troubleshooting",
      "pass_percent": 70,
      "questions": [
        {
          "id": "p14-file-http",
          "topic": "Part 1 - File and HTTP",
          "prompt": "Both addresses show the same HTML. Which statement explains the difference?",
          "code": "file:///D:/GU_docker/P1/index.html\nhttp://127.0.0.1:8081/index.html",
          "options": [
            "Both addresses need Nginx to read the file.",
            "The first reads a local file. The second asks a web server over HTTP.",
            "The HTML file itself opens port 8081.",
            "The second address reads the file without a server."
          ],
          "answer": 1,
          "explanation": "A file URL reads storage directly. An HTTP URL contacts a server at an address and port; the server sends the response.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "3-7"
            }
          ]
        },
        {
          "id": "p14-favicon",
          "topic": "Part 1 - Read an HTTP error",
          "prompt": "The page displays correctly. Which conclusion fits these request logs?",
          "code": "GET /index.html 200\nGET /favicon.ico 404",
          "options": [
            "The whole website failed because one request returned 404.",
            "Docker deleted index.html.",
            "The server cannot listen on its port.",
            "The HTML request succeeded. Only the requested icon was not found."
          ],
          "answer": 3,
          "explanation": "Check each requested path. A missing favicon does not make the successful HTML response fail.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "29"
            }
          ]
        },
        {
          "id": "p14-python-bind",
          "topic": "Part 1 - Read a server command",
          "prompt": "You run this from the folder containing index.html. What does the command do?",
          "code": "python -m http.server 8081 --bind 127.0.0.1",
          "options": [
            "Runs Python\u2019s HTTP server on this laptop\u2019s loopback address and port 8081, serving the current folder.",
            "Creates a Docker image named http.server.",
            "Shares every laptop folder with the whole class.",
            "Makes the HTML file choose its own network port."
          ],
          "answer": 0,
          "explanation": "-m runs the http.server module. 8081 selects the port. --bind 127.0.0.1 limits access to this computer. Run it from the intended web folder.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "26-29,32"
            }
          ]
        },
        {
          "id": "p14-daemon",
          "topic": "Part 1 - Diagnose Docker readiness",
          "prompt": "docker version shows Client details, then a Server connection error. What should you check first?",
          "code": "docker version\nClient: ...\nCannot connect to the Docker daemon",
          "options": [
            "Rebuild index.html as a C# project.",
            "Assume Docker is ready because the Client exists.",
            "Check that Docker Desktop\u2019s engine is running and the selected Docker context reaches that engine.",
            "Delete all Docker images to repair the client."
          ],
          "answer": 2,
          "explanation": "The CLI can exist while the engine is unavailable. Check Docker Desktop and the intended context; do not remove unrelated containers or images.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "57-59"
            }
          ]
        },
        {
          "id": "p14-linux",
          "topic": "Part 1 - Check container mode",
          "prompt": "Which result confirms Linux-container mode for the guide\u2019s nginx:alpine image?",
          "code": "docker info --format '{{.OSType}}'",
          "options": [
            "windows",
            "linux",
            "net10.0",
            "8080"
          ],
          "answer": 1,
          "explanation": "linux reports the engine\u2019s container operating-system mode. Check Docker settings and WSL separately; this output alone does not prove the WSL backend setting.",
          "source_refs": [
            {
              "resource_id": "m18-hands-1",
              "printed_pages": "57,59"
            }
          ]
        },
        {
          "id": "p14-pull-tag",
          "topic": "Part 2 - Pull a published image",
          "prompt": "What happens when this command succeeds?",
          "code": "docker pull nginx:alpine",
          "options": [
            "Docker downloads the Nginx image tagged alpine. It does not start a container.",
            "Docker builds our C# API from Program.cs.",
            "Docker starts a container and opens host port 80.",
            "alpine is the name of a running container."
          ],
          "answer": 0,
          "explanation": "nginx is the repository and alpine is its tag. Docker uses Docker Hub when no registry is specified. Pulling stores an image; running creates a container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "62"
            }
          ]
        },
        {
          "id": "p14-run-flags",
          "topic": "Part 2 - Create or restart",
          "prompt": "Which statement correctly explains run, -d and --name in this command?",
          "code": "docker run -d --name m18-html nginx:alpine",
          "options": [
            "run only restarts an existing container; -d deletes its image.",
            "The command publishes port 8080 automatically.",
            "--name renames nginx:alpine in the image registry.",
            "run creates a new container; -d detaches it; --name sets its name. Use start for an existing stopped container."
          ],
          "answer": 3,
          "explanation": "docker run creates a container from an image. docker start restarts an existing stopped container. This example has no -p host-port mapping.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "64,68b"
            }
          ]
        },
        {
          "id": "p14-ps-filter",
          "topic": "Part 2 - Read ps and filter",
          "prompt": "Which containers does this command list?",
          "code": "docker ps -a --filter status=exited",
          "options": [
            "Only running containers, because ps ignores -a.",
            "Every image that has never run.",
            "Containers whose status is exited.",
            "Every container that publishes a port."
          ],
          "answer": 2,
          "explanation": "docker ps lists containers; -a includes all states. --filter limits that set. status=exited selects stopped containers in that state.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "60,65,67"
            }
          ]
        },
        {
          "id": "p14-port-map",
          "topic": "Part 2 - Read a published port",
          "prompt": "Nginx listens on port 80 in the container. Which browser address matches this mapping?",
          "code": "-p 127.0.0.1:8080:80",
          "options": [
            "http://127.0.0.1:8080",
            "http://127.0.0.1:80",
            "http://127.0.0.1:127",
            "http://nginx:alpine"
          ],
          "answer": 0,
          "explanation": "The order is host IP:host port:container port. The browser uses host port 8080. Loopback binding keeps this published endpoint local to the laptop.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "64-66"
            }
          ]
        },
        {
          "id": "p14-bind-readonly",
          "topic": "Part 2 - Read a bind mount",
          "prompt": "Which statement explains this file mount?",
          "code": "--mount type=bind,source=D:\\GU_docker\\P1\\index.html,target=/usr/share/nginx/html/index.html,readonly",
          "options": [
            "Docker moves the original file permanently into the image.",
            "readonly stops the student editing the original Windows file.",
            "The source stays on Windows. Nginx reads it through the mount; the container cannot write through this read-only mount.",
            "Every host file becomes read-only and shared."
          ],
          "answer": 2,
          "explanation": "A bind mount exposes the selected host path. readonly restricts writes through the container mount; it does not make the original host file uneditable.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "64,64a"
            }
          ]
        },
        {
          "id": "p14-lifecycle",
          "topic": "Part 2 - Stop and remove",
          "prompt": "After these commands, what remains from this lab?",
          "code": "docker stop m18-html\ndocker rm m18-html",
          "options": [
            "The stopped m18-html container still exists after rm succeeds.",
            "The nginx:alpine image and the original bind-mounted Windows HTML file remain.",
            "All Nginx images and every HTML file are deleted.",
            "The original web process keeps serving port 8080."
          ],
          "answer": 1,
          "explanation": "stop ends the container process; rm removes that container. Neither command automatically deletes the image or the bind-mounted host file.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "67-68b"
            }
          ]
        },
        {
          "id": "p14-port-conflict",
          "topic": "Part 2 - Fix a host-port conflict",
          "prompt": "Docker reports that host port 8080 is already allocated. Which response is best?",
          "code": "docker run -d --name m18-web-check -p 127.0.0.1:8080:80 nginx:alpine",
          "options": [
            "Stop every process on the laptop without checking ownership.",
            "Change only the container port to 8082 even though Nginx still listens on 80.",
            "Rebuild the image; the occupied host port will disappear.",
            "Identify the current port owner. Use an available host port, such as 8082, and open that port in the browser."
          ],
          "answer": 3,
          "explanation": "Inspect the listener before changing anything. For an available host port, use 127.0.0.1:8082:80 and browse to port 8082. Check whether a failed run left your named container before retrying.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "printed_pages": "60,64"
            }
          ]
        },
        {
          "id": "p14-html-dockerfile",
          "topic": "Part 3 - Read FROM and COPY",
          "prompt": "What do these Dockerfile instructions do?",
          "code": "FROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html",
          "options": [
            "Start two running containers.",
            "Create a live bind mount to the Windows file.",
            "Start from the Nginx image and copy the build-context HTML file into Nginx\u2019s web path in the new image.",
            "Install the .NET SDK and compile C# source."
          ],
          "answer": 2,
          "explanation": "FROM selects a base image. COPY adds a file during the build. It does not create a live link to the Windows file.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "79"
            }
          ]
        },
        {
          "id": "p14-context",
          "topic": "Part 3 - Read build context and ignore rules",
          "prompt": "Which files can this Docker build use as local COPY sources?",
          "code": "docker build -t m18-api:v1 api\n# api/.dockerignore contains: bin, obj, .git (one pattern per line)",
          "options": [
            "Files in the api build context, subject to its .dockerignore rules. -t sets the resulting image name and tag.",
            "Every file on the Windows disk, regardless of the context.",
            "Only files already in a running container.",
            "Only files in the parent folder; api is the container name."
          ],
          "answer": 0,
          "explanation": "The final argument selects the context. Docker normally reads its Dockerfile there. Ignore rules exclude matching inputs; do not exclude required source files.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "89-89c"
            }
          ]
        },
        {
          "id": "p14-rebuild",
          "topic": "Part 3 - Fix an old copied page",
          "prompt": "You use COPY, with no bind mount. You edit index.html, but the running page still shows old text. What should you do?",
          "code": "COPY index.html /usr/share/nginx/html/index.html",
          "options": [
            "Refresh the browser only; COPY updates the image live.",
            "Run docker logs to replace the HTML inside the image.",
            "Restart the old container without rebuilding; it will read the host source.",
            "Save the file, rebuild the image, recreate your lab web container from it, and check the HTTP response."
          ],
          "answer": 3,
          "explanation": "COPY captures build-time input. A source edit does not change an existing image or container. Check the saved source, rebuilt image and newly created container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "82-82g"
            }
          ]
        },
        {
          "id": "p14-instances",
          "topic": "Part 3 - Run one image twice",
          "prompt": "Both containers must run on this laptop. Why do these host-port choices work?",
          "code": "docker run -d --name web-a -p 127.0.0.1:8080:80 nginx:alpine\ndocker run -d --name web-b -p 127.0.0.1:8082:80 nginx:alpine",
          "options": [
            "The second command replaces the first running container.",
            "The containers are separate instances. Each can listen on its own port 80 because the published host ports differ.",
            "One image can start only one container.",
            "Container ports must always equal the host ports."
          ],
          "answer": 1,
          "explanation": "An image can create multiple containers. Each has its own writable layer and network namespace. The host endpoint must avoid an address/port conflict.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "69-76"
            }
          ]
        },
        {
          "id": "p14-sdk-runtime",
          "topic": "Part 3 - Choose the build image",
          "prompt": "This project targets net10.0. The restore step fails because the SDK is missing. Which change fits the guide?",
          "code": "FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS build\nWORKDIR /src\nCOPY TaskBoard.Api.csproj ./\nRUN dotnet restore",
          "options": [
            "Use mcr.microsoft.com/dotnet/sdk:10.0 for the build stage. Use aspnet:10.0 later to run the published web app.",
            "Replace dotnet restore with a browser refresh.",
            "Use nginx:alpine to compile the C# project.",
            "Rename aspnet to SDK in the stage alias; that installs the tools."
          ],
          "answer": 0,
          "explanation": "The SDK includes build tools. The ASP.NET Core runtime image runs a published web app but lacks the SDK. Choose versions compatible with the project target.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "85d-87a"
            }
          ]
        },
        {
          "id": "p14-workdir",
          "topic": "Part 3 - Follow Dockerfile paths",
          "prompt": "Where does this COPY place the project file inside the build stage?",
          "code": "WORKDIR /src\nCOPY TaskBoard.Api.csproj ./",
          "options": [
            "D:\\src\\TaskBoard.Api.csproj on Windows.",
            "/app/TaskBoard.Api.csproj, because COPY ignores WORKDIR.",
            "/src/TaskBoard.Api.csproj",
            "Inside the Docker registry instead of the image."
          ],
          "answer": 2,
          "explanation": "WORKDIR sets the current directory for later instructions. The relative destination ./ means /src here; it is a Linux path inside the stage.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "87a-87b"
            }
          ]
        },
        {
          "id": "p14-restore-cache",
          "topic": "Part 3 - Understand restore order",
          "prompt": "Why does the guide restore after copying the project file, then copy Program.cs?",
          "code": "COPY TaskBoard.Api.csproj ./\nRUN dotnet restore\nCOPY Program.cs ./",
          "options": [
            "Program.cs is never needed to compile the API.",
            "Restore reads project dependencies. If only Program.cs changes, Docker can often reuse the earlier restore layer.",
            "The project XML becomes the running API process.",
            "This order uploads the image to Docker Hub."
          ],
          "answer": 1,
          "explanation": "Dependency inputs come before application source. A source-only edit can leave the restore layer reusable; dependency changes may invalidate it.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "87b-87d"
            }
          ]
        },
        {
          "id": "p14-publish-output",
          "topic": "Part 3 - Read dotnet publish",
          "prompt": "The restore step already succeeded. What does this build-time command produce?",
          "code": "RUN dotnet publish -c Release -o /out --no-restore",
          "options": [
            "A new running container on Windows port 8080.",
            "An image uploaded to Docker Hub automatically.",
            "Only the original Program.cs file, without compilation.",
            "Release deployment files in /out, including the DLL and supporting files. It skips another restore."
          ],
          "answer": 3,
          "explanation": "-c chooses the configuration; -o chooses the output folder. Keep the published files together. This command prepares app files; Docker image publishing is a separate operation.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "87c-87d"
            }
          ]
        },
        {
          "id": "p14-stages",
          "topic": "Part 3 - Read COPY --from",
          "prompt": "What does the second stage receive from the first stage?",
          "code": "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\n# restore and publish create /out\nFROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime\nWORKDIR /app\nCOPY --from=build /out .",
          "options": [
            "Every SDK tool and all Windows source folders are copied automatically.",
            "The named build stage starts as a second API container.",
            "The published files from /out go into /app. The final stage does not inherit the full SDK stage.",
            "The dot copies the Windows desktop into the image."
          ],
          "answer": 2,
          "explanation": "Each FROM starts a stage. --from=build selects the earlier stage as the source; the destination dot uses /app. The final image uses the runtime base and selected output.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "88-88b"
            }
          ]
        },
        {
          "id": "p14-startup",
          "topic": "Part 3 - Read runtime settings",
          "prompt": "Which statement correctly explains this final-stage configuration?",
          "code": "ENV ASPNETCORE_HTTP_PORTS=8080\nEXPOSE 8080\nUSER $APP_UID\nENTRYPOINT [\"dotnet\", \"TaskBoard.Api.dll\"]",
          "options": [
            "EXPOSE creates a Windows host listener automatically.",
            "The app uses port 8080 and the selected app user; ENTRYPOINT starts the DLL. EXPOSE alone does not publish a Windows port.",
            "ENTRYPOINT runs only during docker build.",
            "USER compiles the project and uploads the image."
          ],
          "answer": 1,
          "explanation": "ENV configures this app\u2019s HTTP port. USER selects the process user. ENTRYPOINT starts dotnet at container runtime. Use -p separately for a host endpoint.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "88a-90a"
            }
          ]
        },
        {
          "id": "p14-target-sdk",
          "topic": "Part 3 - Compare named stages",
          "prompt": "What do these commands let you check?",
          "code": "docker build --target build -t m18-sdk api\ndocker run --rm --entrypoint dotnet m18-sdk --list-sdks",
          "options": [
            "Build the named SDK stage, then list its installed SDKs in a temporary container. --rm removes that container after it exits.",
            "Delete the SDK image after building the runtime image.",
            "Publish the final API image to a registry.",
            "List only the SDKs installed directly on Windows."
          ],
          "answer": 0,
          "explanation": "--target selects a Dockerfile stage. --entrypoint overrides startup for this inspection. Compare it with the runtime image; --rm removes the temporary container, not its image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "printed_pages": "92-92c"
            }
          ]
        },
        {
          "id": "p14-image-publish",
          "topic": "Part 3 - Share an image",
          "prompt": "You own the Docker Hub namespace myteam, have signed in, and may push there. The image exists locally. Which sequence shares it?",
          "code": "Local image: m18-api:v1\nDestination: myteam/task-api:lab1",
          "options": [
            "docker tag alone; the new tag uploads all layers automatically.",
            "dotnet publish -o /out; no Docker push is needed to share the image.",
            "docker pull myteam/task-api:lab1; pull uploads the local image.",
            "docker tag m18-api:v1 myteam/task-api:lab1; then docker push myteam/task-api:lab1"
          ],
          "answer": 3,
          "explanation": "tag gives the local image a registry-ready name. push uploads it to a namespace you can access. Other users can pull it if permitted. dotnet publish prepares app output, not this registry upload.",
          "source_refs": [
            {
              "url": "https://docs.docker.com/learn/content/share-your-image-on-docker-hub/",
              "note": "Requested image-publishing extension to Part 3"
            }
          ]
        },
        {
          "id": "p14-localhost",
          "topic": "Part 4 - Find the right upstream",
          "prompt": "Nginx and the API run in different containers on the same user-defined network. The API has alias api. Which upstream fits?",
          "code": "Nginx container -> API listening on port 8080",
          "options": [
            "http://localhost:8080 inside the Nginx container.",
            "http://api:8080",
            "http://127.0.0.1:8083 using the earlier Windows host mapping.",
            "http://TaskBoard.Api.csproj"
          ],
          "answer": 1,
          "explanation": "localhost inside the web container means that web container. The alias api resolves to the API on their shared network; use its internal listening port.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "28-30,38-40,54"
            }
          ]
        },
        {
          "id": "p14-private-api",
          "topic": "Part 4 - Read network flags",
          "prompt": "Why can Nginx contact this API even though the command has no -p option?",
          "code": "docker run -d --name m18-task-api --network m18-task-net --network-alias api m18-api:v1",
          "options": [
            "Docker automatically publishes every EXPOSE port to Windows.",
            "The browser reads Program.cs directly from the API image.",
            "Nginx joins m18-task-net and connects to api:8080. Container-to-container traffic does not need a published host port.",
            "The alias api creates a public internet DNS record."
          ],
          "answer": 2,
          "explanation": "--network joins the chosen network; --network-alias adds a name on it. The API listens internally on 8080. A host mapping is a separate concern.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "38-42"
            }
          ]
        },
        {
          "id": "p14-proxy-path",
          "topic": "Part 4 - Read Nginx routing",
          "prompt": "With this exact configuration, which upstream path receives GET /api/tasks?",
          "code": "location /api/ {\n    proxy_pass http://api:8080;\n}",
          "options": [
            "http://api:8080/tasks",
            "The Windows file /api/tasks.html.",
            "No request: Nginx only supports static files.",
            "http://api:8080/api/tasks"
          ],
          "answer": 3,
          "explanation": "This proxy_pass has no replacement URI path, so it preserves /api/tasks. Adding a trailing slash here changes URI replacement behavior and can break the API route.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "28-30"
            }
          ]
        },
        {
          "id": "p14-browser-js",
          "topic": "Part 4 - Follow fetch",
          "prompt": "The page opens at http://127.0.0.1:8080. Where does this JavaScript execute, and which URL does it request?",
          "code": "fetch('/api/tasks')",
          "options": [
            "It executes in the browser and requests http://127.0.0.1:8080/api/tasks. Nginx forwards that path to the API.",
            "It executes in the Dockerfile and requests /out.",
            "It executes in the image tag and requests api directly through public DNS.",
            "It executes in Nginx as C# code and reads TaskBoard.Api.csproj."
          ],
          "answer": 0,
          "explanation": "Nginx serves the frontend file; the browser runs its JavaScript. A relative /api/tasks URL uses the page\u2019s origin and follows the configured proxy route.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "14-27,43-46"
            }
          ]
        },
        {
          "id": "p14-bad-gateway",
          "topic": "Part 4 - Diagnose a 502",
          "prompt": "Static HTML opens, but /api/tasks returns 502. The API container stopped. What should you do next?",
          "code": "docker ps -a --filter name=m18-task\ndocker logs m18-task-api\ndocker logs m18-task-web",
          "options": [
            "Treat the working HTML page as proof that the API is healthy.",
            "Change the HTML title; this repairs upstream connectivity.",
            "Read the API failure, fix its cause, restart your API if appropriate, and verify the network alias plus /health and /api/tasks.",
            "Delete every Docker network and image on the laptop."
          ],
          "answer": 2,
          "explanation": "Static serving can work while upstream requests fail. Check status and logs, then the shared network, alias and internal port. Retest the failing endpoints after the fix.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "39-40,51"
            }
          ]
        },
        {
          "id": "p14-verify-paths",
          "topic": "Part 4 - Check the whole application",
          "prompt": "After recreating the web container, / returns the page but /api/tasks returns HTML. Which conclusion and next check fit?",
          "code": "Check separately:\n/\n/health\n/api/tasks",
          "options": [
            "A 200 response proves every route returned the right content.",
            "Static serving works, but the API request did not return the expected JSON. Check the proxy path and inspect each response.",
            "The HTML page proves the API has the correct task data.",
            "All three routes must return identical HTML."
          ],
          "answer": 1,
          "explanation": "Check response content as well as status. Test the page, health route and task-data route separately. A successful page load does not prove correct API routing.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "printed_pages": "43-46,51-54"
            }
          ]
        }
      ]
    },
    {
      "id": "docker-quiz-2",
      "version": "1",
      "title": "Quiz 2 - Docker in practice",
      "pass_percent": 70,
      "questions": [
        {
          "id": "q2-name-conflict",
          "topic": "Container checks",
          "prompt": "Riya sees no containers in docker ps. Her run command still says the name m18-html is already in use. What should she check before changing anything?",
          "code": "docker ps\n# No running containers\ndocker run -d --name m18-html nginx:alpine\n# Conflict: container name is already in use",
          "options": [
            "Use docker ps -a to check for a stopped container with that name.",
            "Pull the image again to release the container name.",
            "Change the published host port; container names only need to differ when ports match.",
            "Delete the image tag; stopped containers do not keep names."
          ],
          "answer": 0,
          "explanation": "A stopped container still keeps its name. docker ps shows running containers by default. Check all containers before reusing or removing your own lab container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "3-4,10,15"
            }
          ]
        },
        {
          "id": "q2-missing-host-file",
          "topic": "File checks",
          "prompt": "Aman gets this error before Nginx starts. Which step addresses the problem shown?",
          "code": "--mount type=bind,source=D:\\GU_docker\\P1\\index.html,target=/usr/share/nginx/html/index.html,readonly\n# invalid mount config: bind source path does not exist",
          "options": [
            "Change container port 80 to 8080.",
            "Run Test-Path on the Windows source path. Find the saved HTML file and correct the source path.",
            "Remove readonly; that option prevents Docker from finding host files.",
            "Create a new index.html only inside the image and leave the missing bind source unchanged."
          ],
          "answer": 1,
          "explanation": "The error names the host source path. Check that exact Windows file first. A port or network change cannot create a missing source file.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "3,8"
            }
          ]
        },
        {
          "id": "q2-wrong-mounted-copy",
          "topic": "File checks",
          "prompt": "Neha edits the file in P2, saves it and checks a fresh HTTP response. The old heading remains. The container inspection shows the mount below. What explains the result?",
          "code": "Edited file: D:\\GU_docker\\P2\\index.html\nActual bind source: D:\\GU_docker\\P1\\index.html\nTarget: /usr/share/nginx/html/index.html",
          "options": [
            "Every bind-mounted HTML edit needs a new image build.",
            "The browser port decides whether Nginx reads P1 or P2.",
            "The container reads the P1 file. Neha edited a different copy in P2.",
            "Restarting this container will automatically change its mount source from P1 to P2."
          ],
          "answer": 2,
          "explanation": "A bind mount points to one source path. Editing another copy does not change that mounted file. Check the source path before changing the application.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "7-9,13"
            }
          ]
        },
        {
          "id": "q2-request-wrong-service",
          "topic": "Request tracing",
          "prompt": "Kabir expects a new request in the Nginx log, but none appears. He sends the request below. Both services are running. What should he correct first?",
          "code": "Python server: 127.0.0.1:8081\nNginx published address: 127.0.0.1:8080\ncurl.exe -i http://127.0.0.1:8081/index.html\ndocker logs --tail 10 m18-html",
          "options": [
            "Restart Nginx; both ports already reach the same service.",
            "Check Docker's image-build output instead of the running container's log.",
            "Use port 80 on Windows because Nginx listens on 80 inside its container.",
            "Send the request to port 8080. The current request goes to Python."
          ],
          "answer": 3,
          "explanation": "The requested host port chooses the service. This request reaches Python on 8081, so Nginx has no matching new request to log.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "12-14"
            }
          ]
        },
        {
          "id": "q2-log-address-evidence",
          "topic": "Reading output",
          "prompt": "A student tests the site on their own laptop and sees 172.17.0.1 in the Nginx log. They claim this proves another student opened the site. Which conclusion fits the evidence?",
          "code": "Published address: 127.0.0.1:8080\nNginx access log source: 172.17.0.1",
          "options": [
            "The log can show an address from Docker networking. It does not prove a request from another physical laptop.",
            "The log proves that everyone on the classroom Wi-Fi can open the site.",
            "A private IP address in a log always identifies a second physical laptop.",
            "Publishing to 127.0.0.1 automatically publishes the same port on every Wi-Fi address too."
          ],
          "answer": 0,
          "explanation": "Docker networking can change the source address Nginx sees. The guide keeps the published port on loopback. Do not claim remote access from this log alone.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "12,14"
            }
          ]
        },
        {
          "id": "q2-dockerfile-extension",
          "topic": "Build checks",
          "prompt": "Meera saved the recipe in Notepad. The build cannot find Dockerfile. Which fix matches the folder listing?",
          "code": "Folder contents:\n  Dockerfile.txt\n  index.html\nCommand: docker build -t campus-web:lab .",
          "options": [
            "Rename index.html to Dockerfile.",
            "Show file extensions and save the recipe as Dockerfile, without .txt. Then run the build again.",
            "Start a stopped container to rename the recipe automatically.",
            "Change the host port to make Docker find the recipe."
          ],
          "answer": 1,
          "explanation": "The default build looks for a file named Dockerfile. Notepad can add .txt. Check the real filename, not just the name Windows displays without extensions.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "24,55"
            }
          ]
        },
        {
          "id": "q2-static-site-recipe",
          "topic": "Choosing a recipe",
          "prompt": "A team only needs to serve an index.html file. It has no C# application. Which Dockerfile fits this job?",
          "options": [
            "Use a .NET SDK image and run dotnet publish even though no C# project exists.",
            "Use a .NET runtime image and run index.html as a DLL.",
            "Use nginx:alpine and copy index.html into /usr/share/nginx/html/index.html.",
            "Use an empty final stage with no web server and no files."
          ],
          "answer": 2,
          "explanation": "A static HTML site needs a web server. Nginx can serve the file directly. This job has no C# code to compile or publish.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "23-25,79"
            }
          ]
        },
        {
          "id": "q2-restore-not-source",
          "topic": "Build checks",
          "prompt": "The build stage has no other source files. Restore succeeds, but publish reports that the application has no entry point. What did the developer leave out?",
          "code": "WORKDIR /src\nCOPY TaskBoard.Api.csproj ./\nRUN dotnet restore\nRUN dotnet publish -c Release -o /out --no-restore\n# Program.cs contains the application's startup code on Windows.",
          "options": [
            "Another restore command, because restore automatically copies Program.cs from Windows.",
            "An EXPOSE instruction, because it supplies the C# startup code.",
            "A Windows SDK installation, even though this build stage already has the SDK.",
            "COPY Program.cs ./ before the publish command."
          ],
          "answer": 3,
          "explanation": "Restore prepares dependencies. It does not bring the C# source into the image. Copy Program.cs into the build stage before compiling and publishing this project.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "44,57-59"
            }
          ]
        },
        {
          "id": "q2-renamed-assembly",
          "topic": "Startup checks",
          "prompt": "A team renames its project to Campus.Api.csproj. It sets no custom assembly name. Publish now creates Campus.Api.dll. Which final-stage change starts that application?",
          "code": "Old startup:\nENTRYPOINT [\"dotnet\", \"TaskBoard.Api.dll\"]\nNew published file:\n/app/Campus.Api.dll",
          "options": [
            "Use ENTRYPOINT [\"dotnet\", \"Campus.Api.dll\"].",
            "Keep the old DLL name and change the browser port.",
            "Run Campus.Api.csproj directly in the runtime container.",
            "Rename the Docker network to Campus.Api.dll."
          ],
          "answer": 0,
          "explanation": "The startup command must name the actual published DLL. A project rename can change that filename. Keep the Dockerfile's project and startup filenames consistent.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "61,79"
            }
          ]
        },
        {
          "id": "q2-stage-name-mismatch",
          "topic": "Build checks",
          "prompt": "A developer changes the first stage name to builder. There is no stage or image named build available. Which edit keeps the copy linked to that first stage?",
          "code": "FROM mcr.microsoft.com/dotnet/sdk:10.0 AS builder\n# This stage publishes the app into /out.\nFROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime\nWORKDIR /app\nCOPY --from=build /out .",
          "options": [
            "Change WORKDIR to /builder and leave --from unchanged.",
            "Change the last line to COPY --from=builder /out .",
            "Use COPY builder/out . without --from to read the first stage.",
            "Rename the final image tag to build; that renames the first stage too."
          ],
          "answer": 1,
          "explanation": "--from must refer to the intended stage name. Here the stage is builder. The old name build no longer points to that stage.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "56,60,62"
            }
          ]
        },
        {
          "id": "q2-shared-layer-size",
          "topic": "Reading output",
          "prompt": "Two tags share several image layers. Each shows 102 MB in Docker's image list. A student says deleting either tag must free exactly 102 MB. What should you explain?",
          "code": "campus-web:first    102 MB\ncampus-web:second   102 MB\n# The images share several layers.",
          "options": [
            "Every tag owns a separate copy of every layer, so the claim is always correct.",
            "The browser port decides how many image bytes Docker can remove.",
            "Shared layers may still serve the other image. Listed image sizes do not directly show the space that deleting one tag will free.",
            "A tag stores the webpage on a different physical laptop."
          ],
          "answer": 2,
          "explanation": "Docker images can share layers. Adding displayed sizes or treating each tag as fully separate can overstate unique disk use. Check actual storage rather than claiming an exact saving.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "35,77"
            }
          ]
        },
        {
          "id": "q2-mapget-contract",
          "topic": "C# API",
          "prompt": "The developer adds the endpoint below, rebuilds and starts the updated API correctly. Which result should GET /health produce?",
          "code": "app.MapGet(\"/health\", () =>\n    Results.Ok(new { status = \"ok\" }));",
          "options": [
            "HTTP 204 with no body because health endpoints cannot return data.",
            "HTTP 200 with the plain string ok and no JSON object.",
            "HTTP 404 because MapGet only handles POST requests.",
            "HTTP 200 with a JSON object whose status value is ok."
          ],
          "answer": 3,
          "explanation": "MapGet connects a GET path to its handler. Results.Ok sends HTTP 200. ASP.NET Core writes this object as JSON.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "48"
            }
          ]
        },
        {
          "id": "q2-check-image-file",
          "topic": "Checking an image",
          "prompt": "Priya wants to check which heading a newly built image contains. She wants no published host port and no long-running web container. Which command checks the file directly?",
          "options": [
            "docker run --rm --entrypoint cat campus-web:check /usr/share/nginx/html/index.html",
            "docker port campus-web:check",
            "docker logs campus-web:check",
            "docker network inspect campus-web:check"
          ],
          "answer": 0,
          "explanation": "This temporary container runs cat instead of Nginx and prints the image's HTML file. It needs no published port. The other commands expect a container or network, not an image tag.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "36"
            }
          ]
        },
        {
          "id": "q2-choose-network",
          "topic": "Choosing a network",
          "prompt": "Your fresh Docker setup lists bridge, host and none. Your web container must find the API by the alias api. Which plan best fits this local lab?",
          "code": "docker network ls\nNAME      DRIVER\nbridge    bridge\nhost      host\nnone      null",
          "options": [
            "Use none for both containers because it gives them a shared private connection.",
            "Create a named bridge network. Join both containers to it and give the API its alias there.",
            "Use host because it always keeps each container's ports separate from the host.",
            "Use the default bridge because it always resolves container aliases automatically, just like a user-defined bridge."
          ],
          "answer": 1,
          "explanation": "bridge is Docker's default private network. A user-defined bridge adds automatic name resolution for the lab containers. host shares the host's network environment where supported. none keeps only loopback, so it cannot connect this web app to its API. Create a named bridge and verify both members.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "13-17,47,51"
            }
          ]
        },
        {
          "id": "q2-task-status-output",
          "topic": "Task board code",
          "prompt": "The API returns the task below. What text does this JavaScript put in the list item?",
          "code": "const task = { id: 2, title: 'Practise SQL joins', isDone: true };\nli.textContent = task.title + ' - ' +\n    (task.isDone ? 'Done' : 'Pending');",
          "options": [
            "Practise SQL joins - Pending",
            "2 - true",
            "Practise SQL joins - Done",
            "TaskBoard.Api.dll - Done"
          ],
          "answer": 2,
          "explanation": "The code reads the title and checks isDone. Its value is true, so the label is Done. The code does not change the task data.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "9,22-23"
            }
          ]
        },
        {
          "id": "q2-json-parser",
          "topic": "Task board code",
          "prompt": "The endpoint returns a valid JSON array of task objects. A developer uses text() below, so tasks holds a string. Which edit gives the loop the task objects it needs?",
          "code": "const res = await fetch('/api/tasks');\nconst tasks = await res.text();\nfor (const task of tasks) {\n  console.log(task.title);\n}",
          "options": [
            "Use JSON.stringify(await res.text()) to get an array of task objects.",
            "Replace res.text() with res.status.",
            "Remove await and loop over the Promise from res.text().",
            "Replace await res.text() with await res.json()."
          ],
          "answer": 3,
          "explanation": "text() returns a string. json() parses the response into JavaScript data. This endpoint returns an array, so the loop can then read each task object's title.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "21-23"
            }
          ]
        },
        {
          "id": "q2-dom-id-mismatch",
          "topic": "Task board checks",
          "prompt": "The page loads and /api/tasks returns the expected JSON. The browser says it cannot call appendChild on null. Which fix addresses the code shown?",
          "code": "HTML: <ul id=\"task-list\"></ul>\nJavaScript: const list = document.querySelector('#tasks');\n// Later: list.appendChild(li);",
          "options": [
            "Make the HTML id and JavaScript selector match, for example use #task-list in querySelector.",
            "Pull nginx:alpine again to rename the HTML element.",
            "Change the API's internal listening port.",
            "Replace the shared Docker network with two separate networks."
          ],
          "answer": 0,
          "explanation": "The selector looks for an element that does not exist. It returns null. Match the selector to the HTML id before appending list items.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "20-23"
            }
          ]
        },
        {
          "id": "q2-static-file-404",
          "topic": "Request tracing",
          "prompt": "The homepage and API work. A new request for /help.html gets 404. The image has no help.html file. Which part of this Nginx configuration explains that response?",
          "code": "location / {\n    try_files $uri $uri/ =404;\n}\nlocation /api/ {\n    proxy_pass http://api:8080;\n}",
          "options": [
            "The API returns every file, so rebuild only the C# project.",
            "The / location checks for a matching file or directory and returns 404 when neither exists.",
            "Nginx sends /help.html to /api/tasks automatically.",
            "Every new browser path creates a file inside the image."
          ],
          "answer": 1,
          "explanation": "The /api/ block handles the API prefix. This static path uses the / block. try_files finds neither the requested file nor directory, so it returns 404.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "28-30"
            }
          ]
        },
        {
          "id": "q2-wrong-data-shape",
          "topic": "Task board checks",
          "prompt": "Both endpoints work, but a developer changes the task loader to /health. It receives the object below. Why does the loop no longer receive a list of tasks?",
          "code": "const res = await fetch('/health');\nconst tasks = await res.json();\n// Response: { \"status\": \"ok\" }\nfor (const task of tasks) { /* show each task */ }",
          "options": [
            "HTTP 200 always means the response contains a task array.",
            "The browser needs a separate container for each JSON field.",
            "The health endpoint returns a status object. Use /api/tasks for the task array.",
            "json() converts every object into an array of task objects."
          ],
          "answer": 2,
          "explanation": "A successful HTTP response can contain a different data shape. The loader needs the task-array endpoint. A health status object does not provide that array.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "48"
            },
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "9,21-23"
            }
          ]
        },
        {
          "id": "q2-web-service-stopped",
          "topic": "Troubleshooting",
          "prompt": "The only service published on host port 8080 is Nginx. Its container has stopped. The API still runs on the private Docker network. Chrome reports connection refused. What does this show?",
          "code": "m18-task-web: Exited\nm18-task-api: Up, no published host port\nBrowser: http://127.0.0.1:8080",
          "options": [
            "The running API automatically takes over Nginx's published port.",
            "Chrome must receive a JSON response because the API is Up.",
            "The browser has reached Nginx and Nginx has returned HTTP 502.",
            "The browser cannot reach the web entry point. Check why the web container stopped."
          ],
          "answer": 3,
          "explanation": "The browser depends on the published web service. With that service stopped, it cannot establish the connection. A running private API does not replace Nginx or return a proxy response.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "15"
            },
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "39-43,47,51"
            }
          ]
        }
      ]
    },
    {
      "id": "docker-quiz-3",
      "version": "1",
      "title": "Quiz 3 - Docker command results",
      "pass_percent": 70,
      "questions": [
        {
          "id": "q3-exit-127",
          "topic": "Read the exit code",
          "prompt": "Farah starts a container, but the site never opens. She collects the output below. What went wrong?",
          "code": "docker run -d --name web-lab nginx:alpine ngnix\ndocker ps -a --filter name=web-lab\n# STATUS: Exited (127)\ndocker logs web-lab\n# /docker-entrypoint.sh: exec: line 47: ngnix: not found",
          "options": [
            "The nginx:alpine image was never downloaded to this laptop.",
            "The command after the image name is misspelt, so the container has no program to run.",
            "Host port 127 is already used by another program.",
            "Nginx started correctly and then crashed because index.html is missing from the image."
          ],
          "answer": 1,
          "explanation": "Text after the image name replaces the default command. ngnix does not exist in the image, so the start-up script stops with code 127, which means command not found. Remove the extra word or spell nginx correctly.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "10,15"
            }
          ]
        },
        {
          "id": "q3-job-finished",
          "topic": "Predict the result",
          "prompt": "You run these commands one after another. What do the last two commands show?",
          "code": "docker run -d --name report alpine echo \"report ready\"\n# wait two seconds\ndocker ps\ndocker logs report",
          "options": [
            "docker ps lists report as Up because -d keeps every container running. docker logs prints: report ready",
            "docker ps does not list report. docker logs fails because the container has stopped.",
            "docker ps lists report as Exited (1). docker logs prints an error.",
            "docker ps does not list report. docker logs still prints: report ready"
          ],
          "answer": 3,
          "explanation": "A container runs only as long as its main process. echo prints one line and ends with code 0, so the container stops. -d does not keep it alive. Its logs stay available until you remove the container.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "10,15"
            }
          ]
        },
        {
          "id": "q3-writable-layer",
          "topic": "Predict the result",
          "prompt": "Imran writes a note inside a container. He restarts it, then later replaces it. What do the two cat commands print?",
          "code": "docker exec notes sh -c \"echo draft > /tmp/note.txt\"\ndocker restart notes\ndocker exec notes cat /tmp/note.txt      # first cat\n\ndocker rm -f notes\ndocker run -d --name notes nginx:alpine\ndocker exec notes cat /tmp/note.txt      # second cat",
          "options": [
            "First: draft. Second: No such file or directory.",
            "First: No such file or directory. Second: draft.",
            "Both print draft because the container name is the same.",
            "Both print No such file or directory because restart clears the container."
          ],
          "answer": 0,
          "explanation": "restart keeps the same container and its writable layer, so the note survives. rm deletes that layer. The new container has the same name but starts fresh from the image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "15-16"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47"
            }
          ]
        },
        {
          "id": "q3-rm-running",
          "topic": "Choose the next command",
          "prompt": "Sana wants to remove her own lab container cleanly. Docker refuses. Which commands should she run next?",
          "code": "docker rm notes\n# Error response from daemon: cannot remove container \"notes\":\n# container is running: stop the container before removing or force remove",
          "options": [
            "docker rmi notes, then docker rm notes",
            "docker restart notes, then docker rm notes",
            "docker stop notes, then docker rm notes",
            "docker pull notes, then docker rm notes"
          ],
          "answer": 2,
          "explanation": "The message gives the reason: the container is still running. Stop it, then remove it. restart leaves it running, and rmi works on images, not containers.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "15-16"
            }
          ]
        },
        {
          "id": "q3-image-in-use",
          "topic": "Read the error",
          "prompt": "No container is running, yet Docker will not delete this image. What is the cleanest fix?",
          "code": "docker ps\n# no rows\ndocker rmi campus-web:lab\n# conflict: unable to delete campus-web:lab (must be forced) -\n# container abe83711e07b is using its referenced image",
          "options": [
            "Restart Docker Desktop. docker ps shows no rows, so nothing on this laptop can be using the image.",
            "Run docker logout, because the image is locked by your account.",
            "Find the stopped container with docker ps -a, remove it if it is yours, then run docker rmi again.",
            "Rebuild the image, because only new images can be deleted."
          ],
          "answer": 2,
          "explanation": "A stopped container still refers to its image, and docker ps hides stopped containers. The error names the container. Check it with docker ps -a before you remove it.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "10,15-16"
            }
          ]
        },
        {
          "id": "q3-restart-old-image",
          "topic": "Predict the result",
          "prompt": "The image campus-web:lab contains Version A. Container campus runs from it. You change the page to Version B and continue as below. What do the two cat commands print?",
          "code": "docker build -t campus-web:lab .\ndocker restart campus\ndocker exec campus cat /usr/share/nginx/html/index.html      # first\ndocker run --rm campus-web:lab cat /usr/share/nginx/html/index.html      # second",
          "options": [
            "First: Version A. Second: Version B.",
            "First: Version B. Second: Version B.",
            "First: Version B. Second: Version A.",
            "First: Version A. Second: Version A."
          ],
          "answer": 0,
          "explanation": "The build moves the campus-web:lab tag to a new image. The existing container keeps the image it was created from, even after a restart. A new container uses the new image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "36"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "52"
            }
          ]
        },
        {
          "id": "q3-env-port",
          "topic": "Diagnose from output",
          "prompt": "The API container is Up, but curl gets no HTTP reply. Which change fixes the request?",
          "code": "docker run -d --name api9 -p 127.0.0.1:8090:8080 -e ASPNETCORE_HTTP_PORTS=9090 m18-api:v1\ndocker logs api9\n# Now listening on: http://0.0.0.0:9090\ncurl.exe -i http://127.0.0.1:8090/health\n# no HTTP reply",
          "options": [
            "Open http://127.0.0.1:9090/health without changing the container.",
            "Run docker restart api9 so that Docker detects the new port.",
            "Rebuild the image with a new tag, because -e only works during docker build.",
            "Recreate it with matching ports, for example -p 127.0.0.1:8090:9090."
          ],
          "answer": 3,
          "explanation": "The log shows the app listening on 9090, but Docker forwards host port 8090 to container port 8080. Nothing listens there. Match the container side of -p to the real listening port. Port 9090 is not published on Windows.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "63-64"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "65"
            }
          ]
        },
        {
          "id": "q3-who-can-reach",
          "topic": "Read the PORTS column",
          "prompt": "Both containers run on your laptop. A classmate on the same Wi-Fi wants to open one of them. Your firewall allows the connection. Which one can they reach?",
          "code": "docker ps\nNAMES   PORTS\nweb-a   127.0.0.1:8081->80/tcp\nweb-b   0.0.0.0:8082->80/tcp",
          "options": [
            "Only web-a, at http://127.0.0.1:8081 on their own laptop",
            "Only web-b, at your laptop's IP address and port 8082",
            "Both, because each container listens on port 80",
            "Neither, because Docker can never publish a port outside your laptop"
          ],
          "answer": 1,
          "explanation": "127.0.0.1 accepts connections only from your own laptop. 0.0.0.0 means every network address of the laptop, so other devices can try port 8082. Use 127.0.0.1 in labs unless you want to share.",
          "source_refs": [
            {
              "resource_id": "m18-hands-2",
              "pdf_pages": "8,12"
            }
          ]
        },
        {
          "id": "q3-wrong-context",
          "topic": "Fix the build",
          "prompt": "You are in the Campus_Tracker folder. index.html, nginx.conf and Dockerfile are all inside simple-web. Which command fixes this build?",
          "code": "docker build -t campus-web:lab -f simple-web/Dockerfile .\n# > COPY index.html /usr/share/nginx/html/index.html\n# ERROR: \"/index.html\": not found",
          "options": [
            "docker build -t campus-web:lab -f simple-web/index.html .",
            "docker pull campus-web:lab",
            "docker build --no-cache -t campus-web:lab -f simple-web/Dockerfile .",
            "docker build -t campus-web:lab ./simple-web"
          ],
          "answer": 3,
          "explanation": "The last argument is the build context. With a dot, Docker looks for index.html in Campus_Tracker. Pass ./simple-web so that COPY can find the files. Docker then finds the Dockerfile there too.",
          "source_refs": [
            {
              "resource_id": "m18-hands-3",
              "pdf_pages": "24,55"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "12"
            }
          ]
        },
        {
          "id": "q3-bad-address",
          "topic": "Diagnose from output",
          "prompt": "The API runs on m18-task-net with the alias api. A test from task-web fails. Which command solves the problem without recreating a container?",
          "code": "docker exec task-web wget -qO- http://api:8080/health\n# wget: bad address 'api:8080'\ndocker network inspect m18-task-net\n# Containers: task-api only",
          "options": [
            "docker network create m18-task-net",
            "docker network connect m18-task-net task-web",
            "docker restart task-api",
            "docker port task-api 8080"
          ],
          "answer": 1,
          "explanation": "bad address means the name api could not be resolved. The inspect output shows that task-web is not on the network. Connect it, then repeat the same wget. It should return the status ok JSON.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "13-17,47"
            }
          ]
        },
        {
          "id": "q3-web-alone",
          "topic": "Read the logs",
          "prompt": "Dev starts only the web image from the task tracker. No API container is running. The web container stops within a second. What does the log show?",
          "code": "docker run -d --name web-only -p 127.0.0.1:8083:80 m18-simple-web:v1\ndocker ps -a --filter name=web-only\n# STATUS: Exited (1)\ndocker logs web-only\n# [emerg] host not found in upstream \"api\" in /etc/nginx/conf.d/default.conf:3",
          "options": [
            "Nginx cannot resolve the name api at start-up, so it exits. Run web on a network where api exists.",
            "Port 8083 is busy, so Nginx exits. Choose another host port.",
            "The image has no nginx.conf file, so Nginx exits. Add the file and rebuild the web image.",
            "The API returned an error page, so Nginx exits. Read the API logs."
          ],
          "answer": 0,
          "explanation": "Nginx looks up the name in proxy_pass when it starts. Without a container called api on the same network, the lookup fails and Nginx stops. This is different from a 502, where Nginx runs but cannot get a reply.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "28-30,42"
            }
          ]
        },
        {
          "id": "q3-yaml-nesting",
          "topic": "Fix the YAML",
          "prompt": "Compose rejects this file. Which edit fixes it?",
          "code": "services:\n  api:\n    image: m18-api:v1\n    web:\n      image: nginx:alpine\n\ndocker compose config --quiet\n# validating compose.yaml: services.api.web ...",
          "options": [
            "Move image: m18-api:v1 two spaces to the left so that it lines up with api.",
            "Replace the spaces before web with one tab.",
            "Move web two spaces to the left so that it lines up with api.",
            "Delete the services line so that api and web become top-level keys."
          ],
          "answer": 2,
          "explanation": "The message points to services.api.web, so Compose reads web as a setting of api. Services sit at the same level under services. YAML does not allow tabs for indentation.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "10"
            }
          ]
        },
        {
          "id": "q3-missing-image",
          "topic": "Compose on another PC",
          "prompt": "Maya sends Arun only her compose.yaml. It uses her local image and has no build setting for api. Arun runs it on his PC. What should happen next?",
          "code": "services:\n  api:\n    image: m18-api:v1\n\ndocker compose up -d\n# pull access denied for m18-api, repository does not exist\n# or may require 'docker login'",
          "options": [
            "Arun needs the image itself: build it from Maya's API source, or pull it from a registry she pushed it to.",
            "Arun should run docker compose restart, because the first pull often fails.",
            "Arun should add a ports entry for api, because Compose cannot pull an image for a service without one.",
            "Arun should rename the service to m18-api, because service and image names must match."
          ],
          "answer": 0,
          "explanation": "compose.yaml stores the image name, not the image. Compose does not find m18-api:v1 on Arun's PC, so it tries Docker Hub, where that image is not available. He needs the source or a shared image.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "3-4,20"
            }
          ]
        },
        {
          "id": "q3-project-name",
          "topic": "Read the output",
          "prompt": "You started the app a minute ago and Chrome shows the tasks. In the same folder, the second command lists nothing. Why?",
          "code": "cd D:\\GU_docker\\Campus_Tracker\ndocker compose -p m18-bridge up -d\ndocker compose ps\n# NAME   IMAGE   COMMAND   SERVICE   CREATED   STATUS   PORTS\n# (no rows)",
          "options": [
            "The containers have stopped. docker compose ps always lists the running services of every project.",
            "docker compose ps works only after docker compose down.",
            "Without -p, Compose looks for a project named after the folder. Use docker compose -p m18-bridge ps.",
            "compose.yaml needs a ports entry for api before ps can list the services."
          ],
          "answer": 2,
          "explanation": "The project name selects which containers Compose manages. The app belongs to m18-bridge, but the second command uses the default name from the folder. docker compose ls shows the projects that exist.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "22,28"
            }
          ]
        },
        {
          "id": "q3-restart-port",
          "topic": "Predict the result",
          "prompt": "web is published on host port 8080. You edit compose.yaml to use 127.0.0.1:8085:80, save it and run these commands. What does the last command print?",
          "code": "docker compose -p m18-bridge restart web\ndocker compose -p m18-bridge port web 80",
          "options": [
            "127.0.0.1:8085",
            "127.0.0.1:80",
            "Both 127.0.0.1:8080 and 127.0.0.1:8085",
            "127.0.0.1:8080"
          ],
          "answer": 3,
          "explanation": "restart stops and starts the existing container. It does not apply changes from compose.yaml, so the old port stays. Run docker compose -p m18-bridge up -d to apply the new mapping.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47,53"
            }
          ]
        },
        {
          "id": "q3-up-recreates",
          "topic": "Predict the result",
          "prompt": "Both services are running. You change only the host port of web in compose.yaml. Then you run up again. Which container IDs change?",
          "code": "docker compose -p m18-bridge ps -q api     # 7ca6af832e5e\ndocker compose -p m18-bridge ps -q web     # fc10a6435787\n# change only the web port, then save\ndocker compose -p m18-bridge up -d --no-build\n# compare both IDs again",
          "options": [
            "Both IDs change, because up always replaces every container.",
            "Only the web ID changes.",
            "Neither ID changes, because --no-build keeps the old containers.",
            "Only the api ID changes, because api starts before web."
          ],
          "answer": 1,
          "explanation": "up compares the file with the running containers. web has a new setting, so Compose recreates it. api is unchanged, so its container stays. --no-build only stops Compose from building images.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "69-70"
            }
          ]
        },
        {
          "id": "q3-up-but-no-reply",
          "topic": "Diagnose from output",
          "prompt": "Both containers show Up, but the page does not open on port 8085. Study the three results. Where is the fault?",
          "code": "docker compose -p m18-test ps\n# web   Up   80/tcp, 127.0.0.1:8085->81/tcp\ncurl.exe -i http://127.0.0.1:8085/health\n# curl: (52) Empty reply from server\ndocker compose -p m18-test exec web wget -qO- http://api:8080/health\n# {\"status\":\"ok\"}",
          "options": [
            "In the API. It is not ready to answer requests.",
            "In the project network. The web container cannot reach the api container.",
            "In the published port. It forwards to 81, but Nginx listens on 80.",
            "In the browser. It must use port 81 instead of 8085."
          ],
          "answer": 2,
          "explanation": "The wget result proves that the API and the network work. The PORTS column shows 8085 going to 81, where nothing listens. Change the mapping to 8085:80 and run up again. Up only means that the process is running.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "61,65-70"
            }
          ]
        },
        {
          "id": "q3-exec-stopped",
          "topic": "Choose the next command",
          "prompt": "Ravi stopped the project before lunch. Now he wants to list the files in web. He wants to keep the same containers. What should he run first?",
          "code": "docker compose -p m18-bridge exec web ls /usr/share/nginx/html\n# service \"web\" is not running\ndocker compose -p m18-bridge ps -a\n# api   Exited (0)\n# web   Exited (0)",
          "options": [
            "docker compose -p m18-bridge start",
            "docker compose -p m18-bridge down",
            "docker compose -p m18-bridge logs web",
            "docker compose -p m18-bridge config"
          ],
          "answer": 0,
          "explanation": "exec needs a running container. Both containers still exist, so start brings the same ones back. down would remove them, and logs or config would not start anything.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47,51"
            }
          ]
        },
        {
          "id": "q3-who-sent-404",
          "topic": "Trace the 404",
          "prompt": "A tester gets a 404 through Nginx and then tests the API directly. /api/tasks works on both routes. What do these results show?",
          "code": "curl.exe -i http://127.0.0.1:8080/api/task\n# HTTP/1.1 404 Not Found\n# Server: nginx\n# Content-Length: 0\ndocker compose -p m18-bridge exec web wget -qO- http://api:8080/api/task\n# wget: server returned error: HTTP/1.1 404 Not Found",
          "options": [
            "Nginx blocks the request before it reaches the API, because the Server header says nginx.",
            "The API container has stopped, so Nginx returns 404 in its place.",
            "index.html is missing from the web image, so every path returns 404.",
            "Nginx forwards the request, but the API has no /api/task route. Use /api/tasks."
          ],
          "answer": 3,
          "explanation": "The direct test skips the Nginx proxy and still gets 404, so the API itself does not know this path. The Server header names Nginx because the reply passes through it. A stopped API would not give this 404.",
          "source_refs": [
            {
              "resource_id": "m18-hands-4",
              "pdf_pages": "28-30"
            },
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "38-41"
            }
          ]
        },
        {
          "id": "q3-down-one-project",
          "topic": "Predict the result",
          "prompt": "Two Compose projects are running: m18-bridge on 8080 and m18-bridge-bad on 8085. You run the first command below. What do the next two commands show?",
          "code": "docker compose -p m18-bridge-bad -f compose.bad.yaml down\ndocker compose ls -a\ndocker image ls",
          "options": [
            "No projects are listed, because both projects use the same images. The images are still there.",
            "Only m18-bridge is listed as a project. The images used by both projects are still there.",
            "m18-bridge-bad is listed as exited(2). The images are still there.",
            "Only m18-bridge is listed as a project. The images used by m18-bridge-bad are gone."
          ],
          "answer": 1,
          "explanation": "down removes the containers and default network of the selected project only. The other project keeps running. Images stay unless you ask Compose to remove them.",
          "source_refs": [
            {
              "resource_id": "m18-hands-5",
              "pdf_pages": "47,73-74"
            }
          ]
        }
      ]
    },
    {
      "id": "docker-quiz-4",
      "version": "1",
      "title": "Quiz 4 - Build and run it yourself",
      "pass_percent": 70,
      "lab": true,
      "intro": "Do 10 short tasks on your own laptop, from Hands-on Parts 1 to 5. After each task, run its check command. It looks at your real containers and prints an 8-character answer. Type that answer here. No screenshots or paragraphs are needed.",
      "setup": [
        "Finish Hands-on Parts 1 to 5 first. Open Docker Desktop and Windows PowerShell.",
        "Get the app files for tasks 5 to 10. Run the commands below. They make the folder D:\\GU_docker\\Q4 and put api and simple-web inside it. If you have no D: drive, use C: in the first two commands.",
        "Work only inside Q4. Names in this quiz start with q4-, so your earlier containers stay safe."
      ],
      "starter": {
        "url": "https://vipulshahi-ai.github.io/hcl-training-portal/labs/q4-files.zip",
        "command": "New-Item -ItemType Directory -Force D:\\GU_docker\\Q4\ncd D:\\GU_docker\\Q4\nInvoke-WebRequest -UseBasicParsing https://vipulshahi-ai.github.io/hcl-training-portal/labs/q4-files.zip -OutFile q4-files.zip\nExpand-Archive q4-files.zip -DestinationPath .",
        "note": "You need api\\Program.cs from this ZIP for task 5. Tasks 6 to 10 use the image you build in task 5. If Q4 already has your own api and simple-web folders, skip this."
      },
      "questions": [
        {
          "id": "q4-serve",
          "topic": "Part 1 \u00b7 Web server",
          "kind": "CHECK",
          "check": "1",
          "prompt": "Serve your own page with Python",
          "steps": [
            "Create D:\\GU_docker\\Q4\\site\\index.html. Put {{CODE}} inside an h1 heading.",
            "From the site folder, start the Python web server on port 8081.",
            "Leave it running. Run the check in a second PowerShell window.",
            "After the check passes, stop the server with Ctrl+C."
          ],
          "code": "",
          "help": "Hands-on Part 1, page 26",
          "options": [],
          "explanation": "The browser and the checker both send an HTTP request to port 8081. The file reaches them only while your server runs."
        },
        {
          "id": "q4-mount",
          "topic": "Part 2 \u00b7 Bind mount",
          "kind": "CHECK",
          "check": "2",
          "prompt": "Show the same page from an Nginx container",
          "steps": [
            "Run a container named q4-mount from nginx:alpine, in the background.",
            "Mount your site\\index.html read-only at /usr/share/nginx/html/index.html.",
            "Publish it on 127.0.0.1:8091. Nginx listens on port 80."
          ],
          "code": "",
          "help": "Hands-on Part 2, page 64",
          "options": [],
          "explanation": "The mount connects your Windows file to the container. -p connects Windows port 8091 to container port 80."
        },
        {
          "id": "q4-lifecycle",
          "topic": "Part 2 \u00b7 Container lifecycle",
          "kind": "CHECK",
          "check": "3",
          "prompt": "Edit the page, then stop and start the container",
          "steps": [
            "Open site\\index.html in Notepad. Change the heading text to: {{CODE}} edited",
            "Stop q4-mount. Then start the same container again. Do not remove it.",
            "Open http://127.0.0.1:8091 and see your edit."
          ],
          "code": "",
          "help": "Hands-on Part 2, pages 65 and 67",
          "options": [],
          "explanation": "A bind mount reads the file from Windows, so an edit needs no build. Stop and start keep the same container."
        },
        {
          "id": "q4-html-image",
          "topic": "Part 3 \u00b7 Your own image",
          "kind": "CHECK",
          "check": "4",
          "prompt": "Build two versions of an HTML image",
          "steps": [
            "Make a new folder Q4\\html with an index.html and a Dockerfile. Start from nginx:alpine and COPY your page.",
            "Put {{CODE}} v1 in the heading. Build the image q4-html:v1.",
            "Change the heading to {{CODE}} v2. Build the image q4-html:v2.",
            "Keep both images."
          ],
          "code": "",
          "help": "Hands-on Part 3, pages 80 to 82",
          "options": [],
          "explanation": "COPY stores the page inside the image at build time. The old image keeps the old page."
        },
        {
          "id": "q4-api-code",
          "topic": "Part 3 \u00b7 C# code",
          "kind": "CHECK",
          "check": "5",
          "prompt": "Add a task and a new endpoint to the C# API",
          "steps": [
            "Edit Q4\\api\\Program.cs. Keep the three old tasks. Add task 4 with the exact title {{CODE}}. Choose true or false for it.",
            "Add a GET endpoint /api/summary. It must return total, done and pending as numbers, counted from the tasks array.",
            "Build the image q4-api:v1 from the api folder."
          ],
          "code": "{\"total\":4,\"done\":2,\"pending\":2}",
          "help": "Hands-on Part 3, pages 85a, 85b and 89b",
          "options": [],
          "explanation": "The checker starts your image, reads /api/tasks and compares it with /api/summary."
        },
        {
          "id": "q4-stages",
          "topic": "Part 3 \u00b7 Build stages",
          "kind": "CHECK",
          "check": "6",
          "prompt": "Build the SDK stage and compare it with your API image",
          "steps": [
            "Use the same api folder and Dockerfile. Build only the build stage as q4-sdk:v1.",
            "Keep q4-api:v1 from the last task.",
            "List both images and compare their sizes."
          ],
          "code": "",
          "help": "Hands-on Part 3, pages 92 and 92b",
          "options": [],
          "explanation": "--target build stops at the SDK stage. The final image has only the runtime and your published files, so it is smaller."
        },
        {
          "id": "q4-network",
          "topic": "Part 4 \u00b7 Docker network",
          "kind": "CHECK",
          "check": "7",
          "prompt": "Run your API on a private network",
          "steps": [
            "Create a network named q4-net.",
            "Run a container named q4-task-api from q4-api:v1 on q4-net. Give it the network alias api.",
            "Do not publish any Windows port for it."
          ],
          "code": "",
          "help": "Hands-on Part 4, pages 29 and 30",
          "options": [],
          "explanation": "Containers on the same network reach the API at http://api:8080. They do not need a Windows port."
        },
        {
          "id": "q4-proxy",
          "topic": "Part 4 \u00b7 Nginx and the API",
          "kind": "CHECK",
          "check": "8",
          "prompt": "Connect your web page to your API",
          "steps": [
            "In Q4\\simple-web\\index.html, change the h1 heading to {{CODE}}. Keep the JavaScript.",
            "Build the image q4-web:v1 from simple-web.",
            "Run a container named q4-task-web from it on q4-net. Publish it on 127.0.0.1:8092.",
            "Open the page. You should see your heading and four tasks."
          ],
          "code": "",
          "help": "Hands-on Part 4, pages 28 and 33",
          "options": [],
          "explanation": "Nginx serves the page and forwards /api/ to api:8080. The browser uses only port 8092."
        },
        {
          "id": "q4-compose",
          "topic": "Part 5 \u00b7 Docker Compose",
          "kind": "CHECK",
          "check": "9",
          "prompt": "Start the same app with one Compose file",
          "steps": [
            "Write Q4\\compose.yaml with two services: api and web.",
            "api uses the image q4-api:v1. web builds ./simple-web, uses the image name q4-web:v1 and starts after api.",
            "Publish only web, on 127.0.0.1:8093.",
            "Start it with the project name q4-app: docker compose -p q4-app up -d"
          ],
          "code": "",
          "help": "Hands-on Part 5, the complete compose.yaml page and Steps 8 to 9",
          "options": [],
          "explanation": "Compose creates the network and both containers from one file. The service name api replaces the network alias."
        },
        {
          "id": "q4-repair",
          "topic": "Part 5 \u00b7 Find the faults",
          "kind": "CHECK",
          "check": "10",
          "prompt": "Repair a broken Compose file",
          "steps": [
            "Make a new folder Q4\\fix. Save the file below in it as compose.yaml.",
            "Start it with the project name q4-fix. Read each error and the web logs.",
            "It has three faults. Fix them all, then run up -d again. Do not change nginx.conf or any image.",
            "The app must work on 127.0.0.1:8094."
          ],
          "code": "services:\n  backend:\n    image: q4-api:v2\n  web:\n    image: q4-web:v1\n    ports:\n      - \"127.0.0.1:8094:8080\"\n    depends_on:\n      - backend",
          "help": "Hands-on Part 5, Steps 21 to 27",
          "options": [],
          "explanation": "The image tag v2 does not exist. Nginx looks for a service named api, not backend. Nginx listens on port 80, not 8080."
        }
      ]
    },
    {
      "id": "docker-quiz-4-reflection",
      "version": "1",
      "title": "Quiz 4 reflection - Break it, see it, fix it",
      "pass_percent": 85,
      "lab": true,
      "intro": "Try four small experiments on the q4-app project you built in Quiz 4, task 9. After each one, run the check while the app is in that state. Then choose what you saw. No paragraphs are needed.",
      "setup": [
        "Finish Quiz 4, task 9 first. Your page must open at http://127.0.0.1:8093.",
        "Work in D:\\GU_docker\\Q4. Use docker compose -p q4-app for every Compose command.",
        "Do the experiments in order."
      ],
      "questions": [
        {
          "id": "r4-stop",
          "topic": "Experiment 1 \u00b7 Stop the API",
          "kind": "CHECK",
          "check": "r1",
          "prompt": "Stop only the api service",
          "steps": [
            "Stop the api service. Leave web running.",
            "Refresh the page in Chrome and look at the task list.",
            "Run the check while api is stopped. It can take a minute.",
            "Then start api again. If the tasks do not return, restart web."
          ],
          "code": "",
          "help": "Hands-on Part 5, Steps 16 and 17",
          "options": [],
          "explanation": "Nginx and the API are separate containers. One can fail while the other works."
        },
        {
          "id": "r4-stop-why",
          "topic": "Experiment 1 \u00b7 What you saw",
          "prompt": "What did Chrome show while api was stopped?",
          "code": "",
          "options": [
            "Nothing opened. The browser could not connect.",
            "The heading loaded, but the tasks did not.",
            "The heading and all four tasks loaded as usual.",
            "The default Nginx welcome page opened."
          ],
          "answer": 1,
          "explanation": "Nginx still sent index.html. Its request to api:8080 failed, so the page showed an error in place of the tasks."
        },
        {
          "id": "r4-port",
          "topic": "Experiment 2 \u00b7 Use a wrong port",
          "kind": "CHECK",
          "check": "r2",
          "prompt": "Point port 8093 at the wrong container port",
          "steps": [
            "In Q4\\compose.yaml, change the web port from 8093:80 to 8093:81. Run up -d.",
            "Open the page. Look at docker compose -p q4-app ps -a too.",
            "Run the check while the port is wrong.",
            "Change 81 back to 80. Run up -d again."
          ],
          "code": "",
          "help": "Hands-on Part 5, Steps 21 to 27",
          "options": [],
          "explanation": "Compose recreates only the service whose settings changed. Here that is web."
        },
        {
          "id": "r4-port-why",
          "topic": "Experiment 2 \u00b7 What you saw",
          "prompt": "The page failed. What did docker compose ps -a show for web?",
          "code": "",
          "options": [
            "Exited, because Nginx crashed on the wrong port.",
            "Created, because Compose refused to start it.",
            "web was missing from the list.",
            "Up. The container ran, but nothing listened on port 81."
          ],
          "answer": 3,
          "explanation": "Up means the main process runs. It does not prove that the port mapping is right. Always test the page too."
        },
        {
          "id": "r4-build",
          "topic": "Experiment 3 \u00b7 Change the page",
          "kind": "CHECK",
          "check": "r3",
          "prompt": "Change the heading and make it appear",
          "steps": [
            "In simple-web\\index.html, change the heading to: {{CODE}} new",
            "Run up -d without any other option. Refresh with Ctrl+F5 and look at the heading.",
            "Now find the option that makes your new heading appear. Run it.",
            "Run the check when the page shows the new heading."
          ],
          "code": "",
          "help": "Hands-on Part 5, Step 9",
          "options": [],
          "explanation": "up -d --build builds the web image again, then recreates web."
        },
        {
          "id": "r4-build-why",
          "topic": "Experiment 3 \u00b7 What you saw",
          "prompt": "What did the page show after the first up -d, before you used the extra option?",
          "code": "",
          "options": [
            "The old heading. The running image still held the old file.",
            "The new heading. Compose reads index.html from Windows each time.",
            "An error, because the file and the image did not match.",
            "An empty page until the API restarted."
          ],
          "answer": 0,
          "explanation": "COPY stored the old page in the image. Compose does not rebuild an existing image unless you ask."
        },
        {
          "id": "r4-down",
          "topic": "Experiment 4 \u00b7 Start again",
          "kind": "CHECK",
          "check": "r4",
          "prompt": "Remove the whole app and bring it back",
          "steps": [
            "Write down both container IDs: docker compose -p q4-app ps -aq",
            "Remove the project with down. Then start it with up -d.",
            "List the container IDs again and compare them.",
            "Run the check."
          ],
          "code": "",
          "help": "Hands-on Part 5, Steps 19 and 20",
          "options": [],
          "explanation": "down removes the containers and the network. up creates them again from the images."
        },
        {
          "id": "r4-down-why",
          "topic": "Experiment 4 \u00b7 What you saw",
          "prompt": "What was different after down and up -d?",
          "code": "",
          "options": [
            "Nothing. The container IDs stayed the same.",
            "The images were gone, so Docker built them again.",
            "Both container IDs were new. The images and your heading stayed the same.",
            "The page went back to the old heading."
          ],
          "answer": 2,
          "explanation": "Containers are temporary. Your images and source files keep the work."
        }
      ]
    }
  ],
  "short_activities": [
    {
      "id": "docker-web-check",
      "milestone_id": "m18-part1",
      "version": "1",
      "title": "Check web and Docker",
      "steps": [
        "Open Hands-on Part 1. Create your own index.html.",
        "Open the page as a file. Then use an HTTP server.",
        "Check Docker Client, Server and Linux-container mode.",
        "Paste one command and its result. Answer three questions."
      ],
      "commands": [
        "docker version",
        "docker info --format \"{{.OSType}}\""
      ],
      "questions": [
        {
          "id": "web-http",
          "prompt": "What changes when you use an HTTP URL instead of file://?",
          "options": [
            "The browser sends a request to a server.",
            "Docker builds an image.",
            "The browser runs the C# API."
          ],
          "answer": 0,
          "explanation": "HTTP contacts a server. file:// opens a local file.",
          "code": ""
        },
        {
          "id": "web-daemon",
          "prompt": "Docker shows this error. What should you check first?",
          "options": [
            "Rename the HTML file.",
            "Check that Docker is running and the selected context is correct.",
            "Delete every image."
          ],
          "answer": 1,
          "explanation": "Check Docker and its selected context. A client version alone does not show a working server.",
          "code": "Cannot connect to the Docker daemon"
        },
        {
          "id": "web-port",
          "prompt": "Your web server listens on host port 8080. Which URL uses it?",
          "options": [
            "http://127.0.0.1:80",
            "file://8080",
            "http://127.0.0.1:8080"
          ],
          "answer": 2,
          "explanation": "The number after the host selects the server port.",
          "code": ""
        }
      ],
      "require_command_log": true,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Own HTTP/command result 0.4; Docker readiness or clear blocker 0.4; quick-check understanding 0.2."
    },
    {
      "id": "docker-container-check",
      "milestone_id": "m18-part2",
      "version": "1",
      "title": "Run your first container",
      "steps": [
        "Follow Hands-on Part 2. Run Nginx with your own HTML.",
        "Open the page through the guide\u2019s host port.",
        "Check the ports and read-only bind mount.",
        "Stop and start your own lab container.",
        "Paste one command and its result. Answer three questions."
      ],
      "commands": [
        "docker ps",
        "docker ps -a --filter status=exited"
      ],
      "questions": [
        {
          "id": "container-ps",
          "prompt": "What does docker ps show by default?",
          "options": [
            "Running containers.",
            "Every image on the laptop.",
            "Only stopped containers."
          ],
          "answer": 0,
          "explanation": "docker ps lists running containers. Add -a to include other container states.",
          "code": "docker ps"
        },
        {
          "id": "container-filter",
          "prompt": "What does this filter select?",
          "options": [
            "Containers with any open port.",
            "Containers with status exited.",
            "Images that use Nginx."
          ],
          "answer": 1,
          "explanation": "--filter limits the results. status=exited selects stopped containers in that state.",
          "code": "docker ps -a --filter status=exited"
        },
        {
          "id": "container-port",
          "prompt": "Which port should the browser use on this laptop?",
          "options": [
            "80",
            "127",
            "8080"
          ],
          "answer": 2,
          "explanation": "The mapping uses host IP:host port:container port. Open host port 8080.",
          "code": "-p 127.0.0.1:8080:80"
        }
      ],
      "require_command_log": true,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Container and port evidence 0.5; lifecycle result 0.3; quick-check understanding 0.2."
    },
    {
      "id": "docker-image-check",
      "milestone_id": "m18-part3",
      "version": "1",
      "title": "Build images and a C# API",
      "steps": [
        "Follow Hands-on Part 3. Build your own HTML image.",
        "Edit the HTML. Rebuild the image and recreate its container.",
        "Build the C# API with the guide\u2019s SDK and runtime stages.",
        "Check /health and /api/tasks.",
        "Paste one build command or endpoint result. Answer three questions."
      ],
      "commands": [
        "docker images",
        "docker ps"
      ],
      "questions": [
        {
          "id": "image-copy",
          "prompt": "You edit index.html after this build. How do you update the container\u2019s page?",
          "options": [
            "Rebuild the image and recreate the container.",
            "Refresh Chrome only.",
            "Run docker logs only."
          ],
          "answer": 0,
          "explanation": "COPY takes files at build time. Rebuild and recreate to use the changed file.",
          "code": "COPY index.html /usr/share/nginx/html/index.html"
        },
        {
          "id": "image-sdk",
          "prompt": "The runtime stage reports this error. Where should dotnet build run?",
          "options": [
            "Inside Chrome.",
            "In the SDK build stage.",
            "In the Nginx web container."
          ],
          "answer": 1,
          "explanation": "Use the SDK to build. Use a compatible runtime to run the published output.",
          "code": "No .NET SDKs were found."
        },
        {
          "id": "image-host-port",
          "prompt": "The API works inside its container. This mapping uses host port 8082. Which host URL checks health?",
          "options": [
            "http://127.0.0.1:80/health",
            "http://127.0.0.1:8080/health",
            "http://127.0.0.1:8082/health"
          ],
          "answer": 2,
          "explanation": "The host uses port 8082. Docker forwards it to container port 8080.",
          "code": "127.0.0.1:8082->8080/tcp"
        }
      ],
      "require_command_log": true,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Image and rebuild result 0.5; API/build result 0.8; diagnosis 0.5; reproducible command 0.2."
    },
    {
      "id": "docker-network-check",
      "milestone_id": "m18-docker",
      "version": "1",
      "title": "Connect the task tracker",
      "steps": [
        "Follow Hands-on Part 4. Create a shared Docker network.",
        "Start the API with alias api. Keep its host port closed.",
        "Start Nginx on that network. Use api:8080 as the upstream.",
        "Check the webpage, /api/tasks and /health.",
        "Paste one command/result. Add your source file or GitHub link."
      ],
      "commands": [
        "docker ps",
        "docker network ls"
      ],
      "questions": [
        {
          "id": "network-localhost",
          "prompt": "Nginx runs in the web container. Why does this upstream fail to reach the separate API?",
          "options": [
            "localhost points to the web container itself.",
            "Docker blocks all HTTP requests.",
            "The browser must compile C#."
          ],
          "answer": 0,
          "explanation": "Use api:8080 on the shared network. localhost points to the container making the request.",
          "code": "proxy_pass http://localhost:8080;"
        },
        {
          "id": "network-internal",
          "prompt": "The API has no host port mapping. How can Nginx reach it?",
          "options": [
            "Publish every API port to the internet.",
            "Use api:8080 on the shared Docker network.",
            "Read the API source file in Chrome."
          ],
          "answer": 1,
          "explanation": "Containers on the shared network can use the API alias and internal port.",
          "code": ""
        },
        {
          "id": "network-502",
          "prompt": "The HTML loads, but /api/tasks returns 502. What should you check first?",
          "options": [
            "Delete the HTML file.",
            "Change every port at random.",
            "Check API status, logs and the shared network."
          ],
          "answer": 2,
          "explanation": "Static files can load while the upstream API fails. Check the API and its network path first.",
          "code": ""
        }
      ],
      "require_command_log": true,
      "require_artifact": true,
      "next_goal_options": [],
      "course_rubric": "Connected app checks 1.2; network and proxy understanding 0.8; diagnosis 0.7; own source 0.3."
    },
    {
      "id": "docker-reflection-check",
      "milestone_id": "m18-reflection",
      "version": "1",
      "title": "Review common mistakes",
      "steps": [
        "Think about your work in Parts 1\u20134.",
        "Answer three short scenarios.",
        "Choose what you will practise next."
      ],
      "commands": [],
      "questions": [
        {
          "id": "reflection-port",
          "prompt": "Your host port 8080 is busy. What is a safe next step?",
          "options": [
            "Use another free host port, such as 8081.",
            "Stop every student\u2019s container.",
            "Delete Docker."
          ],
          "answer": 0,
          "explanation": "Choose a free host port. Leave unrelated containers and services alone.",
          "code": ""
        },
        {
          "id": "reflection-files",
          "prompt": "You remove your lab container. What happens to the HTML in its bind-mounted host folder?",
          "options": [
            "Docker always deletes it.",
            "The host file stays in its folder.",
            "Docker converts it into C#."
          ],
          "answer": 1,
          "explanation": "The host folder is separate from the container. Removing the container does not remove that host file.",
          "code": ""
        },
        {
          "id": "reflection-evidence",
          "prompt": "Your API check fails. What should you share with your teacher?",
          "options": [
            "Only a copied success screenshot.",
            "A claim that the guide worked.",
            "Your command, real error and the check you tried next."
          ],
          "answer": 2,
          "explanation": "Share the real result. It helps your teacher find the cause and plan the next check.",
          "code": ""
        }
      ],
      "require_command_log": false,
      "require_artifact": false,
      "next_goal_options": [
        "Docker commands and filters",
        "Ports and HTTP requests",
        "Images and build stages",
        "Networks and proxy errors"
      ],
      "course_rubric": "Common-error choice 1; container/files choice 1; honest debugging choice and next goal 1."
    },
    {
      "id": "docker-release-check",
      "milestone_id": "m18-pipeline",
      "version": "1",
      "title": "Check a release plan",
      "steps": [
        "Read the CI/CD and Kubernetes guide.",
        "Use your Part 4 app as the example.",
        "Answer four short scenarios. You do not need a cloud account."
      ],
      "commands": [],
      "questions": [
        {
          "id": "release-gate",
          "prompt": "The image builds, but a behaviour test fails. What should the pipeline do?",
          "options": [
            "Stop the release. Fix the problem and rerun the checks.",
            "Publish because the build passed.",
            "Delete the test log."
          ],
          "answer": 0,
          "explanation": "A failed behaviour test must block release. Build success does not prove correct behaviour.",
          "code": ""
        },
        {
          "id": "release-order",
          "prompt": "Which release order makes sense?",
          "options": [
            "Deploy \u2192 ignore tests \u2192 build.",
            "Build and test \u2192 publish \u2192 deploy \u2192 check health.",
            "Publish \u2192 write source \u2192 skip health checks."
          ],
          "answer": 1,
          "explanation": "Build and test first. Check the deployed app before you accept the release.",
          "code": ""
        },
        {
          "id": "release-rollback",
          "prompt": "A new deployment fails its health check. What should the plan include?",
          "options": [
            "Keep sending traffic to the failed version.",
            "Remove every previous image.",
            "Restore the known working version and investigate."
          ],
          "answer": 2,
          "explanation": "Keep a known working version and a clear rollback step.",
          "code": ""
        },
        {
          "id": "release-service",
          "prompt": "Which Kubernetes object gives stable network access to matching Pods?",
          "options": [
            "Service.",
            "Dockerfile.",
            "Git commit."
          ],
          "answer": 0,
          "explanation": "A Service gives stable access to selected Pods. A Deployment manages replicas and rollout.",
          "code": ""
        }
      ],
      "require_command_log": false,
      "require_artifact": false,
      "next_goal_options": [],
      "course_rubric": "Test-gate decision 3; release order 2; rollback choice 3; Service role 2."
    }
  ]
};

/* Google Apps Script backend. Public entry points: doGet and portalApi only.
 * All other functions end in _ so google.script.run cannot invoke them.
 * Registry/Drive remain private; never return the registry or other students.
 */
var PORTAL_SCHEMA_ = {
  modules: ['id', 'number', 'title', 'tag'],
  lessons: ['id', 'module_id', 'title', 'session_order'],
  practicals: ['id', 'module_id', 'title'],
  students: ['student_id', 'hcl_id', 'name', 'campus', 'training_batch', 'updated_at'],
  attendance: ['attendance_id', 'student_id', 'session_id', 'date', 'status', 'source_status'],
  accounts: ['student_id', 'state', 'identity_verified'],
  resources: ['id', 'module_id', 'lesson_id', 'session_order', 'title', 'kind', 'format', 'version', 'file_id', 'byte_length', 'published'],
  progress: ['student_id', 'resource_id', 'state', 'viewed_at'],
  submissions: ['submission_id', 'student_id', 'practical_id', 'state', 'submitted_at', 'file_id', 'attachment_name'],
  grades: ['grade_id', 'student_id', 'title', 'kind', 'score', 'maximum', 'status', 'submitted_at', 'file_id'],
  sessions: ['session_id', 'student_id', 'role', 'auth_method', 'issued_at', 'expires_at', 'revoked_at'],
  audit: ['event_id', 'actor', 'operation', 'entity_id', 'server_at'],
  settings: ['key', 'value'],
};
var PORTAL_FOLDERS_ = {
  root: '1OSB0DJdfwItdVdsSGS4HO9zcYY8yignR',
  learning: '1qzrHoqgqNSjKkbEg_lmX4hlZrUMrsyXs',
  submissions: '15tLs34fMGtuRUslOWFRmD_Ap0nrXvhDy',
  assessments: '1NBM6_-4GCKP5Cy5VJO3vTflWaZhkpBvl',
  admin: '1uAodvv7tTvBbC023FQJsevKOAk6z1wHy',
};

function setupPortal_() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('DATA_SPREADSHEET_ID')) props.setProperty('DATA_SPREADSHEET_ID','14jE1s3T6GAW3RakxWvdY2nIAL-c4Rykl9PNPXfmLdJk');
  if (!props.getProperty('FACULTY_KEY_HASH')) {
    var key = Utilities.getUuid() + Utilities.getUuid();
    props.setProperties({FACULTY_ACCESS_KEY:key, FACULTY_KEY_HASH:hash_(key)});
  }
  if (!props.getProperty('HCL_ID_ONLY')) props.setProperty('HCL_ID_ONLY','true');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ctx = context_();
    seedResources_(ctx);
    setupJourney_(ctx);
    setupProjects_(ctx);
    attendanceRequestTable_(ctx);
    var result = syncRoster_(ctx);
    SpreadsheetApp.flush();
    console.log(JSON.stringify({registry:ctx.book.getUrl(),drive:DriveApp.getFolderById(PORTAL_FOLDERS_.root).getUrl(),imported:result}));
  } finally {lock.releaseLock();}
}

function doGet(event) {
  var view=event&&event.parameter&&event.parameter.view==='faculty'?'faculty':'login';
  var html=HtmlService.createHtmlOutputFromFile('Portal').getContent().replace('<head>','<head><meta name="portal-start-mode" content="'+view+'">');
  return HtmlService.createHtmlOutput(html).setTitle('HCL Training | Galgotias University')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport','width=device-width, initial-scale=1');
}

function portalApi(request) {
  var locked = false, lock = LockService.getScriptLock(), ctx;
  try {
    // Editor initialization: the Run dropdown excludes private (_) functions.
    // Only the authenticated Google owner may initialize by running portalApi
    // without arguments. Anonymous/other users cannot reach this path.
    if (request === undefined) {
      var active = Session.getActiveUser().getEmail(), owner = Session.getEffectiveUser().getEmail();
      if (!active || active !== owner) fail_(403,'Only the Google owner can initialize the portal.');
      setupPortal_();
      return {ok:true,data:{initialized:true}};
    }
    if (!request || typeof request.path !== 'string' || request.path.length > 250) fail_(400,'Invalid request.');
    if (JSON.stringify(request).length > 3 * 1024 * 1024) fail_(413,'Request is too large.');
    var method = request.method || 'GET';
    if (['GET','POST'].indexOf(method) < 0) fail_(405,'Unsupported method.');
    if (method === 'POST') { locked = lock.tryLock(20000); if (!locked) fail_(503,'The workspace is busy. Please retry.'); }
    ctx = context_();
    var body=request.body||{},token=String(request.token||''), command=request.command_id;
    if (command && method==='POST' && request.path.indexOf('/auth/')!==0 && request.path!=='/admin/attendance/load') {
      if(!/^[a-zA-Z0-9-]{16,100}$/.test(command)) fail_(400,'Invalid save identifier.');
      var session=session_(ctx,token), key='command:'+command, actor=session.role+':'+(session.student_id||session.faculty_id||'faculty'), fingerprint=hash_(request.path+'\n'+JSON.stringify(body)), prior=table_(ctx,'settings').data[key];
      if(prior) {
        if(prior.actor!==actor||prior.fingerprint!==fingerprint) fail_(409,'This save identifier belongs to a different request.');
        if(prior.state==='COMPLETED') return {ok:true,data:prior.result};
        if(prior.state==='REJECTED') fail_(prior.status,prior.detail);
        fail_(409,'The previous save was interrupted. Ask faculty to check its save receipt before submitting again.');
      }
      ctx.command={key:key,value:'save-receipt',actor:actor,path:request.path,fingerprint:fingerprint,state:'PENDING',started_at:now_()};
      put_(ctx,'settings',key,ctx.command);
    }
    var result = route_(ctx, request.path, method, body, token);
    completeCommand_(ctx,result);
    if (method === 'POST') SpreadsheetApp.flush();
    return {ok:true,data:result};
  } catch(e) {
    if(ctx&&ctx.command&&ctx.command.state!=='COMPLETED') {
      try {ctx.command.state=e.status&&e.status<500?'REJECTED':'REVIEW_REQUIRED';ctx.command.status=e.status||503;ctx.command.detail=e.status?e.message:'Interrupted save; check evidence before retrying.';put_(ctx,'settings',ctx.command.key,ctx.command);}catch(receiptError){console.error('Save receipt requires review.');}
    }
    if (!e.status) console.error('Portal request failed: ' + String(e.message).slice(0,300));
    return {ok:false,status:e.status || 503,detail:e.status ? e.message : 'Google storage is temporarily unavailable. Please retry.'};
  } finally {if (locked) lock.releaseLock();}
}
function fail_(status,message) {var e = new Error(message);e.status=status;throw e;}
function hash_(value) {return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(value)).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');}
function now_() {return new Date().toISOString();}
function context_() {
  var id = PropertiesService.getScriptProperties().getProperty('DATA_SPREADSHEET_ID');
  if (!id) fail_(503,'The Google registry has not been initialized.');
  return {book:SpreadsheetApp.openById(id),tables:{}};
}
function table_(ctx,name) {
  if (!PORTAL_SCHEMA_[name]) throw new Error('Unknown table.');
  if (!ctx.tables[name]) {
    var sheet=ctx.book.getSheetByName(name), data={}, rowMap={};
    if (!sheet) throw new Error('Missing registry table.');
    if (sheet.getLastRow()>1) sheet.getRange(2,1,sheet.getLastRow()-1,PORTAL_SCHEMA_[name].length+2).getValues().forEach(function(row,index){
      if (row[0]) {data[String(row[0])]=JSON.parse(row[row.length-1]);rowMap[String(row[0])]=index+2;}
    });
    ctx.tables[name]={sheet:sheet,data:data,rows:rowMap};
  }
  return ctx.tables[name];
}
function records_(ctx,name) {return Object.values(table_(ctx,name).data);}
function put_(ctx,name,id,record) {
  var t=table_(ctx,name), json=JSON.stringify(record);
  if (json.length>45000) fail_(400,'Record is too large. Attach a file instead.');
  var row=t.rows[id] || t.sheet.getLastRow()+1;
  var values=[id].concat(PORTAL_SCHEMA_[name].map(function(key){var v=record[key]; return v===undefined||v===null ? '' : typeof v==='string'&&/^[=+@-]/.test(v) ? "'"+v : v;})).concat([json]);
  if(row>t.sheet.getMaxRows()) t.sheet.insertRowsAfter(t.sheet.getMaxRows(),200);
  t.sheet.getRange(row,1,1,values.length).setValues([values]);
  t.rows[id]=row;t.data[id]=record;return record;
}
function audit_(ctx,actor,operation,entity) {
  var id=Utilities.getUuid();
  put_(ctx,'audit',id,{event_id:id,actor:actor,operation:operation,entity_id:entity||'',server_at:now_()});
}
function finishWrite_(ctx,actor,operation,entity,result) {
  // The data row is the save receipt. An audit failure must not report a saved
  // submission as failed and encourage an accidental duplicate resubmission.
  completeCommand_(ctx,result);
  try {audit_(ctx,actor==='faculty'&&ctx.actor?ctx.actor:actor,operation,entity);} catch(e) {console.error('Audit append failed for '+operation);}
  return result;
}
function completeCommand_(ctx,result) {
  if(!ctx.command||ctx.command.state==='COMPLETED') return;
  var receipt=Object.assign({},ctx.command,{state:'COMPLETED',result:result,completed_at:now_()});
  put_(ctx,'settings',receipt.key,receipt);ctx.command=receipt;
}
function session_(ctx,token) {
  var s=table_(ctx,'sessions').data[hash_(token)], props=PropertiesService.getScriptProperties();
  if(!token||!s||s.revoked_at||Date.parse(s.expires_at)<=Date.now()) fail_(401,'Your session has expired. Please sign in again.');
  if(s.role==='student') {
    var a=table_(ctx,'accounts').data[s.student_id];
    if(props.getProperty('HCL_ID_ONLY')!=='true'||!a||['SUSPENDED','ARCHIVED'].indexOf(a.state)>=0) fail_(401,'This account is unavailable.');
  }
  if(s.role==='faculty') {
    if(s.auth_method==='faculty-activation')fail_(403,'Set your new faculty password before opening the dashboard.');
    if(s.faculty_id) {
      var p=facultyProfiles_(ctx).find(function(p){return p.faculty_id===s.faculty_id;}),a=facultyAuthRecord_(s.faculty_id);
      if(!p||p.state!=='ACTIVE'||a.version!==s.credential_version)fail_(401,'Your faculty session has expired. Sign in again.');
      s.faculty_role=p.role;s.name=p.name;s.email=p.email;
    } else if(props.getProperty('FACULTY_LEGACY_DISABLED')==='true')fail_(401,'Use your faculty email and password to sign in.');
  }
  return s;
}
function newSession_(ctx,role,student,mustSetPassword) {
  var token=Utilities.getUuid()+Utilities.getUuid(), stamp=now_(), subject=student ? student.student_id : 'faculty';
  put_(ctx,'sessions',hash_(token),{session_id:Utilities.getUuid(),student_id:student?student.student_id:null,role:role,
    auth_method:student?(mustSetPassword?'hcl-id-only':'hcl-id-password'):'faculty-key',identity_verified:!student,must_set_password:!!mustSetPassword,issued_at:stamp,
    expires_at:new Date(Date.now()+30*60*1000).toISOString(),revoked_at:null});
  return finishWrite_(ctx,subject,'login',role,{access_token:token,role:role,identity_verified:!student,must_set_password:!!mustSetPassword,name:student?student.name:'',hcl_id:student?student.hcl_id:''});
}
function studentOnly_(s) {if(s.role!=='student') fail_(403,'Use a student account for this action.');}
function facultyOnly_(s) {if(s.role!=='faculty') fail_(403,'Faculty access is required.');}
function reportableStudent_(s) {return s.synthetic !== true && s.exclude_from_reports !== true;}
function safeStudent_(s) {return {student_id:s.student_id,hcl_id:s.hcl_id,name:s.name,campus:s.campus,training_batch:s.training_batch};}
function safeResource_(r) {var out={};['id','module_id','title','kind','format','description','byte_length','session_order','version','category','release_label','download_name'].forEach(function(k){out[k]=r[k];});out.view_revision=hash_(r.file_id+':'+(r.version||''));return out;}
// Approved absences are changed in the records. A penalty only lowers the attended count, so the saved marks stay true.
function attendance_(rows,penalty) {
  var eligible=rows.filter(function(r){return r.status!=='EXCLUDED';}), present=eligible.filter(function(r){return r.status==='PRESENT';}).length;
  var absent=eligible.filter(function(r){return r.status==='ABSENT';}).length, unmarked=eligible.length-present-absent;
  var counted=Math.max(0,present-(penalty||0));
  return {present:present,absent:absent,unmarked:unmarked,eligible:eligible.length,penalty:penalty||0,counted:counted,percentage:eligible.length?Math.round(counted/eligible.length*10000)/100:null,
    provisional:unmarked>0,records:rows.map(function(r){return {date:r.date,status:r.status,source_status:r.source_status,session_id:r.session_id,module_id:r.module_id,module_title:r.module_title,faculty_name:r.faculty_name,duration_hours:r.duration_hours};}).sort(function(a,b){return a.date.localeCompare(b.date);})};
}
function metadata_(ctx) {return table_(ctx,'settings').data.roster || {};}
function dashboard_(ctx,s) {
  var id=s.student_id, own=function(r){return r.student_id===id;};
  var submissions=records_(ctx,'submissions').filter(own), meta=metadata_(ctx);
  var accepted={};submissions.forEach(function(r){if(r.state==='ACCEPTED')accepted[r.practical_id]=true;});
  var journey=journeyData_(ctx,id);
  return {student:safeStudent_(table_(ctx,'students').data[id]),attendance:attendance_(records_(ctx,'attendance').filter(own),attendancePenalty_(ctx,id)),attendance_requests:studentAttendanceRequests_(ctx,id),
    modules:records_(ctx,'modules').sort(function(a,b){return Number(a.number)-Number(b.number);}),practicals:records_(ctx,'practicals'),resources:records_(ctx,'resources').filter(function(r){return r.published===true;}).sort(function(a,b){return a.session_order-b.session_order;}).map(safeResource_),
    submissions:submissions.map(safeSubmission_),grades:records_(ctx,'grades').filter(own).map(function(r){var out=Object.assign({},r);delete out.artifact;delete out.file_id;return out;}),
    progress:records_(ctx,'progress').filter(own).map(function(p){var r=table_(ctx,'resources').data[p.resource_id],out=Object.assign({},p);out.current_version=!!r&&p.file_id===r.file_id&&p.resource_version===(r.version||'');delete out.file_id;return out;}),learning:{completed:Object.keys(accepted).length,required:PORTAL_CONTENT_.practicals.length},
    journey:{completed:journey.completed,assigned:journey.assigned,score:journey.score,assessed_maximum:journey.assessed_maximum,assigned_maximum:journey.assigned_maximum,submitted:records_(ctx,'journey_entries').filter(own).length},
    practice_quizzes:publishedQuizzes_(ctx),
    project:projectSummary_(ctx,id),upcoming_tests:[],demo:false,identity_verified:false,storage_mode:'google-sheets-drive',
    source_updated_at:meta.source_modified_at||null,imported_at:meta.roster_imported_at||null};
}
function safeSubmission_(r) {var out=Object.assign({},r);delete out.file_id;delete out.attachment;return out;}
function blob_(file) {return {__blob:true,mime:file.getMimeType(),content:Utilities.base64Encode(file.getBlob().getBytes())};}
function folderChild_(parent,name) {var f=parent.getFoldersByName(name);return f.hasNext()?f.next():parent.createFolder(name);}
function jsonFile_(folder,name,data) {
  var blob=Utilities.newBlob(JSON.stringify(data,null,2),'application/json',name), bytes=blob.getBytes(), file=folder.createFile(blob);
  // Hash the saved bytes. The string overload can replace Unicode punctuation.
  var digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,bytes).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');
  return {file_id:file.getId(),sha256:digest,byte_length:bytes.length,mime:'application/json'};
}
function submit_(ctx,s,b) {
  studentOnly_(s);
  var practical=PORTAL_CONTENT_.practicals.find(function(p){return p.id===b.practical_id;}), explanation=String(b.explanation||'').trim(), repo=String(b.repository_url||'').trim();
  if(!practical||explanation.length<20||explanation.length>10000) fail_(400,'Select a published practical and explain your work in 20–10,000 characters.');
  if(repo&&!/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:[/?#].*)?$/.test(repo)) fail_(400,'Use an HTTPS GitHub repository or commit link.');
  var bytes=null,name=null;
  if(b.file&&b.file.name) {
    try {bytes=Utilities.base64Decode(b.file.content);} catch(e){fail_(400,'The attachment could not be read.');}
    if(bytes.length>2*1024*1024) fail_(413,'Attachments must be 2 MiB or smaller.');
    name=String(b.file.name).replace(/\\/g,'/').split('/').pop().replace(/[\x00-\x1f]/g,'').slice(0,160)||'attachment';
  }
  var id=Utilities.getUuid(), folder=folderChild_(folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions),s.student_id),practical.id),id), attachment=null;
  if(bytes) {var file=folder.createFile(Utilities.newBlob(bytes,'application/octet-stream',name));attachment={file_id:file.getId(),name:name};}
  var stamp=now_(), evidence={submission_id:id,student_id:s.student_id,practical_id:practical.id,explanation:explanation,repository_url:repo,attachment:attachment,submitted_at:stamp,identity_verified:false};
  var artifact=jsonFile_(folder,'submission.json',evidence);
  var row={submission_id:id,student_id:s.student_id,practical_id:practical.id,state:'SUBMITTED',submitted_at:stamp,
    file_id:artifact.file_id,artifact:artifact,attachment:attachment,attachment_name:name,feedback:'',reviewed_at:null,review_history:[],identity_verified:false};
  put_(ctx,'submissions',id,row);
  return finishWrite_(ctx,s.student_id,'submit_practical',id,safeSubmission_(row));
}
function quizDefinitions_() {
  return [{id:'taskboard-foundations',version:'1',title:'TaskBoard foundations (earlier practice)',pass_percent:0,questions:PORTAL_CONTENT_.practice}].concat(PORTAL_CONTENT_.quizzes || []);
}
function publishedQuizzes_(ctx) {
  var milestones=records_(ctx,'milestones').filter(function(m){return m.published===true&&m.kind==='QUIZ';});
  return quizDefinitions_().filter(function(q){return milestones.some(function(m){return m.quiz_id===q.id&&String(m.quiz_version)===String(q.version);});})
    .map(function(q){return {id:q.id,title:q.title,question_count:q.questions.length,pass_percent:q.pass_percent||0,intro:q.intro||''};});
}
function quizDefinition_(id) {
  var quizzes = {}; quizDefinitions_().forEach(function(q){quizzes[q.id]=q;});
  var quiz = quizzes[id || 'taskboard-foundations'];
  if (!quiz) fail_(400,'Select an available practice quiz.');
  return quiz;
}
// Practical (lab) quizzes. The checker in docs/labs/q4.sh prints an answer made
// from the student's code, the check number and the hash of a file inside the
// checker image. Those hashes stay in the LAB_KEYS script property, not in Git.
function labCode_(studentId) {return 'Q4-'+hash_('quiz4:'+studentId).slice(0,6).toUpperCase();}
function labKeys_() {
  var keys=String(PropertiesService.getScriptProperties().getProperty('LAB_KEYS')||'').split(',').map(function(k){return k.trim();}).filter(function(k){return /^[0-9a-f]{64}$/.test(k);});
  if(!keys.length) fail_(503,'This practical quiz is not ready yet. Ask your teacher.');
  return keys;
}
function labSolved_(ctx,studentId,quiz) {
  var solved={};
  records_(ctx,'grades').forEach(function(g){if(g.student_id===studentId&&g.quiz_id===quiz.id&&String(g.quiz_version)===String(quiz.version))(g.solved||[]).forEach(function(id){solved[id]=true;});});
  return quiz.questions.map(function(q){return q.id;}).filter(function(id){return solved[id];});
}
function publicQuiz_(ctx,s,quiz) {
  var out={id:quiz.id,version:quiz.version,title:quiz.title,graded:false,questions:quiz.questions.map(function(q){return {id:q.id,topic:q.topic,prompt:q.prompt,code:q.code,options:q.options};})};
  if(!quiz.lab) return out;
  studentOnly_(s); labKeys_();
  var code=labCode_(s.student_id), own=function(t){return String(t||'').split('{{CODE}}').join(code);};
  out.lab=true;out.student_code=code;out.setup=quiz.setup;out.starter=quiz.starter||null;out.solved=labSolved_(ctx,s.student_id,quiz);
  out.questions.forEach(function(q,i){var full=quiz.questions[i];q.prompt=own(q.prompt);q.code=own(q.code);q.steps=(full.steps||[]).map(own);q.help=full.help||'';q.check=full.check||'';});
  return out;
}
// Students can save after any task. Blank tasks are allowed, and a task passed in
// an earlier save of this quiz version stays passed.
function gradeLab_(ctx,s,quiz,answers) {
  if(!answers||typeof answers!=='object'||Array.isArray(answers)) fail_(400,'Enter at least one answer.');
  var code=labCode_(s.student_id),keys=labKeys_(),earlier=labSolved_(ctx,s.student_id,quiz),given=0;
  var checks=quiz.questions.map(function(q){
    var value=answers[q.id],kept=earlier.indexOf(q.id)>=0,blank=value===undefined||value===null||value==='',correct=false;
    if(!blank) {
      given++;
      if(q.kind==='CHECK') {
        var text=String(value).trim().toLowerCase();
        if(text.length>64) fail_(400,'Type only the 8-character answer from the check command.');
        correct=keys.some(function(k){return hash_(code+':'+q.check+':'+k).slice(0,8)===text;});
      } else {
        if(!Number.isInteger(value)||value<0||value>=q.options.length) fail_(400,'Choose one of the listed answers.');
        correct=value===q.answer;
      }
    }
    var passed=correct||kept;
    return {question_id:q.id,correct:passed,answered:!blank||kept,answer:passed&&q.kind!=='CHECK'?q.answer:-1,
      explanation:passed?q.explanation:blank?'':q.kind==='CHECK'?'This answer does not match your check. Run the check command again and copy the 8 characters after PASSED.':'Not quite. Repeat the experiment and look again.'};
  });
  if(!given) fail_(400,'Enter at least one answer.');
  return checks;
}
function practiceSubmit_(ctx,s,b) {
  studentOnly_(s);
  var quiz=quizDefinition_(b.quiz_id),q=quiz.questions,answers=b.answers;
  if(quiz.id!=='taskboard-foundations'&&!b.quiz_version) fail_(409,'Reload the current quiz before submitting.');
  if(b.quiz_version && String(b.quiz_version)!==quiz.version) fail_(409,'This quiz changed. Reload it before submitting.');
  if(!quiz.lab&&(!answers||Object.keys(answers).length!==q.length||q.some(function(item){return !Number.isInteger(answers[item.id])||answers[item.id]<0||answers[item.id]>=item.options.length;}))) fail_(400,'Answer every practice question.');
  var checks=quiz.lab?gradeLab_(ctx,s,quiz,answers):q.map(function(item){return {question_id:item.id,correct:answers[item.id]===item.answer,answer:item.answer,explanation:item.explanation};});
  var score=checks.filter(function(c){return c.correct;}).length, threshold=quiz.pass_percent||0;
  var result={score:score,maximum:q.length,official:false,checks:checks,submitted_at:now_(),saved:true,quiz_id:quiz.id,quiz_version:quiz.version,pass_percent:threshold,passed:score*100>=q.length*threshold};
  var id=Utilities.getUuid(), folder=folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments),s.student_id),quiz.id);
  result.attempt_id=id;
  var artifact=jsonFile_(folder,id+'.json',{attempt_id:id,student_id:s.student_id,answers:answers,result:result,quiz_snapshot:quiz,grading_method:'SERVER_ANSWER_KEY',identity_verified:false});
  put_(ctx,'grades',id,{grade_id:id,student_id:s.student_id,title:quiz.title,quiz_id:quiz.id,quiz_version:quiz.version,kind:'PRACTICE',score:result.score,maximum:result.maximum,
    status:'PRACTICE_ONLY',pass_percent:threshold,passed:result.passed,grading_method:'SERVER_ANSWER_KEY',submitted_at:result.submitted_at,solved:quiz.lab?checks.filter(function(c){return c.correct;}).map(function(c){return c.question_id;}):undefined,artifact:artifact,file_id:artifact.file_id,identity_verified:false});
  return finishWrite_(ctx,s.student_id,'practice_submission',id,result);
}
function route_(ctx,path,method,b,token) {
  var props=PropertiesService.getScriptProperties(), idOnly=props.getProperty('HCL_ID_ONLY')==='true';
  if(path==='/health'&&method==='GET')return {status:'ok',storage_mode:'google-sheets-drive',demo_available:false,local_faculty_access:true,
    faculty_accounts:true,faculty_legacy_access:props.getProperty('FACULTY_LEGACY_DISABLED')!=='true',
    release:typeof PORTAL_RELEASE_ === 'undefined'?'development':PORTAL_RELEASE_,
    faculty_google_client_id:'',hcl_id_only:idOnly,student_passwords:true,strict_exams_enabled:false};
  if(path==='/auth/hcl/id-login'&&method==='POST') {
    if(!idOnly) fail_(404,'HCL ID-only access is unavailable.');
    var hcl=String(b.hcl_id||'').trim().toUpperCase();
    if(!/^HCLTFP[0-9]+$/.test(hcl))fail_(401,'This HCL ID is not available. Check your ID or contact your instructor.');
    var cache=CacheService.getScriptCache(),bucket='student-login:'+hash_(hcl)+':'+Math.floor(Date.now()/300000),count=Number(cache.get(bucket)||0);
    if(count>=10)fail_(429,'Please wait five minutes before signing in again.');cache.put(bucket,String(count+1),300);
    var student=records_(ctx,'students').find(function(r){return r.hcl_id===hcl;}), a=student&&table_(ctx,'accounts').data[student.student_id];
    if(!a||['SUSPENDED','ARCHIVED'].indexOf(a.state)>=0)fail_(401,'This HCL ID is not available. Check your ID or contact your instructor.');
    return newSession_(ctx,'student',student,passwordGate_(hcl,a,String(b.password||'')));
  }
  if(path.indexOf('/auth/faculty/')===0&&method==='POST')return facultyAuthRoute_(ctx,path,b,token);
  if(path==='/auth/admin'&&method==='POST') {
    if(props.getProperty('FACULTY_LEGACY_DISABLED')==='true')fail_(401,'Use your faculty email and password to sign in.');
    var stored=props.getProperty('FACULTY_KEY_HASH'),actual=hash_(String(b.key||''));
    var cache=CacheService.getScriptCache(), bucket='faculty-attempts:'+Math.floor(Date.now()/300000),count=Number(cache.get(bucket)||0);
    if(count>=10)fail_(429,'Faculty sign-in is temporarily limited. Please try again in five minutes.');
    if(!stored||stored!==actual){cache.put(bucket,String(count+1),300);fail_(401,'Unable to sign in with those credentials.');}
    return newSession_(ctx,'faculty',null);
  }
  var s=session_(ctx,token), match;
  ctx.actor=s.faculty_id||s.student_id||'faculty';
  if(path.indexOf('/admin/faculty/')===0&&method==='GET')return facultyAccountsRoute_(ctx,s,path);
  if(path==='/auth/logout'&&method==='POST') {s.revoked_at=now_();put_(ctx,'sessions',hash_(token),s);return finishWrite_(ctx,s.student_id||'faculty','logout',s.session_id,{message:'Signed out.'});}
  // A student who has no password yet (or was allowed a reset) must set one first.
  if(path==='/auth/set-password'&&method==='POST')return setPassword_(ctx,s,b,token);
  if(s.must_set_password)fail_(403,'Set your password first.');
  if((match=path.match(/^\/admin\/students\/([a-z0-9-]+)\/password-reset$/))&&method==='POST'){facultyOnly_(s);return allowPasswordReset_(ctx,match[1],b);}
  if(path==='/me/dashboard'&&method==='GET'){studentOnly_(s);return dashboard_(ctx,s);}
  if((match=path.match(/^\/resources\/([a-z0-9-]+)\/download$/))&&method==='GET') {
    var resource=table_(ctx,'resources').data[match[1]];
    if(!resource||!resource.published)fail_(404,'Resource not found.');
    return blob_(DriveApp.getFileById(resource.file_id));
  }
  if((match=path.match(/^\/me\/resources\/([a-z0-9-]+)\/viewed$/))&&method==='POST') {
    studentOnly_(s);var r=table_(ctx,'resources').data[match[1]];
    if(!r||!r.published)fail_(404,'Resource not found.');
    if(b.view_revision && b.view_revision!==safeResource_(r).view_revision) fail_(409,'This resource changed. Reload the library before recording its view.');
    var id=s.student_id+':'+r.id;put_(ctx,'progress',id,{student_id:s.student_id,resource_id:r.id,state:'VIEWED',viewed_at:now_(),resource_version:r.version||'',file_id:r.file_id});
    return finishWrite_(ctx,s.student_id,'view_resource',r.id,{state:'VIEWED'});
  }
  if(path==='/me/practicals'&&method==='POST')return submit_(ctx,s,b);
  if((match=path.match(/^\/submissions\/([a-z0-9-]+)\/attachment$/))&&method==='GET') {
    var row=table_(ctx,'submissions').data[match[1]];
    if(!row||(s.role!=='faculty'&&row.student_id!==s.student_id)||!row.attachment)fail_(404,'Attachment not found.');
    return blob_(DriveApp.getFileById(row.attachment.file_id));
  }
  if((path==='/practice'||/^\/practice\/[a-z0-9-]+$/.test(path))&&method==='GET') return publicQuiz_(ctx,s,quizDefinition_(path==='/practice'?'taskboard-foundations':path.split('/')[2]));
  if(path==='/practice/submit'&&method==='POST')return practiceSubmit_(ctx,s,b);
  var projectResult=projectRoute_(ctx,s,path,method,b);
  if(projectResult!==undefined)return projectResult;
  var journeyResult=journeyRoute_(ctx,s,path,method,b);
  if(journeyResult!==undefined)return journeyResult;
  var attendanceRequest=attendanceRequestRoute_(ctx,s,path,method,b);
  if(attendanceRequest!==undefined)return attendanceRequest;
  if(path.indexOf('/admin/attendance/')===0){facultyOnly_(s);ctx.faculty=s;return attendanceRoute_(ctx,path,method,b);}
  facultyOnly_(s);
  if(path==='/admin/students'&&method==='GET')return {students:records_(ctx,'students').filter(reportableStudent_).map(function(student){return Object.assign(safeStudent_(student),{password_status:passwordStatus_(table_(ctx,'accounts').data[student.student_id]),account_state:idOnly?'ID_ONLY':table_(ctx,'accounts').data[student.student_id].state,
    attendance:attendance_(records_(ctx,'attendance').filter(function(r){return r.student_id===student.student_id;}),attendancePenalty_(ctx,student.student_id))});}),metadata:metadata_(ctx),storage_mode:'google-sheets-drive',hcl_id_only:idOnly};
  if(path==='/admin/roster/sync'&&method==='POST')return syncRoster_(ctx);
  if(path==='/admin/submissions'&&method==='GET')return {submissions:records_(ctx,'submissions').map(function(row){
    var evidence=JSON.parse(DriveApp.getFileById(row.file_id).getBlob().getDataAsString());
    return Object.assign(safeSubmission_(row),{student:safeStudent_(table_(ctx,'students').data[row.student_id]),explanation:evidence.explanation,repository_url:evidence.repository_url});
  }).sort(function(a,b){return b.submitted_at.localeCompare(a.submitted_at);})};
  if((match=path.match(/^\/admin\/submissions\/([a-z0-9-]+)\/review$/))&&method==='POST') {
    var row=table_(ctx,'submissions').data[match[1]],feedback=String(b.feedback||'').trim();
    if(!row)fail_(404,'Submission not found.');
    if(['ACCEPTED','CHANGES_REQUESTED'].indexOf(b.state)<0||feedback.length>3000||(b.state==='CHANGES_REQUESTED'&&!feedback))fail_(400,'Choose a review state and explain any requested improvements.');
    var stamp=now_(),history=(row.review_history||[]).concat([{state:b.state,feedback:feedback,reviewed_at:stamp,reviewer:'faculty'}]);
    // Keep history in Drive; a growing review history must not exceed a cell.
    var folder=folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions),row.student_id),'reviews');
    jsonFile_(folder,Utilities.getUuid()+'.json',{submission_id:row.submission_id,history:history});
    row.state=b.state;row.feedback=feedback;row.reviewed_at=stamp;row.review_history=history.slice(-20);
    put_(ctx,'submissions',row.submission_id,row);return finishWrite_(ctx,'faculty','review_practical',row.submission_id,safeSubmission_(row));
  }
  fail_(404,'This feature is not available in the current release.');
}

// A bad heading is a workbook problem, not a storage outage. Name it so faculty can fix it.
function attendanceDateError_(raw) {
  fail_(409,'Fix the date heading "'+raw.slice(0,60)+'" in the attendance workbook. Use day-month-year with dashes, for example 24-12-2026.');
}
function attendanceHeader_(text) {
  var raw=String(text||'').trim(),duration=raw.match(/\s*\((\d+(?:\.\d+)?)\s*Hrs?\.?\)\s*$/i);
  var value=raw.replace(/\s*\(\d+(?:\.\d+)?\s*Hrs?\.?\)\s*$/i,'').trim(),p,date;
  if((p=value.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/)))date=p[3]+'-'+('0'+p[2]).slice(-2)+'-'+('0'+p[1]).slice(-2);
  else if((p=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)))date=p[3]+'-'+('0'+p[1]).slice(-2)+'-'+('0'+p[2]).slice(-2);
  else if(/^\d{4}-\d{2}-\d{2}$/.test(value))date=value;
  else attendanceDateError_(raw);
  if(isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)attendanceDateError_(raw);
  return {date:date,duration_hours:duration?Number(duration[1]):null,source_header:raw};
}
// rosterOnly checks names and IDs without reading the workbook date columns.
function syncRoster_(ctx,dryRun,rosterOnly) {
  var sourceId='1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs';
  if(ctx.book.getId()===sourceId)throw new Error('Source workbook cannot be the portal registry.');
  var source=SpreadsheetApp.openById(sourceId),prepared=[],classes=[],skipped=[],seen={},stamp=now_(),attendanceIds={},
    saved=!rosterOnly&&ctx.book.getSheetByName('class_sessions')?records_(ctx,'class_sessions'):[];
  records_(ctx,'attendance').forEach(function(r){
    if(r.module_id||r.faculty_id)return;
    var key=r.student_id+':'+r.date;
    if(attendanceIds[key]&&attendanceIds[key]!==r.attendance_id)throw new Error('Duplicate attendance needs faculty repair before refresh.');
    attendanceIds[key]=r.attendance_id;
  });
  ['GU','GCET'].forEach(function(campus){
    var sheet=source.getSheetByName(campus);if(!sheet)throw new Error('Missing source campus tab.');
    var rows=sheet.getDataRange().getDisplayValues(),head=rows[0];
    if(head[0]!=='Name'||head[1]!=='ID')throw new Error('Attendance headers have changed.');
    var dates=[];if(!rosterOnly)head.slice(2).forEach(function(text,i){
      if(!text)return;var parsed;
      // One bad heading must not hold back the other dates. Report it instead.
      try{parsed=attendanceHeader_(text);}catch(e){skipped.push({campus:campus,heading:String(text).slice(0,60),reason:'unreadable'});return;}
      var sameDay=saved.filter(function(c){return c.campus===campus&&c.date===parsed.date;});
      // The class was already marked in the portal. Importing the column too would count it twice.
      if(sameDay.length&&sameDay.every(function(c){return c.faculty_id;})){skipped.push({campus:campus,heading:String(text).slice(0,60),reason:'saved'});return;}
      if(dates.some(function(d){return d.date===parsed.date;}))throw new Error('Duplicate attendance date in '+campus+'.');
      dates.push(Object.assign({index:i+2},parsed));
    });
    dates.forEach(function(d){classes.push({session_id:campus+':'+d.date,campus:campus,date:d.date,duration_hours:d.duration_hours,source_column:d.index+1,source_header:d.source_header,updated_at:stamp});});
    rows.slice(1).forEach(function(row,index){
      if(!row.some(function(v){return String(v).trim();}))return;
      var name=String(row[0]||'').trim(),hcl=String(row[1]||'').trim().toUpperCase();
      if(!name||!/^HCLTFP[0-9]+$/.test(hcl)||seen[hcl])throw new Error('Missing or duplicate HCL ID; roster was not imported.');seen[hcl]=true;
      var old=records_(ctx,'students').find(function(s){return s.hcl_id===hcl;}),id=old?old.student_id:'student-'+hash_(hcl).slice(0,24),review=false;
      var attendance=dates.map(function(d){var raw=String(row[d.index]||'').trim(),states={'present':'PRESENT','absent':'ABSENT','':'UNMARKED','holiday':'EXCLUDED','no class':'EXCLUDED','drop':'UNMARKED'};
        if(!(raw.toLowerCase() in states))throw new Error('Unrecognized attendance status; roster was not imported.');
        if(raw.toLowerCase()==='drop')review=true;
        return {attendance_id:attendanceIds[id+':'+d.date]||id+':'+d.date,student_id:id,session_id:campus+':'+d.date,date:d.date,status:states[raw.toLowerCase()],source_status:raw,source_header:d.source_header,duration_hours:d.duration_hours,updated_at:stamp};
      });
      prepared.push({student_id:id,hcl_id:hcl,name:name,campus:campus,training_batch:campus+' .NET Training',updated_at:stamp,enrollment_review_required:review,
        source_ref:{spreadsheet_id:sourceId,sheet_id:sheet.getSheetId(),row:index+2},attendance:attendance});
    });
  });
  if(!prepared.length)throw new Error('The roster contains no students.');
  if(dryRun||rosterOnly)return {students:prepared.length};
  if(ctx.book.getSheetByName('class_sessions'))classes.forEach(function(c){var old=table_(ctx,'class_sessions').data[c.session_id];if(!old||old.origin!=='PORTAL')put_(ctx,'class_sessions',c.session_id,c);});
  var count=0;prepared.forEach(function(p){var attendance=p.attendance;delete p.attendance;put_(ctx,'students',p.student_id,p);
    if(!table_(ctx,'accounts').data[p.student_id])put_(ctx,'accounts',p.student_id,{student_id:p.student_id,state:'ID_ONLY',identity_verified:false});
    attendance.forEach(function(a){var old=table_(ctx,'attendance').data[a.attendance_id];if(!old||old.origin!=='PORTAL')put_(ctx,'attendance',a.attendance_id,a);count++;});
  });
  var meta={key:'roster',value:stamp,roster_imported_at:stamp,source_modified_at:DriveApp.getFileById(sourceId).getLastUpdated().toISOString(),imported_students:prepared.length};
  put_(ctx,'settings','roster',meta);
  return finishWrite_(ctx,'faculty','sync_roster','attendance-source',{students:prepared.length,attendance_records:count,skipped:skipped});
}
function seedResources_(ctx) {
  PORTAL_CONTENT_.modules.forEach(function(r){if(!table_(ctx,'modules').data[r.id])put_(ctx,'modules',r.id,r);});
  PORTAL_CONTENT_.practicals.forEach(function(r){if(!table_(ctx,'practicals').data[r.id])put_(ctx,'practicals',r.id,r);});
  [
    {id:'m18-foundations',module_id:'m18',title:'Web foundations and Docker setup',session_order:1},
    {id:'m18-containers',module_id:'m18',title:'First Docker container',session_order:2},
    {id:'m18-images-api',module_id:'m18',title:'Custom images and C# API',session_order:3},
    {id:'m18-cicd',module_id:'m18',title:'CI/CD and Kubernetes',session_order:4},
    {id:'m21-ai',module_id:'m21',title:'AI-augmented development',session_order:5}
  ].forEach(function(r){put_(ctx,'lessons',r.id,r);});
  PORTAL_CONTENT_.resources.forEach(function(r){if(r.file_id&&r.published&&!table_(ctx,'resources').data[r.id])put_(ctx,'resources',r.id,r);});
}

/* Short learning activities. All answer keys stay in the server definition. */
function activityDefinition_(m) {
  if (!m.activity_id) return null;
  var a=(PORTAL_CONTENT_.short_activities||[]).find(function(a){return a.id===m.activity_id&&String(a.version)===String(m.activity_version);});
  if(!a) fail_(409,'This activity changed. Ask your teacher to update the step.');
  return a;
}
function publicActivity_(m) {
  var a=activityDefinition_(m);
  if(!a) return null;
  return {id:a.id,version:a.version,title:a.title,steps:a.steps,commands:a.commands,
    require_command_log:a.require_command_log,require_artifact:a.require_artifact,next_goal_options:a.next_goal_options,
    questions:a.questions.map(function(q){return {id:q.id,prompt:q.prompt,code:q.code,options:q.options};})};
}
function shortActivityMilestone_(a) {
  return {title:a.title,instructions:a.steps.join('\n'),rubric:a.course_rubric,activity_id:a.id,activity_version:a.version,
    submission_requirements:{require_artifact:a.require_artifact,require_command_log:a.require_command_log,checklist:[]},
    content_release:'docker-short-activities-1'};
}
function gradeShortActivity_(a,b,stamp) {
  if(b.activity_id!==a.id||String(b.activity_version)!==String(a.version)) fail_(409,'This step changed. Reopen it before you submit.');
  var answers=b.answers;
  if(typeof answers==='string') {try {answers=JSON.parse(answers);}catch(e){fail_(400,'Answer each quick-check question.');}}
  if(!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==a.questions.length||a.questions.some(function(q){return !Object.prototype.hasOwnProperty.call(answers,q.id)||!Number.isInteger(answers[q.id])||answers[q.id]<0||answers[q.id]>=q.options.length;})) fail_(400,'Choose one answer for every quick-check question.');
  if(b.own_work!=='yes') fail_(400,'Confirm that these answers and results are your own.');
  var task=a.require_command_log?String(b.task_result||''):'', goals=a.next_goal_options||[],goal=String(b.next_goal||'');
  if(a.require_command_log&&['DONE','BLOCKED','NEED_HELP'].indexOf(task)<0) fail_(400,'Choose your task result.');
  if(goals.length&&goals.indexOf(goal)<0) fail_(400,'Choose your next practice goal.');
  var checks=a.questions.map(function(q){return {question_id:q.id,prompt:q.prompt,code:q.code,selected_index:answers[q.id],selected_text:q.options[answers[q.id]],correct:answers[q.id]===q.answer,answer:q.answer,answer_text:q.options[q.answer],explanation:q.explanation};});
  return {activity_id:a.id,version:a.version,score:checks.filter(function(q){return q.correct;}).length,maximum:checks.length,
    checks:checks,task_result:task,next_goal:goal,own_work:true,checked_at:stamp,grading_method:'SERVER_ANSWER_KEY',official:false};
}
function shortActivityReport_(e) {
  var a=e.short_activity;
  if(!a) return '';
  return '<h3>Quick check</h3><p>'+a.score+'/'+a.maximum+' correct (practice only)</p><p>Task result: '+htmlEscape_(a.task_result||'Choice activity')+'</p><ul>'+a.checks.map(function(q){return '<li>'+htmlEscape_(q.prompt)+'<br>Student choice: '+htmlEscape_(q.selected_text)+'<br>'+(q.correct?'Correct':'Try again')+' — '+htmlEscape_(q.explanation)+'</li>';}).join('')+'</ul>'+(a.next_goal?'<p>Next practice goal: '+htmlEscape_(a.next_goal)+'</p>':'');
}

/* Learning journey extension. All helpers remain private to google.script.run. */
Object.assign(PORTAL_SCHEMA_, {
  milestones: [
    'id',
    'module_id',
    'sequence',
    'title',
    'kind',
    'maximum',
    'pass_score',
    'published',
    'due_date',
  ],
  journey_entries: [
    'entry_id',
    'student_id',
    'milestone_id',
    'submitted_at',
    'file_id',
    'attachment_name',
  ],
  journey_state: ['student_id', 'milestone_id', 'started_at'],
  class_sessions: ['session_id', 'campus', 'date', 'duration_hours', 'source_column', 'updated_at'],
  journey_reviews: [
    'review_id',
    'entry_id',
    'student_id',
    'milestone_id',
    'state',
    'score',
    'maximum',
    'reviewed_at',
    'file_id',
  ],
  reports: ['report_id', 'generated_at', 'student_count', 'folder_id', 'summary_file_id'],
});
var JOURNEY_MODULES_ = [
  ['m19', '19', 'Cloud Awareness', 'Cloud service models and deployment choices'],
  ['m20', '20', 'Security Practices', 'OWASP risks, validation and secure coding'],
  ['m22', '22', 'Agile & Project Readiness', 'Stories, sprints, reviews and communication'],
  [
    'm23',
    '23',
    'Full-Stack Capstone Project',
    'Build, demonstrate and reflect on a working solution',
  ],
];
// Versioned fresh-course defaults. Populated registries are never overwritten.
var JOURNEY_SEED_VERSION_ = '2026-12-14.2';
var JOURNEY_SEED_ = PORTAL_CONTENT_.module18_milestones.concat([
  {
    "id": "m19-cloud",
    "module_id": "m19",
    "sequence": 8,
    "title": "Explain a cloud deployment choice",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Prepare a one-page architecture for the application. Compare IaaS/PaaS/SaaS and justify compute, storage, database, API gateway and serverless choices. No paid cloud account is required.",
    "rubric": "Service-model accuracy 3; architecture and justification 4; trade-offs and reflection 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m20-security",
    "module_id": "m20",
    "sequence": 9,
    "title": "Find, fix and verify security issues",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Review the supplied C#/JavaScript application for input validation, authorization and secret-handling issues. Submit a before/after patch, negative tests and a short threat explanation. Run code on your own laptop.",
    "rubric": "Risk explanation 3; secure fix 4; negative tests and reflection 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m21-ai",
    "module_id": "m21",
    "sequence": 10,
    "title": "Use AI and verify the result",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Complete the published AI TaskBoard hands-on. Record sanitized prompts, the proposed change, a mistake you caught and the tests you ran. Explain responsible AI use and what you changed yourself.",
    "rubric": "Prompt/context quality 2; independent verification 5; explanation and responsible use 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m22-agile",
    "module_id": "m22",
    "sequence": 11,
    "title": "Plan and review a small sprint",
    "kind": "ASSIGNMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Write three user stories with acceptance criteria, a Definition of Done, a blocker update and a clear pull-request description. Review a peer change and reflect on feedback.",
    "rubric": "Stories and acceptance criteria 4; review/communication 3; retrospective 3.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-proposal",
    "module_id": "m23",
    "sequence": 12,
    "title": "Capstone proposal and individual contribution plan",
    "kind": "PROJECT",
    "maximum": 5,
    "pass_score": 3,
    "instructions": "Propose a full-stack solution, define users and scope, list milestones and identify your individual contribution. Include a repository and issue plan.",
    "rubric": "Problem and scope 2; feasible milestones 2; individual contribution 1.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-build",
    "module_id": "m23",
    "sequence": 13,
    "title": "Capstone implementation and verification",
    "kind": "PROJECT",
    "maximum": 20,
    "pass_score": 12,
    "instructions": "Submit the working repository and commit references, test results and your individual change log. Demonstrate validation, exception handling, logging, security and coding practices.",
    "rubric": "Working features 6; validation/errors/logging 4; security 4; tests 4; readable code 2.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-demo",
    "module_id": "m23",
    "sequence": 14,
    "title": "Capstone demonstration and code walkthrough",
    "kind": "ASSESSMENT",
    "maximum": 10,
    "pass_score": 6,
    "instructions": "Demonstrate the solution to your instructor, walk through your own code and answer questions. Submit the demo notes, peer feedback and improvements made.",
    "rubric": "Demonstration 4; code explanation and Q&A 4; response to feedback 2.",
    "published": false,
    "due_date": ""
  },
  {
    "id": "m23-reflection",
    "module_id": "m23",
    "sequence": 15,
    "title": "Learning journey reflection",
    "kind": "REFLECTION",
    "maximum": 5,
    "pass_score": 3,
    "instructions": "Compare your starting point with your current work. Cite three evidence items, one unresolved gap, feedback you acted on and a specific next learning goal.",
    "rubric": "Evidence-backed growth 2; honest gap analysis 1; feedback and next steps 2.",
    "published": false,
    "due_date": ""
  }
]);
function setupJourney_(ctx) {
  [
    'milestones',
    'journey_entries',
    'journey_state',
    'journey_reviews',
    'reports',
    'class_sessions',
  ].forEach(function (name) {
    if (ctx.book.getSheetByName(name)) return;
    var sh = ctx.book.insertSheet(name),
      headers = ['record_id'].concat(PORTAL_SCHEMA_[name], ['record_json']);
    sh.getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontFamily('Open Sans')
      .setFontWeight('bold')
      .setBackground('#B0322C')
      .setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
    sh.setFrozenColumns(2);
    sh.setHiddenGridlines(true);
    sh.setColumnWidths(2, headers.length - 2, 155);
    sh.hideColumns(1);
    sh.hideColumns(headers.length);
  });
  JOURNEY_MODULES_.forEach(function (m) {
    if (!table_(ctx, 'modules').data[m[0]])
      put_(ctx, 'modules', m[0], {
        id: m[0],
        number: m[1],
        title: m[2],
        tag: m[3],
        description: m[3],
        color: 'blue',
      });
  });
  JOURNEY_MODULES_.forEach(function (m) {
    folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.learning), 'Module ' + m[1] + ' — ' + m[2]);
  });
  var existingMilestones = records_(ctx, 'milestones');
  if (!existingMilestones.length) {
    JOURNEY_SEED_.forEach(function (m) {
      var row = JSON.parse(JSON.stringify(m)); row.updated_at = now_();
      var short=(PORTAL_CONTENT_.short_activities||[]).find(function(a){return a.milestone_id===row.id;});
      if(short) Object.assign(row,shortActivityMilestone_(short));
      put_(ctx, 'milestones', row.id, row);
    });
    put_(ctx, 'settings', 'journey-seed', {key:'journey-seed', value:JOURNEY_SEED_VERSION_, state:'INITIALIZED', initialized_at:now_()});
  } else if (!table_(ctx, 'settings').data['journey-seed']) {
    put_(ctx, 'settings', 'journey-seed', {key:'journey-seed', value:JOURNEY_SEED_VERSION_, state:'EXISTING_PRESERVED', milestone_count:existingMilestones.length, checked_at:now_()});
  }
  var reports = folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.root), '05 Learning reports');
  put_(ctx, 'settings', 'reports-folder', { key: 'reports-folder', value: reports.getId() });
}
function journeyData_(ctx, id) {
  var milestones = records_(ctx, 'milestones').sort(function (a, b) {
    return a.sequence - b.sequence || a.id.localeCompare(b.id);
  });
  var entries = records_(ctx, 'journey_entries').filter(function (e) {
    return e.student_id === id;
  });
  var reviews = records_(ctx, 'journey_reviews').filter(function (e) {
    return e.student_id === id;
  });
  var started = records_(ctx, 'journey_state').filter(function (e) {
    return e.student_id === id;
  });
  var practice = records_(ctx, 'grades')
    .filter(function (g) {
      return g.student_id === id && g.kind === 'PRACTICE';
    })
    .sort(function (a, b) {
      return b.submitted_at.localeCompare(a.submitted_at);
    });
  var items = milestones.map(function (m) {
    if (m.kind === 'QUIZ') {
      var quizId = m.quiz_id || (m.id === 'm18-practice-quiz' ? 'taskboard-foundations' : ''),
        quizVersion = String(m.quiz_version || '1'),
        matched = practice.filter(function(g) {
          if (g.quiz_id) return g.quiz_id === quizId && String(g.quiz_version) === quizVersion;
          return quizId === 'taskboard-foundations' && quizVersion === '1' && g.title === 'TaskBoard foundations';
        }),
        attempt = matched[0] || null,
        best = matched.slice().sort(function(a,b){return b.score/b.maximum-a.score/a.maximum;})[0] || null,
        requiredPercent = Number(m.practice_pass_percent || 0),
        currentPass = !!(best && best.maximum > 0 && best.score*100 >= best.maximum*requiredPercent),
        // Explicit transition credit preserves an earned pass without treating
        // old answers as an attempt at the new question set.
        previousPass = practice.find(function(g) {
          return g.quiz_id === quizId && g.maximum > 0 && (m.practice_completion_credit || []).some(function(c) {
            return String(c.quiz_version) !== quizVersion && String(g.quiz_version) === String(c.quiz_version) &&
              Number.isFinite(c.pass_percent) && c.pass_percent >= 0 && c.pass_percent <= 100 &&
              g.score*100 >= g.maximum*c.pass_percent;
          });
        }),
        complete = currentPass || !!previousPass;
      return {
        milestone: m,
        state: m.published ? (complete ? 'COMPLETED' : attempt ? 'IN_PROGRESS' : 'NOT_STARTED') : 'PLANNED',
        latest: null,
        review: null,
        attempts: matched.length,
        completion_credit: !currentPass && previousPass
          ? {quiz_version:String(previousPass.quiz_version),score:previousPass.score,maximum:previousPass.maximum,submitted_at:previousPass.submitted_at}
          : null,
        practice: attempt
          ? { score: attempt.score, maximum: attempt.maximum, submitted_at: attempt.submitted_at,
              best_score:best.score,best_maximum:best.maximum,pass_percent:requiredPercent,passed:currentPass }
          : null,
      };
    }
    var attempts = entries
      .filter(function (e) {
        return e.milestone_id === m.id;
      })
      .sort(function (a, b) {
        return b.submitted_at.localeCompare(a.submitted_at) || b.entry_id.localeCompare(a.entry_id);
      });
    var latest = attempts[0] || null,
      review = latest
        ? reviews
            .filter(function (r) {
              return r.entry_id === latest.entry_id;
            })
            .sort(function (a, b) {
              return (
                b.reviewed_at.localeCompare(a.reviewed_at) || b.review_id.localeCompare(a.review_id)
              );
            })[0] || null
        : null;
    var state = latest
      ? review
        ? review.state === 'ACCEPTED'
          ? 'COMPLETED'
          : 'CHANGES_REQUESTED'
        : 'SUBMITTED'
      : m.published
        ? started.some(function (e) {
            return e.milestone_id === m.id;
          })
          ? 'IN_PROGRESS'
          : 'NOT_STARTED'
        : 'PLANNED';
    return {
      milestone: m,
      activity: publicActivity_(m),
      state: state,
      latest: latest ? publicEntry_(latest) : null,
      review: review ? publicReview_(review) : null,
      attempts: attempts.length,
    };
  });
  var active = items.filter(function (i) {
    return i.milestone.published;
  });
  return {
    items: items,
    completed: active.filter(function (i) {
      return i.state === 'COMPLETED';
    }).length,
    assigned: active.length,
    score: active.reduce(function (n, i) {
      return n + (i.review ? i.review.score : 0);
    }, 0),
    assessed_maximum: active.reduce(function (n, i) {
      return n + (i.review ? i.review.maximum : 0);
    }, 0),
    assigned_maximum: active.reduce(function (n, i) {
      return n + i.milestone.maximum;
    }, 0),
    identity_verified: false,
  };
}
function publicEntry_(e) {
  var r = Object.assign({}, e);
  delete r.file_id;
  delete r.attachment;
  delete r.private_activity_snapshot;
  return r;
}
function publicReview_(e) {
  var r = Object.assign({}, e);
  delete r.file_id;
  delete r.artifact;
  return r;
}
function boundedText_(value, min, max, label) {
  var text = String(value || '').trim();
  if (text.length < min || text.length > max)
    fail_(400, label + ' must contain ' + min + '–' + max + ' characters.');
  return text;
}
function saveMilestone_(ctx, b) {
  var old = b.id && table_(ctx, 'milestones').data[b.id];
  if (b.id && !old) fail_(404, 'Milestone not found.');
  if (!table_(ctx, 'modules').data[b.module_id]) fail_(400, 'Select a course module.');
  var maximum = Number(b.maximum),
    pass = Number(b.pass_score),
    sequence = Number(b.sequence);
  if (
    !Number.isFinite(maximum) ||
    maximum < 0 ||
    (b.kind !== 'QUIZ' && maximum === 0) ||
    maximum > 1000 ||
    !Number.isFinite(pass) ||
    pass < 0 ||
    pass > maximum ||
    !Number.isInteger(sequence) ||
    sequence < 1 ||
    sequence > 1000
  )
    fail_(400, 'Check the marks, pass score and sequence.');
  if (['ASSIGNMENT', 'ASSESSMENT', 'PROJECT', 'REFLECTION', 'QUIZ'].indexOf(b.kind) < 0)
    fail_(400, 'Select an assessment type.');
  if (b.kind === 'QUIZ' && (maximum !== 0 || pass !== 0))
    fail_(400, 'The practice quiz is ungraded. Set maximum and completion threshold to zero.');
  var quiz = b.kind === 'QUIZ' ? quizDefinition_(b.quiz_id || (old && old.id === 'm18-practice-quiz' ? 'taskboard-foundations' : '')) : null;
  var practicePass = quiz ? Number(b.practice_pass_percent === undefined ? (old && old.practice_pass_percent !== undefined ? old.practice_pass_percent : quiz.pass_percent || 0) : b.practice_pass_percent) : 0;
  if(!Number.isFinite(practicePass)||practicePass<0||practicePass>100) fail_(400,'Practice completion percentage must be from 0 to 100.');
  if (b.kind === 'QUIZ' && !b.quiz_id && (!old || old.id !== 'm18-practice-quiz')) fail_(400, 'Select the practice quiz for this checkpoint.');
  var due = String(b.due_date || '');
  if (
    due &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(due) ||
      !Number.isFinite(Date.parse(due)) ||
      new Date(due).toISOString().slice(0, 10) !== due)
  )
    fail_(400, 'Use a valid due date.');
  // Freeze assessed marks/rubric identity after the first submission. Close/reopen remains available.
  if (
    old &&
    records_(ctx, 'journey_entries').some(function (e) {
      return e.milestone_id === old.id;
    }) &&
    (maximum !== old.maximum ||
      pass !== old.pass_score ||
      b.module_id !== old.module_id ||
      b.kind !== old.kind)
  )
    fail_(
      409,
      'This milestone has submissions. Keep its module, type and mark scale; create a new milestone for a different assessment.',
    );
  var id = old ? old.id : 'milestone-' + Utilities.getUuid(),
    row = Object.assign({}, old || {}, {
      id: id,
      module_id: b.module_id,
      title: boundedText_(b.title, 3, 160, 'Title'),
      kind: b.kind,
      sequence: sequence,
      maximum: maximum,
      pass_score: pass,
      instructions: boundedText_(b.instructions, 20, 6000, 'Instructions'),
      rubric: boundedText_(b.rubric, 10, 2000, 'Rubric'),
      published: b.published === true,
      due_date: due,
      quiz_id: quiz ? quiz.id : null,
      quiz_version: quiz ? quiz.version : null,
      practice_pass_percent: practicePass,
      updated_at: now_(),
    });
  put_(ctx, 'milestones', id, row);
  return finishWrite_(ctx, 'faculty', 'save_milestone', id, row);
}
function lateSubmission_(due, stamp) {
  return !!due && Date.parse(stamp) > Date.parse(due + 'T23:59:59.999+05:30');
}
function checkJourneyEvidence_(m,b,hasArtifact,stamp) {
  var rules=m.submission_requirements;
  if(!rules) return null;
  var selected=b.evidence_checks;
  if(typeof selected==='string') {try {selected=JSON.parse(selected);} catch(e){fail_(400,'Check the evidence checklist.');}}
  if(!Array.isArray(selected)||selected.some(function(v){return typeof v!=='string';})) fail_(400,'Complete the evidence checklist.');
  var checklist=rules.checklist||[];
  if(selected.length!==checklist.length||checklist.some(function(c){return selected.indexOf(c.id)<0;})||new Set(selected).size!==selected.length) fail_(400,'Confirm every evidence checklist item.');
  if(rules.require_artifact&&!hasArtifact) fail_(400,'Include your GitHub repository/commit link or an evidence file.');
  var commands=rules.require_command_log?boundedText_(b.command_log,30,6000,'Commands and observed output'):'';
  return {policy:'SUBMISSION_COMPLETENESS',version:'1',checked_at:stamp,passed:true,
    confirmed_items:checklist.map(function(c){return {id:c.id,label:c.label};}),artifact_present:hasArtifact,
    command_log:commands,faculty_review_required:true,
    message:'Required fields and evidence confirmations are present. Technical correctness and marks require faculty review.'};
}
function submitJourney_(ctx, s, b) {
  studentOnly_(s);
  var m = table_(ctx, 'milestones').data[b.milestone_id];
  if (!m || !m.published) fail_(400, 'This milestone is not open for submission.');
  if (m.kind === 'QUIZ')
    fail_(400, 'Complete this activity using Practice & tests. Its result is saved automatically.');
  var id = Utilities.getUuid(), stamp = now_(),
    activity=activityDefinition_(m),
    row = {
      entry_id: id,
      student_id: s.student_id,
      milestone_id: m.id,
      submitted_at: stamp,
      explanation: activity?'':boundedText_(b.explanation, 20, 10000, 'Evidence explanation'),
      learned: activity?'':boundedText_(b.learned, 20, 3000, 'What you learned'),
      challenge: activity?'':boundedText_(b.challenge, 10, 2000, 'Challenge'),
      next_step: activity?'':boundedText_(b.next_step, 10, 2000, 'Next step'),
      repository_url: String(b.repository_url || '').trim(),
      identity_verified: false,
      late: lateSubmission_(m.due_date, stamp),
      assessment_snapshot: JSON.parse(JSON.stringify(m)),
    };
  if(activity) {
    row.short_activity=gradeShortActivity_(activity,b,stamp);
    row.command_log=activity.require_command_log?boundedText_(b.command_log,1,2000,'One command and its result'):'';
    row.private_activity_snapshot=JSON.parse(JSON.stringify(activity));
    row.explanation=activity.require_command_log?'Task result: '+({DONE:'It worked',BLOCKED:'I got an error',NEED_HELP:'I need help'}[row.short_activity.task_result]):activity.title+' — choice activity';
    row.next_step=row.short_activity.next_goal;
    if(!activity.require_artifact&&(row.repository_url||(b.file&&b.file.name))) fail_(400,'This step does not need a file or GitHub link.');
  }
  if (
    row.repository_url &&
    !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:[/?#].*)?$/.test(
      row.repository_url,
    )
  )
    fail_(400, 'Use an HTTPS GitHub repository or commit link.');
  var bytes = null,
    name = null;
  if (b.file && b.file.name) {
    try {
      bytes = Utilities.base64Decode(b.file.content);
    } catch (e) {
      fail_(400, 'Unreadable attachment.');
    }
    if (bytes.length > 2 * 1024 * 1024) fail_(413, 'Attachments must be 2 MiB or smaller.');
    if(!bytes.length) fail_(400,'The evidence file is empty.');
    name =
      String(b.file.name)
        .replace(/\\/g, '/')
        .split('/')
        .pop()
        .replace(/[\x00-\x1f]/g, '')
        .slice(0, 160) || 'attachment';
  }
  if(activity) {
    if(activity.require_artifact&&!row.repository_url&&!bytes) fail_(400,'Add your source file or GitHub link for this task.');
    row.auto_check={policy:'SHORT_ACTIVITY_COMPLETENESS',version:'1',passed:true,checked_at:stamp,faculty_review_required:true,
      message:'The required choices and results are present. Your teacher checks the task and gives course marks.'};
  } else {
    row.auto_check=checkJourneyEvidence_(m,b,!!row.repository_url||!!bytes,stamp);
    if(row.auto_check) row.command_log=row.auto_check.command_log;
  }
  var folder = folderChild_(
    folderChild_(
      folderChild_(
        folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions), s.student_id),
        'Milestones',
      ),
      m.id,
    ),
    id,
  );
  if (bytes) {
    var f = folder.createFile(Utilities.newBlob(bytes, 'application/octet-stream', name));
    row.attachment = { file_id: f.getId(), name: name };
  }
  row.attachment_name = name;
  var artifact = jsonFile_(folder, 'submission.json', row);
  row.file_id = artifact.file_id;
  row.sha256 = artifact.sha256;
  put_(ctx, 'journey_entries', id, row);
  if(activity) put_(ctx,'grades',id,{grade_id:id,student_id:s.student_id,title:activity.title+' — Quick check',kind:'PRACTICE',quiz_id:activity.id,quiz_version:activity.version,
    score:row.short_activity.score,maximum:row.short_activity.maximum,status:'PRACTICE_ONLY',grading_method:'SERVER_ANSWER_KEY',submitted_at:stamp,file_id:artifact.file_id,artifact:artifact,identity_verified:false});
  return finishWrite_(ctx, s.student_id, 'submit_milestone', id, publicEntry_(row));
}
function reviewJourney_(ctx, b) {
  var e = table_(ctx, 'journey_entries').data[b.entry_id];
  if (!e) fail_(404, 'Submission not found.');
  var m = e.assessment_snapshot || table_(ctx, 'milestones').data[e.milestone_id],
    score = Number(b.score);
  if (
    b.score === '' ||
    b.score === null ||
    b.score === undefined ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > m.maximum
  )
    fail_(400, 'Score must be between zero and ' + m.maximum + '.');
  if (['ACCEPTED', 'CHANGES_REQUESTED'].indexOf(b.state) < 0)
    fail_(400, 'Select a review outcome.');
  if (b.state === 'ACCEPTED' && score < m.pass_score)
    fail_(
      400,
      'Completion requires the milestone pass score. Request improvements or adjust the score based on evidence.',
    );
  var row = {
    review_id: Utilities.getUuid(),
    entry_id: e.entry_id,
    student_id: e.student_id,
    milestone_id: m.id,
    state: b.state,
    score: score,
    maximum: m.maximum,
    feedback: boundedText_(b.feedback, 10, 3000, 'Feedback'),
    reviewed_at: now_(),
    reviewer: 'faculty',
    identity_verified: false,
  };
  var folder = folderChild_(
      folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.assessments), e.student_id),
      'Milestone reviews',
    ),
    artifact = jsonFile_(folder, row.review_id + '.json', row);
  row.file_id = artifact.file_id;
  row.artifact = artifact;
  put_(ctx, 'journey_reviews', row.review_id, row);
  return finishWrite_(ctx, 'faculty', 'review_milestone', row.review_id, publicReview_(row));
}
function learningFile_(file) {
  var frontier = [file],
    seen = {},
    depth = 0;
  while (frontier.length && depth++ < 12) {
    var next = [];
    frontier.forEach(function (f) {
      var p = f.getParents();
      while (p.hasNext()) {
        var parent = p.next(),
          id = parent.getId();
        if (!seen[id]) {
          seen[id] = true;
          next.push(parent);
        }
      }
    });
    if (seen[PORTAL_FOLDERS_.learning]) return true;
    frontier = next;
  }
  return false;
}
function saveResource_(ctx, b) {
  var old = b.id && table_(ctx, 'resources').data[b.id];
  if (b.id && !old) fail_(404, 'Resource not found.');
  var match =
    String(b.drive_file || (old && old.file_id) || '').match(/(?:\/d\/|id=)([A-Za-z0-9_-]{15,})/) ||
    String(b.drive_file || (old && old.file_id) || '').match(/^([A-Za-z0-9_-]{15,})$/);
  if (!match) fail_(400, 'Paste the Drive file link or ID.');
  var file;
  try {
    file = DriveApp.getFileById(match[1]);
  } catch (e) {
    fail_(400, 'The Drive file is not accessible to the portal owner.');
  }
  if (!learningFile_(file))
    fail_(400, 'Move the file into 01 Learning resources or a module subfolder first.');
  var formats = {
    'application/pdf': 'PDF',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
    'application/zip': 'ZIP',
    'application/x-zip-compressed': 'ZIP',
  };
  var format = formats[file.getMimeType()];
  if (!format) fail_(400, 'Use PDF, PPTX or ZIP.');
  if (!table_(ctx, 'modules').data[b.module_id]) fail_(400, 'Select a course module.');
  var order = Number(b.session_order);
  if (!Number.isInteger(order) || order < 1 || order > 1000)
    fail_(400, 'Use a session order from 1 to 1000.');
  var id = old ? old.id : 'resource-' + Utilities.getUuid(),
    row = Object.assign({}, old || {}, {
      id: id,
      module_id: b.module_id,
      lesson_id: '',
      session_order: order,
      title: boundedText_(b.title, 3, 180, 'Title'),
      description: boundedText_(b.description, 10, 2000, 'Description'),
      kind: boundedText_(b.kind, 2, 40, 'Kind'),
      format: format,
      version: String(b.version || '').slice(0, 40),
      file_id: file.getId(),
      byte_length: file.getSize(),
      published: b.published === true,
      updated_at: now_(),
    });
  put_(ctx, 'resources', id, row);
  return finishWrite_(ctx, 'faculty', 'save_resource', id, row);
}
function htmlEscape_(v) {
  return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function csv_(rows) {
  return rows
    .map(function (row) {
      return row
        .map(function (v) {
          var t = String(v === null || v === undefined ? '' : v);
          if (/^[\s]*[=+@-]/.test(t)) t = "'" + t;
          return '"' + t.replace(/"/g, '""') + '"';
        })
        .join(',');
    })
    .join('\r\n');
}
function reportFolder_(ctx) {
  var f = table_(ctx, 'settings').data['reports-folder'];
  if (!f) fail_(503, 'Run the owner initialization to prepare report storage.');
  return DriveApp.getFolderById(f.value);
}
function reportsGenerate_(ctx) {
  var stamp = now_(),
    id = Utilities.getUuid(),
    folder = reportFolder_(ctx).createFolder(stamp.replace(/[:.]/g, '-'));
  var allEntries = records_(ctx, 'journey_entries'),
    allReviews = records_(ctx, 'journey_reviews');
  var summary = [
    [
      'HCL ID',
      'Name',
      'Campus',
      'Present',
      'Eligible sessions',
      'Unmarked',
      'Attendance percent',
      'Completed milestones',
      'Assigned milestones',
      'Assessed marks',
      'Assessed maximum',
      'Assigned maximum',
      'Generated at',
      'Classes deducted as penalty',
    ],
  ];
  var gradeRows = [
    [
      'HCL ID',
      'Milestone',
      'Status',
      'Score',
      'Maximum',
      'Submitted at',
      'Reviewed at',
      'Feedback',
      'Evidence link',
      'Late submission',
    ],
  ];
  var students = records_(ctx, 'students').filter(reportableStudent_);
  students.forEach(function (student) {
    var sid = student.student_id,
      j = journeyData_(ctx, sid),
      a = attendance_(
        records_(ctx, 'attendance').filter(function (r) {
          return r.student_id === sid;
        }),
        attendancePenalty_(ctx, sid),
      );
    summary.push([
      student.hcl_id,
      student.name,
      student.campus,
      a.present,
      a.eligible,
      a.unmarked,
      a.percentage,
      j.completed,
      j.assigned,
      j.assessed_maximum ? j.score : '',
      j.assessed_maximum || '',
      j.assigned_maximum,
      stamp,
      a.penalty,
    ]);
    var studentFolder = folder.createFolder(student.hcl_id),
      items = j.items
        .map(function (i) {
          var original =
              i.latest &&
              allEntries.find(function (e) {
                return e.entry_id === i.latest.entry_id;
              }),
            review =
              i.review &&
              allReviews.find(function (r) {
                return r.review_id === i.review.review_id;
              });
          var evidence = original
            ? 'https://drive.google.com/file/d/' + original.file_id + '/view'
            : '';
          gradeRows.push([
            student.hcl_id,
            i.milestone.title,
            i.state,
            i.review ? i.review.score : '',
            i.milestone.maximum,
            i.latest ? i.latest.submitted_at : '',
            i.review ? i.review.reviewed_at : '',
            i.review ? i.review.feedback : '',
            evidence,
            i.latest && i.latest.late ? 'Late' : '',
          ]);
          if (original) {
            DriveApp.getFileById(original.file_id).makeCopy(
              i.milestone.id + '-submission.json',
              studentFolder,
            );
            if (original.attachment)
              DriveApp.getFileById(original.attachment.file_id).makeCopy(
                i.milestone.id + '-' + original.attachment.name,
                studentFolder,
              );
          }
          if (review)
            DriveApp.getFileById(review.file_id).makeCopy(
              i.milestone.id + '-review.json',
              studentFolder,
            );
          return (
            '<section><h2>' +
            htmlEscape_(i.milestone.title) +
            '</h2><p>' +
            htmlEscape_(i.state) +
            (i.latest && i.latest.late ? ' · Late submission' : '') +
            ' | ' +
            (i.review
              ? htmlEscape_(i.review.score) + ' / ' + htmlEscape_(i.review.maximum)
              : 'Not assessed') +
            '</p>' +
            (i.latest
              ? '<h3>Evidence and reflection</h3><p>' +
                htmlEscape_(i.latest.explanation) +
                (i.latest.short_activity ? '</p>'+shortActivityReport_(i.latest)+'<p>' : '') +
                (i.latest.auto_check ? '</p><p><b>Automatic completeness check:</b> '+htmlEscape_(i.latest.auto_check.message) : '') +
                (i.latest.command_log ? '</p><p><b>Commands and observed output:</b> '+htmlEscape_(i.latest.command_log) : '') +
                '</p><p><b>Learned:</b> ' +
                htmlEscape_(i.latest.learned) +
                '</p><p><b>Challenge:</b> ' +
                htmlEscape_(i.latest.challenge) +
                '</p><p><b>Next step:</b> ' +
                htmlEscape_(i.latest.next_step) +
                '</p>' +
                (i.latest.assessment_snapshot ? '<h3>Assessment at submission</h3><p>' + htmlEscape_(i.latest.assessment_snapshot.instructions) + '</p><p><b>Rubric:</b> ' + htmlEscape_(i.latest.assessment_snapshot.rubric) + '</p>' : '') +
                (i.latest.repository_url
                  ? '<p><a href="' +
                    htmlEscape_(i.latest.repository_url) +
                    '">Repository evidence</a></p>'
                  : '')
              : '') +
            (i.practice ? '<p><b>Practice:</b> latest '+i.practice.score+'/'+i.practice.maximum+'; best '+i.practice.best_score+'/'+i.practice.best_maximum+'; completion target '+i.practice.pass_percent+'%. Practice is excluded from faculty-reviewed marks.</p>' : '') +
            (i.completion_credit ? '<p><b>Earlier completion retained:</b> '+i.completion_credit.score+'/'+i.completion_credit.maximum+' on quiz version '+htmlEscape_(i.completion_credit.quiz_version)+'. New quiz attempts are recorded separately.</p>' : '') +
            (i.review
              ? '<p><b>Faculty feedback:</b> ' + htmlEscape_(i.review.feedback) + '</p>'
              : '') +
            '</section>'
          );
        })
        .join('');
    var practice = records_(ctx, 'grades')
      .filter(function (g) {
        return g.student_id === sid;
      })
      .map(function (g) {
        return (
          '<li>' + htmlEscape_(g.title) + ': ' + g.score + '/' + g.maximum + ' (practice only)</li>'
        );
      })
      .join('');
    var practicals = records_(ctx, 'submissions')
      .filter(function (e) {
        return e.student_id === sid;
      })
      .map(function (e) {
        DriveApp.getFileById(e.file_id).makeCopy(
          'practical-' + e.submission_id + '.json',
          studentFolder,
        );
        if (e.attachment)
          DriveApp.getFileById(e.attachment.file_id).makeCopy(
            'practical-' + e.submission_id + '-' + e.attachment_name,
            studentFolder,
          );
        return (
          '<li>' +
          htmlEscape_(e.practical_id) +
          ': ' +
          htmlEscape_(e.state) +
          '; ' +
          htmlEscape_(e.feedback) +
          '</li>'
        );
      })
      .join('');
    var resourceActivity = records_(ctx,'progress').filter(function(p){return p.student_id===sid;}).map(function(p){
      var resource=table_(ctx,'resources').data[p.resource_id], current=resource&&p.file_id===resource.file_id&&p.resource_version===(resource.version||'');
      return '<li>'+htmlEscape_(resource?resource.title:p.resource_id)+': '+htmlEscape_(p.resource_version||'version not recorded')+'; '+(current?'current version viewed':'earlier activity')+'</li>';
    }).join('');
    var html =
      '<!doctype html><meta charset="utf-8"><title>Learning journey report</title><style>body{font:16px Arial,sans-serif;max-width:900px;margin:40px auto;color:#252b31}h1{color:#b0322c}section{border-top:1px solid #ddd;padding:16px 0}p{white-space:pre-wrap}small{color:#555}@media print{section{break-inside:avoid}}</style><h1>Learning journey report</h1><h2>' +
      htmlEscape_(student.name) +
      '</h2><p>' +
      htmlEscape_(student.hcl_id) +
      ' | ' +
      htmlEscape_(student.campus) +
      '</p><p>Generated ' +
      htmlEscape_(stamp) +
      '<br>Attendance: ' +
      a.present +
      '/' +
      a.eligible +
      ' eligible sessions; ' +
      a.unmarked +
      ' unmarked' + (a.penalty ? '; ' + a.penalty + ' deducted as a penalty' : '') + '. Completed milestones: ' +
      j.completed +
      '/' +
      j.assigned +
      '. Assessed marks: ' +
      (j.assessed_maximum ? j.score + '/' + j.assessed_maximum : 'Not assessed') +
      '.</p><small>HCL ID-only access does not verify student identity. These records describe submitted evidence and faculty reviews. Practice marks are excluded from milestone totals. Not assessed is not a zero mark. Planned checkpoints are not assigned work. Attendance is provisional when sessions are unmarked.</small>' +
      items +
      '<h2>Resource activity</h2><ul>'+resourceActivity+'</ul>'+
      '<h2>Practice history</h2><ul>' +
      practice +
      '</ul><h2>Practical review history</h2><ul>' +
      practicals +
      '</ul>';
    studentFolder.createFile(Utilities.newBlob(html, 'text/html', 'Learning-report.html'));
  });
  var summaryFile = folder.createFile(
    Utilities.newBlob('\ufeff' + csv_(summary), 'text/csv', 'Cohort-summary.csv'),
  );
  folder.createFile(
    Utilities.newBlob('\ufeff' + csv_(gradeRows), 'text/csv', 'Milestone-marks.csv'),
  );
  var row = {
    report_id: id,
    generated_at: stamp,
    student_count: students.length,
    folder_id: folder.getId(),
    summary_file_id: summaryFile.getId(),
  };
  put_(ctx, 'reports', id, row);
  return finishWrite_(ctx, 'faculty', 'generate_reports', id, {
    report: row,
    url: folder.getUrl(),
  });
}
function journeyRoute_(ctx, s, path, method, b) {
  var match;
  if (path === '/me/journey' && method === 'GET') {
    studentOnly_(s);
    return journeyData_(ctx, s.student_id);
  }
  if (path === '/me/journey/start' && method === 'POST') {
    studentOnly_(s);
    var m = table_(ctx, 'milestones').data[b.milestone_id];
    if (!m || !m.published) fail_(400, 'This milestone is not open.');
    var key = s.student_id + ':' + m.id,
      old = table_(ctx, 'journey_state').data[key];
    if (old) return old;
    var started = { student_id: s.student_id, milestone_id: m.id, started_at: now_() };
    put_(ctx, 'journey_state', key, started);
    return finishWrite_(ctx, s.student_id, 'start_milestone', m.id, started);
  }
  if (path === '/me/journey/submit' && method === 'POST') return submitJourney_(ctx, s, b);
  if ((match = path.match(/^\/journey\/entries\/([a-z0-9-]+)\/attachment$/)) && method === 'GET') {
    var e = table_(ctx, 'journey_entries').data[match[1]];
    if (!e || (s.role !== 'faculty' && e.student_id !== s.student_id) || !e.attachment)
      fail_(404, 'Attachment not found.');
    return blob_(DriveApp.getFileById(e.attachment.file_id));
  }
  if (path.indexOf('/admin/learning/') !== 0) return undefined;
  facultyOnly_(s);
  if (path === '/admin/learning/config' && method === 'GET')
    return {
      modules: records_(ctx, 'modules').sort(function (a, b) {
        return Number(a.number) - Number(b.number);
      }),
      quizzes: quizDefinitions_().map(function(q){return {id:q.id,version:q.version,title:q.title,pass_percent:q.pass_percent||0};}),
      save_receipts: records_(ctx,'settings').filter(function(r){return r.value==='save-receipt'&&(r.state==='PENDING'||r.state==='REVIEW_REQUIRED');}).slice(-30).map(function(r){return {key:r.key,state:r.state,path:r.path,started_at:r.started_at};}),
      milestones: records_(ctx, 'milestones').sort(function (a, b) {
        return a.sequence - b.sequence;
      }),
      resources: records_(ctx, 'resources'),
      reports: records_(ctx, 'reports'),
      reports_url: reportFolder_(ctx).getUrl(),
      materials_url: DriveApp.getFolderById(PORTAL_FOLDERS_.learning).getUrl(),
      source_url:
        'https://docs.google.com/spreadsheets/d/1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs/edit',
    };
  if (path === '/admin/learning/milestones' && method === 'POST') return saveMilestone_(ctx, b);
  if (path === '/admin/learning/resources' && method === 'POST') return saveResource_(ctx, b);
  if (path === '/admin/learning/review' && method === 'POST') return reviewJourney_(ctx, b);
  if (path === '/admin/learning/reports' && method === 'POST') return reportsGenerate_(ctx);
  if (path === '/admin/learning/cohort' && method === 'GET')
    return {
      students: records_(ctx, 'students').map(function (student) {
        return { student: safeStudent_(student), journey: journeyData_(ctx, student.student_id) };
      }),
      practice: records_(ctx, 'grades').map(function (r) {
        var g = Object.assign({}, r);
        delete g.artifact;
        delete g.file_id;
        return g;
      }),
    };
  fail_(404, 'Learning action not found.');
}

/* The original workbook is read-only. Faculty class entries use the private registry. */
function attendanceSource_() {
  return SpreadsheetApp.openById('1NdPTcvQpqCtierWFliab8bsVIlMa8rP4PV5dvevCYLs');
}
function attendanceFaculty_(ctx,requested,allowAll) {
  var s=ctx.faculty||{},own=s.faculty_id||'legacy',id=requested||own;
  if(s.faculty_id&&s.faculty_role!=='OWNER'&&id!==own)fail_(403,'Use your own faculty attendance.');
  if(id==='all'&&allowAll)return id;
  if(id!=='legacy'&&!facultyProfiles_(ctx).some(function(p){return p.faculty_id===id;}))fail_(400,'Select a faculty member.');
  if(id==='all')fail_(400,'Choose one faculty member to mark a class.');
  return id;
}
function attendanceModule_(ctx,id) {
  if(!/^m(?:[1-9]|1[0-9]|2[0-3])$/.test(String(id||'')))fail_(400,'Select the course module for this class.');
  var module=records_(ctx,'modules').find(function(m){return m.id===id;});
  return module?module.title:'Module '+id.slice(1);
}
function attendanceMatches_(c,faculty) {
  return faculty==='all'||(faculty==='legacy'?!c.faculty_id&&!c.module_id:c.faculty_id===faculty);
}
function attendanceClass_(ctx, b) {
  if (['GU', 'GCET'].indexOf(b.campus) < 0) fail_(400, 'Select GU or GCET.');
  var date = String(b.date || '');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    fail_(400, 'Select a valid class date.');
  var rows = attendanceSource_().getSheetByName(b.campus).getDataRange().getDisplayValues(),
    head = rows[0],
    index = -1,
    duration = null;
  if (head[0] !== 'Name' || head[1] !== 'ID')
    fail_(409, 'The source roster headings changed. Review the original workbook.');
  var faculty=attendanceFaculty_(ctx,b.faculty_id,false),scoped=faculty!=='legacy';
  // Faculty classes live in the registry, so workbook date columns must not block them.
  if (!scoped) head.slice(2).forEach(function (h, i) {
    if (!h) return;
    var p;
    try { p = attendanceHeader_(h); } catch (e) { return; } // Roster refresh names unreadable headings.
    if (p.date === date) {
      if (index >= 0) fail_(409, 'Duplicate class dates in the source.');
      index = i + 2;
      duration = p.duration_hours;
    }
  });
  var moduleId=scoped?String(b.module_id||''):'',
    moduleTitle=scoped?attendanceModule_(ctx,moduleId):'',
    person=scoped?facultyProfiles_(ctx).find(function(p){return p.faculty_id===faculty;}):null,
    classId=scoped?b.campus+':'+date+':'+faculty+':'+moduleId:b.campus+':'+date;
  var current = table_(ctx, 'class_sessions').data[classId],
    manual = current && current.origin === 'PORTAL',
    profiles = records_(ctx, 'students'),
    ledger = records_(ctx, 'attendance'),
    seen = {},
    students = [];
  if(scoped)duration=null;
  if (manual) duration = current.duration_hours;
  rows.slice(1).forEach(function (row) {
    if (
      !row.some(function (v) {
        return String(v).trim();
      })
    )
      return;
    var hcl = String(row[1] || '')
        .trim()
        .toUpperCase(),
      name = String(row[0] || '').trim();
    if (!name || !/^HCLTFP[0-9]+$/.test(hcl) || seen[hcl])
      fail_(409, 'Review the missing or duplicate source student ID.');
    seen[hcl] = true;
    var profile = profiles.find(function (p) {
      return p.hcl_id === hcl;
    });
    if (!profile) fail_(409, 'Refresh the attendance roster before marking a newly added student.');
    var saved =
        ledger.find(function (r) {
          // An approved attendance request counts even when the class came from the workbook.
          return (manual || r.request_id) && r.student_id === profile.student_id && r.date === date && (scoped?r.session_id===classId:!r.faculty_id&&!r.module_id);
        }),
      raw = saved ? saved.source_status : scoped||index < 0 ? '' : String(row[index] || '').trim();
    var states = {
      present: 'PRESENT',
      absent: 'ABSENT',
      '': 'UNMARKED',
      holiday: 'EXCLUDED',
      'no class': 'EXCLUDED',
      drop: 'DROP',
    };
    if (!(raw.toLowerCase() in states)) fail_(409, 'Review an unrecognized attendance status.');
    students.push({
      student_id: profile.student_id,
      hcl_id: hcl,
      name: name,
      state: states[raw.toLowerCase()],
      source_status: raw,
    });
  });
  if (!students.length) fail_(409, 'No source students were found.');
  return {
    date: date,
    session_id:classId,faculty_id:scoped?faculty:null,faculty_name:person?person.name:'Earlier attendance',module_id:moduleId,module_title:moduleTitle,
    campus: b.campus,
    column: index < 0 ? null : index + 1,
    exists: (!scoped&&index >= 0) || !!manual,
    duration_hours: duration,
    students: students,
    revision: hash_(
      JSON.stringify({
        head: scoped ? head.slice(0, 2) : head,
        source_cells: rows.map(function (r) {
          return index < 0 ? '' : r[index];
        }),
        manual_revision: manual ? current.updated_at : null,
        students: students,
      }),
    ),
  };
}
function attendanceClassPublic_(v) {
  return {
    date: v.date,
    campus: v.campus,
    session_id:v.session_id,faculty_id:v.faculty_id,faculty_name:v.faculty_name,module_id:v.module_id,module_title:v.module_title,
    duration_hours: v.duration_hours,
    exists: v.exists,
    revision: v.revision,
    students: v.students.map(function (s) {
      return { hcl_id: s.hcl_id, name: s.name, state: s.state, source_status: s.source_status };
    }),
  };
}
function attendanceRoute_(ctx, path, method, b) {
  var exportMatch = path.match(/^\/admin\/attendance\/export\/(GU|GCET)(?:\/([A-Za-z0-9-]+))?$/);
  if (exportMatch && method === 'GET') return attendanceExport_(ctx, exportMatch[1],attendanceFaculty_(ctx,exportMatch[2],true));
  if (path === '/admin/attendance/classes' && method === 'GET')
    return {
      faculty:(ctx.faculty&&ctx.faculty.faculty_id&&ctx.faculty.faculty_role!=='OWNER'?facultyProfiles_(ctx).filter(function(p){return p.faculty_id===ctx.faculty.faculty_id;}):[{faculty_id:'legacy',name:'Earlier attendance'}].concat(facultyProfiles_(ctx))).map(function(p){return {faculty_id:p.faculty_id,name:p.name};}),
      modules:Array.from({length:23},function(_,i){var id='m'+(i+1),m=records_(ctx,'modules').find(function(m){return m.id===id;});return {id:id,title:(i+1)+'. '+(m?m.title:'Module '+(i+1))};}),
      classes: records_(ctx, 'class_sessions').filter(function(c){return !ctx.faculty||!ctx.faculty.faculty_id||ctx.faculty.faculty_role==='OWNER'||c.faculty_id===ctx.faculty.faculty_id;})
        .map(function (c) {
          return { session_id:c.session_id,campus: c.campus, date: c.date, duration_hours: c.duration_hours,faculty_id:c.faculty_id||'legacy',faculty_name:c.faculty_name||'Earlier attendance',module_id:c.module_id||'',module_title:c.module_title||'' };
        })
        .sort(function (a, b) {
          return b.date.localeCompare(a.date);
        }),
    };
  if (path === '/admin/attendance/load' && method === 'POST')
    return attendanceClassPublic_(attendanceClass_(ctx, b));
  if (path === '/admin/attendance/save' && method === 'POST') {
    var hours = Number(b.duration_hours);
    if ([1, 1.5, 2, 2.5, 3].indexOf(hours) < 0) fail_(400, 'Select a class duration of 1, 1.5, 2, 2.5 or 3 hours.');
    syncRoster_(ctx, true, true);
    var view = attendanceClass_(ctx, b);
    if (!b.revision || b.revision !== view.revision)
      fail_(409, 'The roster or class changed. Reload the class before saving.');
    var input = b.students;
    if (!Array.isArray(input) || input.length !== view.students.length)
      fail_(400, 'Attendance must include every loaded student.');
    var states = {},
      values = {
        PRESENT: 'Present',
        ABSENT: 'Absent',
        UNMARKED: '',
        EXCLUDED: 'No Class',
        DROP: 'Drop',
      };
    input.forEach(function (s) {
      if (
        Object.prototype.hasOwnProperty.call(states, s.hcl_id) ||
        !Object.prototype.hasOwnProperty.call(values, s.state)
      )
        fail_(400, 'Use one valid attendance status per student.');
      states[s.hcl_id] = s.state;
    });
    if (
      view.students.some(function (s) {
        return !Object.prototype.hasOwnProperty.call(states, s.hcl_id);
      })
    )
      fail_(409, 'The student list changed. Reload the class.');
    var stamp = now_(),
      id = view.session_id,
      folder = folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.admin), 'Class attendance'),view.campus);
    if(view.faculty_id)folder=folderChild_(folderChild_(folder,view.faculty_id),view.module_id);
    folder=folderChild_(folder,view.date);
    var artifact = jsonFile_(folder, Utilities.getUuid() + '.json', {
      session_id: id,
      campus: view.campus,
      date: view.date,
      faculty_id:view.faculty_id,faculty_name:view.faculty_name,module_id:view.module_id,module_title:view.module_title,
      duration_hours: hours,
      students: input,
      saved_at: stamp,
      actor: ctx.actor || 'faculty',
    });
    var existing = records_(ctx, 'attendance');
    view.students.forEach(function (s) {
      var old = existing.find(function (r) {
          return r.student_id === s.student_id && r.date === view.date && (view.faculty_id?r.session_id===id:!r.faculty_id&&!r.module_id);
        }),
        key = old ? old.attendance_id : s.student_id + ':' + (view.faculty_id?id:view.date),
        raw = states[s.hcl_id] === s.state ? s.source_status : values[states[s.hcl_id]];
      put_(ctx, 'attendance', key, {
        attendance_id: key,
        student_id: s.student_id,
        session_id: id,
        date: view.date,
        faculty_id:view.faculty_id,faculty_name:view.faculty_name,module_id:view.module_id,module_title:view.module_title,
        status: states[s.hcl_id] === 'DROP' ? 'UNMARKED' : states[s.hcl_id],
        source_status: raw,
        duration_hours: hours,
        origin: 'PORTAL',
        request_id: old && states[s.hcl_id] === 'PRESENT' ? old.request_id || null : null,
        updated_at: stamp,
      });
      if (states[s.hcl_id] === 'DROP') {
        var p = table_(ctx, 'students').data[s.student_id];
        p.enrollment_review_required = true;
        put_(ctx, 'students', s.student_id, p);
      }
    });
    put_(ctx, 'class_sessions', id, {
      session_id: id,
      campus: view.campus,
      date: view.date,
      faculty_id:view.faculty_id,faculty_name:view.faculty_name,module_id:view.module_id,module_title:view.module_title,
      duration_hours: hours,
      source_column: view.column,
      origin: 'PORTAL',
      updated_at: stamp,
      file_id: artifact.file_id,
      artifact: artifact,
    });
    return finishWrite_(ctx, 'faculty', 'save_class_attendance', id, {
      message:
        'Class attendance saved in the portal Sheet and Drive. Student dashboards are updated.',
      class: attendanceClassPublic_(attendanceClass_(ctx, b)),
    });
  }
  fail_(404, 'Attendance action not found.');
}
function attendanceExport_(ctx, campus,faculty) {
  faculty=faculty||'legacy';
  var students = records_(ctx, 'students').filter(function(s){return s.campus === campus && reportableStudent_(s);})
    .sort(function(a,b){return a.name.localeCompare(b.name) || a.hcl_id.localeCompare(b.hcl_id);});
  var ids = {}; students.forEach(function(s){ids[s.student_id]=true;});
  var entries = records_(ctx, 'attendance').filter(function(a){return ids[a.student_id]&&attendanceMatches_(a,faculty);}), columns = {}, values = {};
  var key=function(c){return c.faculty_id?c.session_id:c.date;};
  records_(ctx, 'class_sessions').filter(function(c){return c.campus === campus&&attendanceMatches_(c,faculty);}).forEach(function(c){columns[key(c)]=c;});
  entries.forEach(function(a){columns[key(a)]=columns[key(a)]||a; values[a.student_id+':'+key(a)]=a;});
  var ordered=Object.keys(columns).sort(function(a,b){return columns[a].date.localeCompare(columns[b].date)||a.localeCompare(b);}), labels={PRESENT:'Present',ABSENT:'Absent',EXCLUDED:'No class',UNMARKED:'',DROP:'Drop'};
  return {campus:campus,faculty_id:faculty,dates:ordered.map(function(k){return columns[k].date;}),column_labels:ordered.map(function(k){var c=columns[k];return c.date.split('-').reverse().join('-')+(c.faculty_id?' · Module '+String(c.module_id).slice(1)+' · '+c.faculty_name:faculty==='all'?' · Earlier attendance':'');}),rows:students.map(function(s){return {name:s.name,hcl_id:s.hcl_id,penalty:attendancePenalty_(ctx,s.student_id),statuses:ordered.map(function(d){
    var a=values[s.student_id+':'+d]; if(!a)return '';
    if(String(a.source_status||'').toLowerCase()==='drop')return 'Drop';
    if(String(a.source_status||'').toLowerCase()==='holiday')return 'Holiday';
    return labels[a.status] === undefined ? '' : labels[a.status];
  })};})};
}

/* Students ask for attendance on classes they missed. Every request is one row in
 * the private attendance_requests Sheet. Marks change only after a faculty decision. */
PORTAL_SCHEMA_.attendance_requests = ['request_id','student_id','hcl_id','name','campus','dates','reason','state','submitted_at','reviewed_at','reviewer','note','penalty_classes'];
var ATTENDANCE_PENALTY_ = 2;

function attendanceRequestTable_(ctx) {
  if (ctx.book.getSheetByName('attendance_requests')) return;
  var sh = ctx.book.insertSheet('attendance_requests'), headers = ['record_id'].concat(PORTAL_SCHEMA_.attendance_requests, ['record_json']);
  sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sh.setFrozenRows(1); sh.setHiddenGridlines(true); sh.setColumnWidths(2, headers.length - 2, 155);
  sh.hideColumns(1); sh.hideColumns(headers.length);
}
// Reads run without the script lock, so they never create the Sheet.
function attendanceRequests_(ctx) {
  return ctx.book.getSheetByName('attendance_requests') ? records_(ctx, 'attendance_requests') : [];
}
function attendancePenalty_(ctx, studentId) {
  return attendanceRequests_(ctx).reduce(function (n, r) { return n + (r.student_id === studentId && r.state === 'REJECTED' ? r.penalty_classes || 0 : 0); }, 0);
}
function attendanceRequestable_(a) {
  return (a.status === 'ABSENT' || a.status === 'UNMARKED') && String(a.source_status || '').toLowerCase() !== 'drop';
}
function attendanceRequestPublic_(r) {
  return { request_id: r.request_id, reason: r.reason, state: r.state, submitted_at: r.submitted_at, reviewed_at: r.reviewed_at || null, note: r.note || '', penalty_classes: r.penalty_classes || 0,
    classes: r.classes.map(function (c) { return { attendance_id: c.attendance_id, date: c.date, module_id: c.module_id || '', faculty_name: c.faculty_name || '', granted: c.granted === undefined ? null : c.granted }; }) };
}
function studentAttendanceRequests_(ctx, studentId) {
  var rows = attendanceRequests_(ctx).filter(function (r) { return r.student_id === studentId; }), used = {};
  // One request per class. A rejected class needs a faculty decision to open again.
  rows.forEach(function (r) { if (r.state !== 'WITHDRAWN') r.classes.forEach(function (c) { used[c.attendance_id] = true; }); });
  return {
    penalty_per_request: ATTENDANCE_PENALTY_,
    available: records_(ctx, 'attendance').filter(function (a) { return a.student_id === studentId && attendanceRequestable_(a) && !used[a.attendance_id]; })
      .map(function (a) { return { attendance_id: a.attendance_id, date: a.date, status: a.status, module_id: a.module_id || '', module_title: a.module_title || '', faculty_name: a.faculty_name || '' }; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); }),
    requests: rows.map(attendanceRequestPublic_).sort(function (a, b) { return b.submitted_at.localeCompare(a.submitted_at); }),
  };
}
// Faculty handle requests made up only of their own classes. The owner handles every request.
function attendanceRequestScope_(s, r) {
  return !s.faculty_id || s.faculty_role === 'OWNER' || r.classes.every(function (c) { return c.faculty_id === s.faculty_id; });
}
function attendanceRequestRoute_(ctx, s, path, method, b) {
  if (path === '/me/attendance/requests' && method === 'POST') { studentOnly_(s); return submitAttendanceRequest_(ctx, s, b); }
  if (path === '/me/attendance/requests/withdraw' && method === 'POST') { studentOnly_(s); return withdrawAttendanceRequest_(ctx, s, b); }
  if (path === '/admin/attendance/requests' && method === 'GET') {
    facultyOnly_(s);
    var students = table_(ctx, 'students').data;
    return { penalty_per_request: ATTENDANCE_PENALTY_, requests: attendanceRequests_(ctx).filter(function (r) { return r.state !== 'WITHDRAWN' && attendanceRequestScope_(s, r); }).map(function (r) {
      var p = students[r.student_id] || {};
      return Object.assign(attendanceRequestPublic_(r), { name: p.name || r.name, hcl_id: r.hcl_id, campus: p.campus || r.campus, reviewer: r.reviewer || '' });
    }).sort(function (a, b) { return b.submitted_at.localeCompare(a.submitted_at); }) };
  }
  if (path === '/admin/attendance/requests/review' && method === 'POST') { facultyOnly_(s); return reviewAttendanceRequest_(ctx, s, b); }
  if (path === '/admin/attendance/requests/reopen' && method === 'POST') { facultyOnly_(s); return reopenAttendanceRequest_(ctx, s, b); }
  return undefined;
}
function submitAttendanceRequest_(ctx, s, b) {
  var ids = b.attendance_ids, reason = String(b.reason || '').trim(), seen = {};
  if (!Array.isArray(ids) || !ids.length || ids.length > 30) fail_(400, 'Select at least one class you missed.');
  if (reason.length < 20 || reason.length > 1500) fail_(400, 'Explain your reason in 20 to 1,500 characters.');
  if (b.confirm_true !== true) fail_(400, 'Confirm that your reason is true before you send the request.');
  attendanceRequestTable_(ctx);
  var available = studentAttendanceRequests_(ctx, s.student_id).available;
  var classes = ids.map(function (id) {
    var open = available.find(function (a) { return a.attendance_id === id; });
    if (!open || seen[id]) fail_(400, 'One of these classes can no longer be requested. Reload your attendance and select again.');
    seen[id] = true;
    var a = table_(ctx, 'attendance').data[id];
    return { attendance_id: id, date: a.date, module_id: a.module_id || '', faculty_id: a.faculty_id || null, faculty_name: a.faculty_name || '' };
  }).sort(function (a, b) { return a.date.localeCompare(b.date); });
  var student = table_(ctx, 'students').data[s.student_id], id = Utilities.getUuid();
  put_(ctx, 'attendance_requests', id, { request_id: id, student_id: s.student_id, hcl_id: student.hcl_id, name: student.name, campus: student.campus,
    dates: classes.map(function (c) { return c.date.split('-').reverse().join('-'); }).join(', '), reason: reason, state: 'PENDING', submitted_at: now_(), confirmed_true: true, penalty_classes: 0, classes: classes, history: [] });
  return finishWrite_(ctx, s.student_id, 'request_attendance', id, studentAttendanceRequests_(ctx, s.student_id));
}
function attendanceRequestRow_(ctx, id, state) {
  attendanceRequestTable_(ctx);
  var data = table_(ctx, 'attendance_requests').data, key = String(id || ''), r = Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
  if (!r) fail_(404, 'Attendance request not found.');
  if (state && r.state !== state) fail_(409, 'This request has already been decided. Reload the list.');
  return JSON.parse(JSON.stringify(r));
}
function withdrawAttendanceRequest_(ctx, s, b) {
  var r = attendanceRequestRow_(ctx, b.request_id);
  if (r.student_id !== s.student_id) fail_(404, 'Attendance request not found.');
  if (r.state !== 'PENDING') fail_(409, 'Faculty has already decided this request.');
  r.state = 'WITHDRAWN'; r.reviewed_at = now_();
  put_(ctx, 'attendance_requests', r.request_id, r);
  return finishWrite_(ctx, s.student_id, 'withdraw_attendance_request', r.request_id, studentAttendanceRequests_(ctx, s.student_id));
}
function reviewAttendanceRequest_(ctx, s, b) {
  var r = attendanceRequestRow_(ctx, b.request_id, 'PENDING'), note = String(b.note || '').trim(), approve = b.decision === 'APPROVE', granted = b.attendance_ids || [], stamp = now_();
  if (!attendanceRequestScope_(s, r)) fail_(403, 'Only the owner can decide this request.');
  if (['APPROVE', 'REJECT', 'REJECT_WITH_PENALTY'].indexOf(b.decision) < 0) fail_(400, 'Choose a decision for this request.');
  if (note.length > 1000) fail_(400, 'Keep the note under 1,000 characters.');
  if (!approve && !note) fail_(400, 'Write a short note so the student knows why the request was rejected.');
  if (approve && (!Array.isArray(granted) || !granted.length || granted.some(function (id) { return !r.classes.some(function (c) { return c.attendance_id === id; }); }))) fail_(400, 'Select the classes to mark present.');
  var ledger = table_(ctx, 'attendance').data;
  // Check every class before the first write.
  if (approve) granted.forEach(function (id) {
    var a = ledger[id];
    if (!a || (a.status !== 'PRESENT' && !attendanceRequestable_(a))) fail_(400, 'The class on ' + r.classes.find(function (c) { return c.attendance_id === id; }).date + ' is no longer an absence. Untick it and try again.');
  });
  r.classes.forEach(function (c) {
    c.granted = approve && granted.indexOf(c.attendance_id) >= 0;
    var a = ledger[c.attendance_id];
    if (!c.granted || a.status === 'PRESENT') return;
    c.before = { status: a.status, source_status: a.source_status, origin: a.origin || null };
    // PORTAL origin keeps a later workbook import from undoing the approval.
    put_(ctx, 'attendance', c.attendance_id, Object.assign({}, a, { status: 'PRESENT', source_status: 'Present', origin: 'PORTAL', request_id: r.request_id, updated_at: stamp }));
  });
  r.state = approve ? 'APPROVED' : 'REJECTED';
  r.penalty_classes = b.decision === 'REJECT_WITH_PENALTY' ? ATTENDANCE_PENALTY_ : 0;
  r.note = note; r.reviewed_at = stamp; r.reviewer = s.name || 'Faculty';
  r.history = (r.history || []).concat([{ decision: b.decision, note: note, at: stamp, actor: ctx.actor }]).slice(-20);
  put_(ctx, 'attendance_requests', r.request_id, r);
  return finishWrite_(ctx, 'faculty', 'review_attendance_request', r.request_id, { state: r.state });
}
// Correct a wrong decision: restore the marks this request changed and drop any penalty.
function reopenAttendanceRequest_(ctx, s, b) {
  var r = attendanceRequestRow_(ctx, b.request_id), stamp = now_();
  if (!attendanceRequestScope_(s, r)) fail_(403, 'Only the owner can change this request.');
  if (['APPROVED', 'REJECTED'].indexOf(r.state) < 0) fail_(409, 'This request is not decided. Reload the list.');
  r.classes.forEach(function (c) {
    var a = table_(ctx, 'attendance').data[c.attendance_id];
    // Leave the mark alone if faculty edited the class after the approval.
    if (c.before && a && a.request_id === r.request_id && a.status === 'PRESENT')
      put_(ctx, 'attendance', c.attendance_id, Object.assign({}, a, c.before, { request_id: null, updated_at: stamp }));
    delete c.before; delete c.granted;
  });
  r.state = 'PENDING'; r.penalty_classes = 0; r.reviewed_at = null; r.reviewer = ''; r.note = '';
  r.history = (r.history || []).concat([{ decision: 'REOPEN', at: stamp, actor: ctx.actor }]).slice(-20);
  put_(ctx, 'attendance_requests', r.request_id, r);
  return finishWrite_(ctx, 'faculty', 'reopen_attendance_request', r.request_id, { state: r.state });
}

/* Capstone project sign-up and GitHub repository access.
 * A student picks one project pod and gives a GitHub username. The server
 * checks the username and the pod size, saves the choice, then sends a
 * collaborator invite to the pod repository. The GitHub token stays in the
 * private Script Property GITHUB_TOKEN and is never sent to the browser.
 *
 * Script Properties (all optional except GITHUB_TOKEN for invites):
 *   GITHUB_TOKEN    fine-grained token with Administration read and write on the pod repos
 *   GITHUB_ORG      owner of the pod repos (default gu-code-dev)
 *   POD_CAPACITY    students per pod (default 5)
 *   PROJECT_SIGNUP  "closed" stops new sign-ups (default open)
 *   PROJECT_LOCK_AT last time students can join, leave or switch pods
 *                   (ISO time, default 2026-12-22T23:59:00+05:30). After it,
 *                   only faculty can move students.
 */
Object.assign(PORTAL_SCHEMA_, {
  project_members: ['student_id', 'project_id', 'pod_id', 'repo', 'github_username', 'state', 'invite_status', 'joined_at', 'updated_at'],
  project_reviews: ['review_id', 'student_id', 'project_id', 'pod_id', 'repo', 'issue', 'pr_number', 'pr_url', 'state', 'submitted_at', 'checked_at', 'file_id'],
});

var PORTAL_PROJECTS_ = [
  { id: 'kisanmandi', title: 'KisanMandi', summary: 'A farm produce marketplace that shows farmers what their crop is worth before they sell.' },
  { id: 'parkeasy', title: 'ParkEasy', summary: 'Smart parking with live occupancy, demand forecasts and fair prices.' },
  { id: 'greencycle', title: 'GreenCycle', summary: 'Doorstep recycling with planned routes, a points ledger and fraud checks.' },
  { id: 'hireflow', title: 'HireFlow', summary: 'A career co-pilot for internships and jobs: clear matches, honest resumes, tidy applications.' },
  { id: 'gu-space', title: 'GU-space', summary: 'University chat for students and faculty: channels, search and AI catch-up.' },
  { id: 'newssnap', title: 'NewsSnap', summary: 'Multilingual news in 60-second snaps: one story, every source, your language.' },
];
var PORTAL_PODS_ = ['a', 'b'];
var GITHUB_USERNAME_ = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;

function projectSettings_() {
  var p = PropertiesService.getScriptProperties(), lockAt = p.getProperty('PROJECT_LOCK_AT') || '2026-12-22T23:59:00+05:30', lock = Date.parse(lockAt);
  return {
    org: p.getProperty('GITHUB_ORG') || 'gu-code-dev',
    capacity: Number(p.getProperty('POD_CAPACITY')) || 5,
    lock_at: lockAt,
    locked: !isNaN(lock) && Date.now() > lock,
    open: String(p.getProperty('PROJECT_SIGNUP') || 'open').toLowerCase() !== 'closed' && !(Date.now() > lock),
    token: p.getProperty('GITHUB_TOKEN') || '',
  };
}
function setupProjects_(ctx) {
  if (ctx.book.getSheetByName('project_members')) return;
  // Reads run without the script lock, so two first visits could race here.
  try { ctx.book.insertSheet('project_members'); } catch (e) { if (ctx.book.getSheetByName('project_members')) return; throw e; }
  var sh = ctx.book.getSheetByName('project_members'),
    headers = ['record_id'].concat(PORTAL_SCHEMA_.project_members, ['record_json']);
  sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  sh.setHiddenGridlines(true);
  sh.setColumnWidths(2, headers.length - 2, 155);
  sh.hideColumns(1);
  sh.hideColumns(headers.length);
}
function projectMembers_(ctx) {
  setupProjects_(ctx);
  return records_(ctx, 'project_members').filter(function (m) { return m.state === 'JOINED'; });
}
function podRepo_(settings, projectId, podId) { return settings.org + '/' + projectId + '-pod-' + podId; }
function podLabel_(podId) { return 'Pod ' + podId.toUpperCase(); }

function github_(settings, method, path, payload) {
  if (!settings.token) return { code: 0, body: null };
  var options = {
    method: method,
    muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + settings.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
  };
  if (payload) { options.contentType = 'application/json'; options.payload = JSON.stringify(payload); }
  var r = UrlFetchApp.fetch('https://api.github.com' + path, options), text = r.getContentText(), body = null;
  try { body = text ? JSON.parse(text) : null; } catch (e) { body = null; }
  return { code: r.getResponseCode(), body: body };
}
function inviteMessage_(code) {
  if (code === 0) return 'Invite waiting: the course lead has not connected GitHub yet.';
  if (code === 401) return 'Invite failed: the course GitHub token is invalid or expired. Tell your instructor.';
  if (code === 403) return 'Invite failed: GitHub refused the request. Tell your instructor.';
  if (code === 404) return 'Invite failed: the repository or user was not found. Tell your instructor.';
  if (code === 422) return 'Invite failed: GitHub limit reached for today. Try again tomorrow.';
  return 'Invite failed: GitHub did not answer. Try again in a few minutes.';
}
// Sends (or resends) the invite. 201 = invite sent, 204 = already has access.
function sendInvite_(settings, member) {
  var res = github_(settings, 'PUT', '/repos/' + member.repo + '/collaborators/' + encodeURIComponent(member.github_username), { permission: 'push' });
  if (res.code === 201) { member.invite_status = 'INVITED'; member.invite_error = ''; }
  else if (res.code === 204) { member.invite_status = 'ACTIVE'; member.invite_error = ''; }
  else { member.invite_status = res.code === 0 ? 'WAITING' : 'FAILED'; member.invite_error = inviteMessage_(res.code); }
  member.invite_checked_at = now_();
  return member;
}
// 204 = the student accepted and now has access.
function checkAccess_(settings, member) {
  var res = github_(settings, 'GET', '/repos/' + member.repo + '/collaborators/' + encodeURIComponent(member.github_username));
  if (res.code === 204) { member.invite_status = 'ACTIVE'; member.invite_error = ''; }
  member.invite_checked_at = now_();
  return member;
}
function safeMember_(m) {
  return { project_id: m.project_id, pod_id: m.pod_id, repo: m.repo, github_username: m.github_username, invite_status: m.invite_status, invite_error: m.invite_error || '', joined_at: m.joined_at };
}
function projectView_(ctx, s) {
  var settings = projectSettings_(), members = projectMembers_(ctx), mine = members.find(function (m) { return m.student_id === s.student_id; }), students = table_(ctx, 'students').data;
  var projects = PORTAL_PROJECTS_.map(function (p) {
    return Object.assign({}, p, {
      pods: PORTAL_PODS_.map(function (pod) {
        // Names only (no HCL IDs or GitHub usernames), so students can join friends.
        var inPod = members.filter(function (m) { return m.project_id === p.id && m.pod_id === pod; }), taken = inPod.length;
        var names = inPod.map(function (m) { return (students[m.student_id] || {}).name || 'Student'; }).sort();
        return { id: pod, label: podLabel_(pod), repo: podRepo_(settings, p.id, pod), taken: taken, capacity: settings.capacity, full: taken >= settings.capacity, members: names };
      }),
    });
  });
  var team = mine ? members.filter(function (m) { return m.project_id === mine.project_id && m.pod_id === mine.pod_id; }).map(function (m) {
    var st = students[m.student_id] || {};
    return { name: st.name || 'Student', github_username: m.github_username, invite_status: m.invite_status, you: m.student_id === s.student_id };
  }) : [];
  return { open: settings.open, locked: settings.locked, lock_at: settings.lock_at, capacity: settings.capacity, org: settings.org, projects: projects, membership: mine ? safeMember_(mine) : null, team: team, reviews: mine ? projectReviews_(ctx, mine.repo) : [] };
}
function projectSummary_(ctx, studentId) {
  var m = projectMembers_(ctx).find(function (x) { return x.student_id === studentId; });
  if (!m) return null;
  var p = PORTAL_PROJECTS_.find(function (x) { return x.id === m.project_id; }) || { title: m.project_id };
  return { title: p.title, pod: podLabel_(m.pod_id), repo: m.repo, invite_status: m.invite_status };
}
function joinProject_(ctx, s, b) {
  studentOnly_(s);
  var settings = projectSettings_();
  if (settings.locked) fail_(403, 'Pod choices are locked. Ask your instructor to make changes.');
  if (!settings.open) fail_(403, 'Project sign-up is closed. Ask your instructor.');
  var project = PORTAL_PROJECTS_.find(function (p) { return p.id === b.project_id; }), pod = String(b.pod_id || '').toLowerCase();
  if (!project || PORTAL_PODS_.indexOf(pod) < 0) fail_(400, 'Choose a project and a pod.');
  var user = String(b.github_username || '').trim().replace(/^@/, '');
  if (!GITHUB_USERNAME_.test(user)) fail_(400, 'Enter a valid GitHub username, for example octocat.');
  setupProjects_(ctx);
  var t = table_(ctx, 'project_members'), members = projectMembers_(ctx);
  if (members.some(function (m) { return m.student_id === s.student_id; })) fail_(409, 'You are already in a pod. Leave it first to join another.');
  if (members.some(function (m) { return m.github_username.toLowerCase() === user.toLowerCase(); })) fail_(409, 'This GitHub username is already used by another student.');
  var taken = members.filter(function (m) { return m.project_id === project.id && m.pod_id === pod; }).length;
  if (taken >= settings.capacity) fail_(409, podLabel_(pod) + ' of ' + project.title + ' is full. Choose another pod.');
  if (settings.token) {
    var check = github_(settings, 'GET', '/users/' + encodeURIComponent(user));
    if (check.code === 404) fail_(400, 'GitHub has no user named ' + user + '. Check the spelling.');
    if (check.code === 200 && check.body && check.body.login) user = check.body.login;
  }
  var stamp = now_(), old = t.data[s.student_id] || {};
  var member = { student_id: s.student_id, project_id: project.id, pod_id: pod, repo: podRepo_(settings, project.id, pod), github_username: user,
    state: 'JOINED', invite_status: 'WAITING', invite_error: '', joined_at: stamp, updated_at: stamp, history: (old.history || []).slice(-10) };
  // Save the seat first, so a GitHub outage never loses the student's choice.
  put_(ctx, 'project_members', s.student_id, member);
  sendInvite_(settings, member);
  put_(ctx, 'project_members', s.student_id, member);
  finishWrite_(ctx, s.student_id, 'join_project', member.repo, safeMember_(member));
  return projectView_(ctx, s);
}
function refreshInvite_(ctx, s) {
  studentOnly_(s);
  var settings = projectSettings_(), member = projectMembers_(ctx).find(function (m) { return m.student_id === s.student_id; });
  if (!member) fail_(404, 'You have not joined a project yet.');
  if (member.invite_status === 'WAITING' || member.invite_status === 'FAILED') sendInvite_(settings, member);
  else if (member.invite_status === 'INVITED') checkAccess_(settings, member);
  member.updated_at = now_();
  put_(ctx, 'project_members', s.student_id, member);
  finishWrite_(ctx, s.student_id, 'refresh_project_invite', member.repo, safeMember_(member));
  return projectView_(ctx, s);
}
function facultyProjects_(ctx) {
  var settings = projectSettings_(), members = projectMembers_(ctx), students = table_(ctx, 'students').data;
  var inPod = {}; members.forEach(function (m) { inPod[m.student_id] = true; });
  var roster = records_(ctx, 'students').filter(reportableStudent_);
  var notJoined = roster.filter(function (st) { return !inPod[st.student_id]; })
    .map(function (st) { return { student_id: st.student_id, hcl_id: st.hcl_id, name: st.name, campus: st.campus }; })
    .sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
  return {
    open: settings.open, locked: settings.locked, lock_at: settings.lock_at, capacity: settings.capacity, org: settings.org, token_set: !!settings.token,
    total_students: roster.length,
    joined_students: roster.length - notJoined.length,
    not_joined: notJoined,
    pods: PORTAL_PROJECTS_.reduce(function (out, p) {
      return out.concat(PORTAL_PODS_.map(function (pod) {
        return { project_id: p.id, title: p.title, pod_id: pod, label: podLabel_(pod), repo: podRepo_(settings, p.id, pod), reviews: projectReviews_(ctx, podRepo_(settings, p.id, pod)),
          members: members.filter(function (m) { return m.project_id === p.id && m.pod_id === pod; }).map(function (m) {
            var st = students[m.student_id] || {};
            return Object.assign(safeMember_(m), { student_id: m.student_id, hcl_id: st.hcl_id, name: st.name, campus: st.campus });
          }) };
      }));
    }, []),
  };
}
// Removes repository access and cancels a pending invite. Best effort: the
// seat is freed even if GitHub is down; faculty can tidy GitHub by hand.
function revokeAccess_(settings, member) {
  if (!settings.token) return false;
  github_(settings, 'DELETE', '/repos/' + member.repo + '/collaborators/' + encodeURIComponent(member.github_username));
  var invites = github_(settings, 'GET', '/repos/' + member.repo + '/invitations?per_page=100');
  (Array.isArray(invites.body) ? invites.body : []).forEach(function (i) {
    if (i && i.invitee && String(i.invitee.login).toLowerCase() === member.github_username.toLowerCase()) github_(settings, 'DELETE', '/repos/' + member.repo + '/invitations/' + i.id);
  });
  return true;
}
function vacate_(ctx, settings, member, by) {
  var revoked = revokeAccess_(settings, member), stamp = now_();
  member.history = (member.history || []).concat([{ project_id: member.project_id, pod_id: member.pod_id, github_username: member.github_username, removed_at: stamp, removed_by: by }]).slice(-10);
  member.state = 'REMOVED'; member.updated_at = stamp;
  put_(ctx, 'project_members', member.student_id, member);
  return revoked;
}
function removeMember_(ctx, b) {
  var settings = projectSettings_(), t = table_(ctx, 'project_members'), member = t.data[String(b.student_id || '')];
  if (!member || member.state !== 'JOINED') fail_(404, 'This student is not in a pod.');
  var revoked = vacate_(ctx, settings, member, 'faculty');
  return finishWrite_(ctx, 'faculty', 'remove_project_member', member.student_id, { message: revoked ? 'Seat freed and repository access removed.' : 'Seat freed.' });
}
function leaveProject_(ctx, s) {
  studentOnly_(s);
  var settings = projectSettings_();
  if (settings.locked) fail_(403, 'Pod choices are locked. Ask your instructor to make changes.');
  var member = projectMembers_(ctx).find(function (m) { return m.student_id === s.student_id; });
  if (!member) fail_(404, 'You have not joined a project yet.');
  vacate_(ctx, settings, member, 'student');
  finishWrite_(ctx, s.student_id, 'leave_project', member.repo, { left: member.repo });
  return projectView_(ctx, s);
}
// Faculty can move a student at any time, also after the lock. Capacity still applies.
function moveMember_(ctx, b) {
  var settings = projectSettings_(), t = table_(ctx, 'project_members'), member = t.data[String(b.student_id || '')];
  if (!member || member.state !== 'JOINED') fail_(404, 'This student is not in a pod.');
  var project = PORTAL_PROJECTS_.find(function (p) { return p.id === b.project_id; }), pod = String(b.pod_id || '').toLowerCase();
  if (!project || PORTAL_PODS_.indexOf(pod) < 0) fail_(400, 'Choose a project and a pod.');
  if (member.project_id === project.id && member.pod_id === pod) fail_(400, 'The student is already in this pod.');
  var taken = projectMembers_(ctx).filter(function (m) { return m.project_id === project.id && m.pod_id === pod; }).length;
  if (taken >= settings.capacity) fail_(409, podLabel_(pod) + ' of ' + project.title + ' is full.');
  revokeAccess_(settings, member);
  var stamp = now_();
  member.history = (member.history || []).concat([{ project_id: member.project_id, pod_id: member.pod_id, github_username: member.github_username, removed_at: stamp, removed_by: 'faculty-move' }]).slice(-10);
  member.project_id = project.id; member.pod_id = pod; member.repo = podRepo_(settings, project.id, pod);
  member.invite_status = 'WAITING'; member.invite_error = ''; member.joined_at = stamp; member.updated_at = stamp;
  put_(ctx, 'project_members', member.student_id, member);
  sendInvite_(settings, member);
  put_(ctx, 'project_members', member.student_id, member);
  return finishWrite_(ctx, 'faculty', 'move_project_member', member.student_id, { message: 'Moved to ' + project.title + ' ' + podLabel_(pod) + '.' });
}
function refreshAllInvites_(ctx) {
  var settings = projectSettings_();
  if (!settings.token) fail_(400, 'Add GITHUB_TOKEN to Script Properties first.');
  projectMembers_(ctx).forEach(function (m) {
    if (m.invite_status === 'WAITING' || m.invite_status === 'FAILED') sendInvite_(settings, m);
    else if (m.invite_status === 'INVITED') checkAccess_(settings, m);
    else return;
    m.updated_at = now_();
    put_(ctx, 'project_members', m.student_id, m);
  });
  finishWrite_(ctx, 'faculty', 'refresh_project_invites', 'all', { refreshed: true });
  return facultyProjects_(ctx);
}
function projectRoute_(ctx, s, path, method, b) {
  if (path === '/me/project/reviews' && method === 'POST') return addProjectReview_(ctx, s, b);
  if (path === '/me/project/reviews/refresh' && method === 'POST') { studentOnly_(s); return refreshProjectReview_(ctx, s, b); }
  if (path === '/admin/projects/reviews/refresh' && method === 'POST') { facultyOnly_(s); return refreshProjectReview_(ctx, s, b); }
  if (path === '/me/project' && method === 'GET') { studentOnly_(s); return projectView_(ctx, s); }
  if (path === '/me/project/join' && method === 'POST') return joinProject_(ctx, s, b);
  if (path === '/me/project/refresh' && method === 'POST') return refreshInvite_(ctx, s);
  if (path === '/me/project/leave' && method === 'POST') return leaveProject_(ctx, s);
  if (path === '/admin/projects' && method === 'GET') { facultyOnly_(s); return facultyProjects_(ctx); }
  if (path === '/admin/projects/remove' && method === 'POST') { facultyOnly_(s); return removeMember_(ctx, b); }
  if (path === '/admin/projects/move' && method === 'POST') { facultyOnly_(s); return moveMember_(ctx, b); }
  if (path === '/admin/projects/refresh' && method === 'POST') { facultyOnly_(s); return refreshAllInvites_(ctx); }
  return undefined;
}

function setupProjectReviews_(ctx) {
  if (ctx.book.getSheetByName('project_reviews')) return;
  try { ctx.book.insertSheet('project_reviews'); } catch (e) { if (ctx.book.getSheetByName('project_reviews')) return; throw e; }
  var sheet = ctx.book.getSheetByName('project_reviews'), headers = ['record_id'].concat(PORTAL_SCHEMA_.project_reviews, ['record_json']);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sheet.setFrozenRows(1); sheet.setHiddenGridlines(true); sheet.setColumnWidths(2, headers.length - 2, 155);
  sheet.hideColumns(1); sheet.hideColumns(headers.length);
}
function projectReviews_(ctx, repo) {
  setupProjectReviews_(ctx);
  var students = table_(ctx, 'students').data;
  return records_(ctx, 'project_reviews').filter(function (r) { return r.repo === repo; }).map(function (r) {
    return { review_id: r.review_id, issue: r.issue, pr_number: r.pr_number, pr_url: r.pr_url, state: r.state,
      name: (students[r.student_id] || {}).name || 'Student', github_username: r.github_username,
      submitted_at: r.submitted_at, checked_at: r.checked_at };
  }).sort(function (a, b) { return b.submitted_at.localeCompare(a.submitted_at); });
}
function projectMemberForReview_(ctx, s) {
  studentOnly_(s);
  var member = projectMembers_(ctx).find(function (m) { return m.student_id === s.student_id; });
  if (!member) fail_(403, 'Join a project pod before you add a PR.');
  if (member.invite_status !== 'ACTIVE') fail_(403, 'Accept your pod invitation and click Check access first.');
  return member;
}
function readProjectPull_(repo, number) {
  var settings = projectSettings_(), path = '/repos/' + repo + '/pulls/' + number;
  var response;
  try {
    response = github_(settings, 'GET', path);
    // Pod repositories are public. A token used for invitations may lack PR
    // read permission; use an unauthenticated public read in that case.
    if ([0, 401, 403, 404].indexOf(response.code) >= 0) {
      var result = UrlFetchApp.fetch('https://api.github.com' + path, {method:'get',muteHttpExceptions:true,
        headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});
      response = {code:result.getResponseCode(),body:JSON.parse(result.getContentText())};
    }
  } catch (e) { fail_(503, 'GitHub could not check this PR. Please try again in a few minutes.'); }
  if (response.code === 404) fail_(400, 'GitHub could not find this PR. Check the link.');
  if (response.code !== 200 || !response.body) fail_(503, 'GitHub could not check this PR. Please try again in a few minutes.');
  var pr = response.body;
  if (Number(pr.number) !== Number(number) || !pr.base || !pr.base.repo ||
      String(pr.base.repo.full_name).toLowerCase() !== repo.toLowerCase() || pr.base.ref !== 'dev')
    fail_(400, 'Choose a PR for your own pod with dev as its base branch.');
  if (!pr.user || !pr.user.login || ['open', 'closed'].indexOf(pr.state) < 0) fail_(503, 'GitHub returned incomplete PR details. Try again later.');
  return {github_username:pr.user.login,state:pr.merged_at ? 'MERGED' : pr.state === 'closed' ? 'CLOSED' : pr.draft ? 'DRAFT' : 'OPEN'};
}
function saveProjectReview_(ctx, s, row, operation) {
  var folder = folderChild_(folderChild_(folderChild_(DriveApp.getFolderById(PORTAL_FOLDERS_.submissions), row.student_id), 'Project PR reviews'), row.project_id + '-pod-' + row.pod_id);
  var evidence = jsonFile_(folder, 'PR-' + row.pr_number + '-' + Utilities.getUuid() + '.json', row);
  row.file_id = evidence.file_id; row.artifact = evidence;
  put_(ctx, 'project_reviews', row.review_id, row);
  var result = projectReviews_(ctx, row.repo).find(function (r) { return r.review_id === row.review_id; });
  return finishWrite_(ctx, s.student_id || 'faculty', operation, row.review_id, result);
}
function addProjectReview_(ctx, s, b) {
  var member = projectMemberForReview_(ctx, s), issue = String(b.issue || '').trim(), url = String(b.pr_url || '').trim();
  if (issue.length < 2 || issue.length > 120 || /[\x00-\x1f]/.test(issue)) fail_(400, 'Enter an issue, for example Issue 1. Use up to 120 characters.');
  var match = url.match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/pull\/([1-9][0-9]{0,8})\/?$/i);
  if (!match || (match[1] + '/' + match[2]).toLowerCase() !== member.repo.toLowerCase()) fail_(400, 'Paste a PR link from your own project pod.');
  setupProjectReviews_(ctx);
  var id = member.repo.toLowerCase() + ':' + match[3], old = table_(ctx, 'project_reviews').data[id];
  if (old) fail_(409, 'This PR is already in the pod list. Use Check status to update it.');
  var check = readProjectPull_(member.repo, match[3]);
  if (check.github_username.toLowerCase() !== member.github_username.toLowerCase()) fail_(403, 'Add a PR you opened with your registered GitHub account.');
  if (check.state !== 'OPEN') fail_(400, check.state === 'DRAFT' ? 'On GitHub, choose Ready for review first. Then add the PR here.' : 'This PR is already closed or merged. Add an open PR for review.');
  var stamp = now_(), row = {review_id:id,student_id:s.student_id,project_id:member.project_id,pod_id:member.pod_id,repo:member.repo,
    issue:issue,pr_number:Number(match[3]),pr_url:'https://github.com/' + member.repo + '/pull/' + match[3],
    github_username:check.github_username,state:check.state,submitted_at:stamp,checked_at:stamp};
  return saveProjectReview_(ctx, s, row, 'add_project_pr');
}
function refreshProjectReview_(ctx, s, b) {
  setupProjectReviews_(ctx);
  var row = table_(ctx, 'project_reviews').data[String(b.review_id || '')];
  if (!row) fail_(404, 'PR entry not found.');
  if (s.role !== 'faculty' && projectMemberForReview_(ctx, s).repo !== row.repo) fail_(404, 'PR entry not found.');
  var check = readProjectPull_(row.repo, row.pr_number), updated = Object.assign({}, row, {state:check.state,checked_at:now_()});
  if (check.github_username.toLowerCase() !== row.github_username.toLowerCase()) fail_(409, 'The PR author no longer matches this entry. Ask faculty to check it.');
  delete updated.file_id; delete updated.artifact;
  return saveProjectReview_(ctx, s, updated, 'refresh_project_pr');
}

/* Student passwords on top of HCL ID sign-in.
 * - No password yet: the student signs in with the HCL ID only, then must set
 *   a password and confirm the account is theirs before anything else.
 * - Password set: sign-in needs the HCL ID and the password.
 * - Faculty "Allow reset": the next sign-in works with the HCL ID only and
 *   forces a new password.
 * Only a salted, stretched SHA-256 hash is stored (in the accounts record),
 * never the password. The browser sends the password over HTTPS through
 * google.script.run; it is never logged or written to save receipts.
 */
var PASSWORD_MIN_ = 8, PASSWORD_MAX_ = 128, PASSWORD_ROUNDS_ = 300;
var PASSWORD_FAILS_ = 5, PASSWORD_BLOCK_SECONDS_ = 900;

function passwordHash_(password, salt, rounds) {
  var value = salt + ':' + password;
  for (var i = 0; i < rounds; i++) value = hash_(salt + ':' + value);
  return value;
}
function passwordStatus_(a) {
  if (!a || !a.password_hash) return 'NOT_SET';
  return a.reset_allowed ? 'RESET_ALLOWED' : 'SET';
}
function sameText_(a, b) {
  a = String(a); b = String(b);
  var diff = a.length ^ b.length;
  for (var i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}
// Decides whether a student sign-in may proceed. Returns true when the
// student must set a new password before using the workspace.
function passwordGate_(hcl, a, password) {
  var status = passwordStatus_(a);
  if (status !== 'SET') return true;
  var cache = CacheService.getScriptCache(), key = 'password-fails:' + hash_(hcl), fails = Number(cache.get(key) || 0);
  if (fails >= PASSWORD_FAILS_) fail_(429, 'Too many wrong passwords. Wait 15 minutes, or ask your instructor to allow a reset.');
  if (!password) fail_(401, 'This account has a password. Enter your password to sign in.');
  if (!sameText_(passwordHash_(password, a.password_salt, a.password_rounds || PASSWORD_ROUNDS_), a.password_hash)) {
    cache.put(key, String(fails + 1), PASSWORD_BLOCK_SECONDS_);
    fail_(401, 'Wrong HCL ID or password. Forgot it? Ask your instructor to allow a reset.');
  }
  cache.put(key, '0', 1);
  return false;
}
function setPassword_(ctx, s, b, token) {
  studentOnly_(s);
  if (!s.must_set_password) fail_(403, 'Your password is already set. Ask your instructor to allow a reset to change it.');
  var password = String(b.password || '');
  if (password.length < PASSWORD_MIN_ || password.length > PASSWORD_MAX_) fail_(400, 'Use a password of ' + PASSWORD_MIN_ + ' to ' + PASSWORD_MAX_ + ' characters.');
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) fail_(400, 'Use at least one letter and one number.');
  var student = table_(ctx, 'students').data[s.student_id];
  if (password.toUpperCase().indexOf(String(student.hcl_id)) >= 0) fail_(400, 'Do not use your HCL ID in the password.');
  if (b.confirm_owner !== true) fail_(400, 'Confirm that this account belongs to you.');
  var a = table_(ctx, 'accounts').data[s.student_id], salt = Utilities.getUuid(), stamp = now_();
  a.password_salt = salt; a.password_rounds = PASSWORD_ROUNDS_;
  a.password_hash = passwordHash_(password, salt, PASSWORD_ROUNDS_);
  a.password_set_at = stamp; a.owner_confirmed_at = stamp; a.reset_allowed = false;
  put_(ctx, 'accounts', s.student_id, a);
  s.must_set_password = false;
  put_(ctx, 'sessions', hash_(token), s);
  return finishWrite_(ctx, s.student_id, 'set_password', s.student_id, { message: 'Your password is saved. Use it with your HCL ID next time.' });
}
function allowPasswordReset_(ctx, studentId, b) {
  var a = table_(ctx, 'accounts').data[studentId];
  if (!a) fail_(404, 'Student not found.');
  if (!a.password_hash) fail_(400, 'This student has not set a password yet.');
  a.reset_allowed = b.allow !== false;
  a.reset_changed_at = now_();
  put_(ctx, 'accounts', studentId, a);
  return finishWrite_(ctx, 'faculty', a.reset_allowed ? 'allow_password_reset' : 'cancel_password_reset', studentId, { student_id: studentId, password_status: passwordStatus_(a) });
}

/* Faculty identity metadata lives in the private registry. Password material and
 * one-time-code hashes live in Script Properties, never in Sheets or receipts.
 */
PORTAL_SCHEMA_.faculty_profiles = ['faculty_id','name','email','role','state','updated_at'];
var FACULTY_PASSWORD_ROUNDS_ = 600000;

function facultyProfiles_(ctx) {
  return ctx.book.getSheetByName('faculty_profiles') ? records_(ctx,'faculty_profiles') : [];
}
function facultyAuthRecord_(id) {
  var raw=PropertiesService.getScriptProperties().getProperty('FACULTY_AUTH_'+id);
  return raw ? JSON.parse(raw) : {};
}
function facultyPublic_(p) {
  return {faculty_id:p.faculty_id,name:p.name,email:p.email,role:p.role,state:p.state,updated_at:p.updated_at};
}
function facultyOwner_(s) {
  facultyOnly_(s);
  if(s.faculty_id && s.faculty_role!=='OWNER') fail_(403,'Only the portal owner can manage faculty accounts.');
}
function facultyPassword_(password,salt,rounds) {
  var bytes=function(value){return Utilities.newBlob(value).getBytes().map(function(b){return (b+256)%256;});};
  return FacultyKdf.derive(bytes(password),bytes(salt),rounds);
}
function checkFacultyPassword_(password) {
  if(typeof password!=='string'||password.length<12||password.length>128||!/[A-Za-z]/.test(password)||!/[0-9]/.test(password))
    fail_(400,'Use 12–128 characters, with at least one letter and one number.');
}
function facultyLimit_(email) {
  var cache=CacheService.getScriptCache(), key='faculty-login:'+hash_(email), count=Number(cache.get(key)||0);
  if(count>=5) fail_(429,'Too many unsuccessful attempts. Wait 15 minutes and try again.');
  return {failed:function(){cache.put(key,String(count+1),900);},clear:function(){cache.put(key,'0',1);}};
}
function facultyCode_() {
  var alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',value=parseInt(Utilities.getUuid().replace(/-/g,'').slice(0,10),16),code='';
  for(var i=0;i<7;i++){code+=alphabet[value%32];value=Math.floor(value/32);}
  return code;
}
function facultyCodeLogin_(ctx,p,a) {
  var token=Utilities.getUuid()+Utilities.getUuid(),stamp=now_();
  delete a.invitation_hash;delete a.invitation_expires_at;
  a.pending_session_hash=hash_(token);
  PropertiesService.getScriptProperties().setProperty('FACULTY_AUTH_'+p.faculty_id,JSON.stringify(a));
  put_(ctx,'sessions',hash_(token),{session_id:Utilities.getUuid(),faculty_id:p.faculty_id,role:'faculty',auth_method:'faculty-activation',
    credential_version:a.version,issued_at:stamp,expires_at:new Date(Date.now()+10*60*1000).toISOString(),revoked_at:null});
  audit_(ctx,p.faculty_id,'faculty_code_used',p.faculty_id);
  return {access_token:token,role:'faculty',name:p.name,email:p.email,faculty_id:p.faculty_id,faculty_role:p.role,must_set_password:true};
}
function facultySetPassword_(ctx,p,a,b) {
  checkFacultyPassword_(b.password);
  if(b.password!==b.confirm_password)fail_(400,'The two passwords must match.');
  a.password_salt=Utilities.getUuid()+Utilities.getUuid();a.password_rounds=FACULTY_PASSWORD_ROUNDS_;
  a.password_hash=facultyPassword_(b.password,a.password_salt,a.password_rounds);a.version=Number(a.version||0)+1;
  delete a.invitation_hash;delete a.invitation_expires_at;delete a.pending_session_hash;
  var recovery=p.role==='OWNER'?Utilities.getUuid()+Utilities.getUuid():null;
  if(recovery)a.recovery_hash=hash_(recovery);
  var properties=PropertiesService.getScriptProperties();properties.setProperty('FACULTY_AUTH_'+p.faculty_id,JSON.stringify(a));
  p.state='ACTIVE';p.updated_at=now_();put_(ctx,'faculty_profiles',p.faculty_id,p);
  if(p.role==='OWNER')properties.setProperty('FACULTY_LEGACY_DISABLED','true');
  audit_(ctx,p.faculty_id,'faculty_password_set',p.faculty_id);
  var result=facultySession_(ctx,p,a);if(recovery)result.recovery_code=recovery;return result;
}
function facultySession_(ctx,p,a) {
  var token=Utilities.getUuid()+Utilities.getUuid(),stamp=now_();
  put_(ctx,'sessions',hash_(token),{session_id:Utilities.getUuid(),student_id:null,faculty_id:p.faculty_id,faculty_role:p.role,
    name:p.name,email:p.email,role:'faculty',auth_method:'faculty-password',credential_version:a.version,
    issued_at:stamp,expires_at:new Date(Date.now()+30*60*1000).toISOString(),revoked_at:null});
  audit_(ctx,p.faculty_id,'faculty_login',p.faculty_id);
  return {access_token:token,role:'faculty',name:p.name,email:p.email,faculty_role:p.role,faculty_id:p.faculty_id};
}
function facultyEnsureTable_(ctx) {
  if(ctx.book.getSheetByName('faculty_profiles')) return;
  var sh=ctx.book.insertSheet('faculty_profiles'), headers=['record_id'].concat(PORTAL_SCHEMA_.faculty_profiles,['record_json']);
  sh.getRange(1,1,1,headers.length).setValues([headers]).setFontFamily('Open Sans').setFontWeight('bold').setBackground('#B0322C').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);sh.setFrozenColumns(2);sh.setHiddenGridlines(true);sh.hideColumns(1);sh.hideColumns(headers.length);
  sh.setColumnWidths(2,headers.length-2,180);
}
function facultyProvision_(ctx,s,b) {
  facultyOwner_(s);
  if(facultyProfiles_(ctx).length) fail_(409,'Faculty accounts already exist. Use the account list.');
  var input=b.profiles;
  if(!Array.isArray(input)||input.length!==3) fail_(400,'Enter the three faculty profiles.');
  var seen={},owners=0;
  var profiles=input.map(function(p){
    var email=String(p.email||'').trim().toLowerCase(),name=String(p.name||'').trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||name.length<2||name.length>100||seen[email])fail_(400,'Use a name and unique valid email for each faculty member.');
    if(['OWNER','FACULTY'].indexOf(p.role)<0)fail_(400,'Choose a faculty role.');
    if(p.role==='OWNER')owners++; seen[email]=true;
    return {faculty_id:'faculty-'+Utilities.getUuid(),name:name,email:email,role:p.role,state:'INVITED',updated_at:now_()};
  });
  if(owners!==1)fail_(400,'Choose exactly one portal owner.');
  facultyEnsureTable_(ctx);
  var properties={}, invites=[];
  profiles.forEach(function(p){var code=facultyCode_();
    properties['FACULTY_AUTH_'+p.faculty_id]=JSON.stringify({invitation_hash:hash_(code),invitation_expires_at:new Date(Date.now()+72*60*60*1000).toISOString(),version:0});
    invites.push({name:p.name,email:p.email,role:p.role,activation_code:code});
  });
  PropertiesService.getScriptProperties().setProperties(properties);
  profiles.forEach(function(p){put_(ctx,'faculty_profiles',p.faculty_id,p);});
  audit_(ctx,s.faculty_id||'faculty-owner','faculty_profiles_created','faculty_profiles');
  return {profiles:profiles.map(facultyPublic_),invitations:invites,message:'Accounts are ready. Share each code privately with its owner. Codes expire in 72 hours.'};
}
function facultyAuthRoute_(ctx,path,b,token) {
  if(path==='/auth/faculty/provision') return facultyProvision_(ctx,session_(ctx,token),b);
  if(path==='/auth/faculty/reset-code') {
    var owner=session_(ctx,token);facultyOwner_(owner);
    var target=facultyProfiles_(ctx).find(function(p){return p.faculty_id===b.faculty_id;});
    if(!target)fail_(404,'Faculty account not found.');
    var code=facultyCode_(),auth=facultyAuthRecord_(target.faculty_id);
    delete auth.pending_session_hash;
    auth.invitation_hash=hash_(code);auth.invitation_expires_at=new Date(Date.now()+72*60*60*1000).toISOString();
    PropertiesService.getScriptProperties().setProperty('FACULTY_AUTH_'+target.faculty_id,JSON.stringify(auth));
    audit_(ctx,owner.faculty_id||'faculty-owner','faculty_reset_code_issued',target.faculty_id);
    return {email:target.email,activation_code:code,message:'The current password still works until the new code is used. Share this code privately.'};
  }
  if(path==='/auth/faculty/set-password') {
    var pending=table_(ctx,'sessions').data[hash_(token)],profile=pending&&facultyProfiles_(ctx).find(function(p){return p.faculty_id===pending.faculty_id;}),record=profile&&facultyAuthRecord_(profile.faculty_id);
    if(!pending||pending.auth_method!=='faculty-activation'||pending.revoked_at||Date.parse(pending.expires_at)<=Date.now()||!profile||profile.state==='DISABLED'||record.version!==pending.credential_version||!sameText_(record.pending_session_hash||'',hash_(token)))fail_(401,'Sign in again with a fresh one-time code.');
    return facultySetPassword_(ctx,profile,record,b);
  }
  var email=String(b.email||'').trim().toLowerCase(),p=facultyProfiles_(ctx).find(function(p){return p.email===email;}),
    limiter=facultyLimit_(email),a=p&&facultyAuthRecord_(p.faculty_id);
  if(path==='/auth/faculty/login') {
    var candidate=String(b.password||'').trim().toUpperCase();
    if(p&&p.state!=='DISABLED'&&a.invitation_hash&&Date.parse(a.invitation_expires_at)>Date.now()&&/^[A-HJ-NP-Z2-9]{7}$/.test(candidate)&&sameText_(hash_(candidate),a.invitation_hash)) {
      limiter.clear();return facultyCodeLogin_(ctx,p,a);
    }
    if(!p||p.state!=='ACTIVE'||!a.password_hash||typeof b.password!=='string'||b.password.length>128||
      !sameText_(facultyPassword_(b.password,a.password_salt,a.password_rounds),a.password_hash)) {
      limiter.failed();fail_(401,'Unable to sign in. Check your email and password.');
    }
    limiter.clear();return facultySession_(ctx,p,a);
  }
  if(path==='/auth/faculty/activate') {
    var supplied=String(b.activation_code||''),inviteOk=a&&a.invitation_hash&&Date.parse(a.invitation_expires_at)>Date.now()&&sameText_(hash_(supplied),a.invitation_hash),
      recoveryOk=p&&p.role==='OWNER'&&a.recovery_hash&&sameText_(hash_(supplied),a.recovery_hash);
    if(!p||p.state==='DISABLED'||(!inviteOk&&!recoveryOk)){limiter.failed();fail_(401,'Check your email and one-time code. Ask the portal owner for a fresh code if it expired.');}
    limiter.clear();return facultySetPassword_(ctx,p,a,b);
  }
  fail_(404,'Faculty sign-in action not found.');
}
function facultyAccountsRoute_(ctx,s,path) {
  facultyOwner_(s);
  if(path==='/admin/faculty/accounts')return {profiles:facultyProfiles_(ctx).map(facultyPublic_)};
  fail_(404,'Faculty account action not found.');
}
