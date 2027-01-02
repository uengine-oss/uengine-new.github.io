/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Gh=[["\uD398\uC774\uB4DC",4,"fade","\u2196 11\uC2DC","\uC2A4\uD0E0\uC2A4\uB97C \uC5F4\uC5B4 \uB480\uC5B4\uC694. \uC544\uB798\uB85C \uB2F9\uACBC\uB2E4\uAC00 \uC67C\uCABD \uC704\uB85C \uBC00\uC5B4 \uACF5\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uD718\uAC8C \uD558\uC138\uC694."],["\uB4DC\uB85C\uC6B0",13,"draw","\u2197 1\uC2DC","\uC2A4\uD0E0\uC2A4\uB97C \uB2EB\uC544 \uB480\uC5B4\uC694. \uC544\uB798\uB85C \uB2F9\uACBC\uB2E4\uAC00 \uC624\uB978\uCABD \uC704\uB85C \uBC00\uC5B4 \uACF5\uC744 \uC67C\uCABD\uC73C\uB85C \uAC10\uC544 \uBCF4\uC138\uC694."],["\uC6E8\uC9C0 \uCEE8\uD2B8\uB864 \uC0F7",4,"wedge","\uD540 8m \uC774\uB0B4","\uC57D 60m\uAC00 \uB0A8\uC558\uC5B4\uC694. \uD45C\uC2DC\uB41C \uB9CC\uD07C\uB9CC \uB2F9\uAE30\uACE0 \uBA48\uCD94\uC9C0 \uB9D0\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uBC00\uC5B4 \uBCF4\uC138\uC694."],["\uBC99\uCEE4\uC0F7",1,"bunker","\uADF8\uB9B0 \uB610\uB294 \uD504\uB9B0\uC9C0","\u2018\uC5F4\uAE30\u2019\uB97C \uB450 \uBC88 \uB20C\uB7EC +30\xB0\uB85C \uB9DE\uCD94\uACE0 \uACF5 \uB4A4\uC758 \uBAA8\uB798\uB97C \uB5A0\uB0B4\uB4EF \uB05D\uAE4C\uC9C0 \uD718\uB450\uB974\uC138\uC694."],["\uD37C\uD305",1,"putt","\uD640 80cm \uC774\uB0B4","5m \uD37C\uD305\uC785\uB2C8\uB2E4. \uD770 \uC120\uC774 \uD750\uB974\uB294 \uCABD\uC758 \uBC18\uB300\uB85C \uC88C\uC6B0 \uC870\uC900\uC744 \uB9DE\uCD94\uACE0 \uC9E7\uAC8C \uBC00\uC5B4 \uBCF4\uC138\uC694."]];function Wh(n,e){return{...n,mode:"range",lesson:!0,step:e,course:1,first:Gh[e][1],level:0,holes:1,rows:[]}}function vo(){try{let n=Number(localStorage.getItem("golf.lesson.step"));if(Number.isInteger(n)&&Gh[n])return n}catch{}return 0}var dp=/^[A-HJ-NP-Z2-9]{10}$/,pp="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Mo=location.origin==="http://127.0.0.1:18771",mp="https://www.gstatic.com/firebasejs/12.6.0/",Xh,Yh;async function Zh(n){let[e,t,i]=await Promise.all(["app","auth","database"].map(l=>import(mp+"firebase-"+l+".js"))),s=Mo?{apiKey:"demo-key",projectId:"demo-golf",databaseURL:"https://demo-golf-default-rtdb.firebaseio.com"}:window.GOLF_FIREBASE,r=n?e.initializeApp(s,"guest"):e.initializeApp(s),o=n?t.initializeAuth(r,{persistence:t.browserSessionPersistence}):t.getAuth(r),a=i.getDatabase(r);return Mo&&(t.connectAuthEmulator(o,"http://127.0.0.1:19099",{disableWarnings:!0}),i.connectDatabaseEmulator(a,"127.0.0.1",19e3)),await o.authStateReady(),{a:t,d:i,auth:o,db:a}}function Zc(){return Xh??=Zh().catch(n=>{throw Xh=null,n})}var pr="golf.guest",qh=()=>Yh??=Zh(!0).catch(n=>{throw Yh=null,n}),gp={"auth/popup-blocked":"\uB85C\uADF8\uC778 \uCC3D\uC774 \uB9C9\uD614\uC5B4\uC694. \uD31D\uC5C5\uC744 \uD5C8\uC6A9\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.","auth/operation-not-supported-in-this-environment":"Safari\uB098 Chrome\uC5D0\uC11C \uC5F4\uC5B4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.","auth/popup-closed-by-user":"\uB85C\uADF8\uC778\uC744 \uCDE8\uC18C\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB204\uB974\uBA74 \uC774\uC5B4\uC11C \uD560 \uC218 \uC788\uC5B4\uC694.","auth/cancelled-popup-request":"\uB85C\uADF8\uC778 \uCC3D\uC774 \uC774\uBBF8 \uC5F4\uB824 \uC788\uC5B4\uC694.","auth/network-request-failed":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."};async function Jh(n){try{await n}catch(e){throw Error(gp[e.code]||"\uB85C\uADF8\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694 ("+(e.code||e.message)+")")}}var So=n=>n.toUpperCase().replace(/[\s-]/g,""),Kc=n=>dp.test(n);function Qc(n){return Object.entries(n.seats||{}).sort((e,t)=>e[1].localeCompare(t[1])).map(([e,t])=>({...n.players[e],uid:e,id:t}))}async function Kh({code:n,name:e,female:t,size:i,settings:s,resume:r=!1,lobbyOnly:o=!1}){let a=!n;if(!a&&!Kc(n))throw Error("\uBC29 \uCF54\uB4DC 10\uAE00\uC790\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");if(!Mo&&location.protocol!=="https:")throw Error("\uCE5C\uAD6C \uB300\uC804\uC740 \uACF5\uC720\uD560 \uC218 \uC788\uB294 HTTPS \uAC8C\uC784 \uC8FC\uC18C\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694. \uB85C\uCEEC \uD30C\uC77C \uC8FC\uC18C\uB294 \uCE5C\uAD6C\uC5D0\uAC8C \uC804\uB2EC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");a&&sessionStorage.removeItem(pr);let l=await(sessionStorage.getItem(pr)===n?qh():Zc());if(!a&&!r&&l.auth.currentUser&&sessionStorage.getItem(pr)!==n){let{d:C,db:T,auth:y}=l,v=(await C.get(C.ref(T,"rooms/"+n))).val(),R=y.currentUser.uid;v?.status==="lobby"&&v.host===R&&v.players?.[R]?.here&&(sessionStorage.setItem(pr,n),l=await qh())}let{a:c,d:h,auth:u,db:p}=l;if(r&&!u.currentUser)throw Error("\uB77C\uC6B4\uC9C0\uC5D0\uC11C \uBC29\uC5D0 \uB2E4\uC2DC \uCC38\uAC00\uD574 \uC8FC\uC138\uC694.");a&&!Mo&&(!u.currentUser||u.currentUser.isAnonymous)?await Jh(c.signInWithPopup(u,new c.GoogleAuthProvider)):u.currentUser||await Jh(c.signInAnonymously(u));let d=u.currentUser.uid;a&&(n=Array.from(crypto.getRandomValues(new Uint8Array(10)),C=>pp[C&31]).join(""));let g=h.ref(p,"rooms/"+n),x=h.child(g,"players/"+d),m=h.serverTimestamp,f={name:e,female:t,app:"three1",seen:m(),here:!0,game:!0};if(a)await h.update(g,{host:d,created:m(),status:"lobby",settings:{players:i,...s},["seats/"+d]:"s0",["players/"+d]:f});else{let C=(await h.get(g)).val();if(!C)throw Error("\uBC29\uC774 \uC5C6\uAC70\uB098 \uC885\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(C.players?.[C.host]?.app!=="three1")throw Error("\uAE30\uC874 Unity \uBC29\uC740 \uC6D0\uB798 \uCD08\uB300 \uB9C1\uD06C\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.");let T=C.seats?.[d],y=C.players?.[d];if(o&&C.status==="playing")throw Object.assign(Error("\uC9C4\uD589 \uC911\uC778 \uB77C\uC6B4\uB4DC\uAC00 \uC788\uC5B4\uC694."),{playing:!0});if(!T&&(r&&!y||C.status!=="lobby"||Qc(C).length>=C.settings.players))throw Error("\uBE48\uC790\uB9AC\uAC00 \uC5C6\uAC70\uB098 \uC774\uBBF8 \uC2DC\uC791\uB41C \uBC29\uC785\uB2C8\uB2E4.");if(C.status==="closed")throw Error("\uC885\uB8CC\uB41C \uBC29\uC785\uB2C8\uB2E4.");await h.update(x,T||r?{here:!0,game:!0,seen:m()}:f)}let A=C=>h.update(g,C),S,M=h.onValue(h.ref(p,".info/connected"),async C=>{C.val()&&(await h.onDisconnect(x).update({here:!1,game:!1}),await h.update(x,{here:!0,game:!0,seen:m()}))});S=setInterval(()=>h.update(x,{here:!0,game:!0,seen:m()}).catch(()=>{}),15e3);let _=0,w=()=>{document.hidden?_=Date.now():_&&Date.now()-_>4e3&&(_=0,h.goOffline(p),h.goOnline(p))};return document.addEventListener("visibilitychange",w),sessionStorage.setItem("golf.friend",n),{code:n,uid:d,write:A,watch:(C,T)=>h.onValue(g,y=>C(y.val()),T),async leave(C){clearInterval(S),M(),document.removeEventListener("visibilitychange",w),sessionStorage.removeItem("golf.friend"),sessionStorage.removeItem(pr),await A({["players/"+d+"/here"]:!1,["players/"+d+"/game"]:!1,...C?{status:"closed"}:{}})}}}var xp="golf.way",yp="golf.home";var hs=()=>history.state?.golf,Qh=(n,e)=>{try{sessionStorage.setItem(n,e)}catch{window.name=n+"="+e}};function _o(n){let e=hs()==="round";Qh(xp,!e||history.state.home?"home":"none"),e||hs()==="window"?location.replace(n):location.href=n}var vp=()=>navigator.userActivation?.hasBeenActive,Mp=n=>{for(let e of["pointerup","touchend","click","keydown"])addEventListener(e,()=>{navigator.userActivation?.isActive!==!1&&n()},!0)};var mr=n=>Qh(yp,n);var jh=!1;function $h(){mr(""),hs()==="window"?(jh=!0,history.back()):location.reload()}function eu(){let n=!1,e=()=>[...document.querySelectorAll("dialog[open]")].at(-1),t=()=>{e()?hs()!=="window"&&vp()!==!1&&history.pushState({golf:"window"},""):hs()==="window"&&!n&&(n=!0,history.back())};new MutationObserver(t).observe(document.body,{subtree:!0,attributeFilter:["open"]}),Mp(t),addEventListener("popstate",()=>{if(jh)return location.reload();let i=e(),s=n;n=!1,i&&!s&&hs()!=="window"&&i.dispatchEvent(new Event("cancel",{cancelable:!0}))&&i.close(),t()});for(let i of document.querySelectorAll("input,select"))i.autocomplete="off";t()}var Di=["\uBC14\uB2E4 CC","\uACE8\uD504\uAC00 \uC88B\uC544 CC","\uC0B0\uC545 \uCF54\uC2A4","\uC194\uC232 CC"],jc=["\uAE40\uBD80\uC7A5","\uBC15\uC0AC\uC7A5","\uCD5C\uD504\uB85C"],tu=[3,0,1,2];function nu(n){return n&&[0,1,2,3].includes(n.course)&&[0,1].includes(n.sex)&&[0,1,2].includes(n.foe)&&[1,9,18].includes(n.holes)&&Number.isInteger(n.first)&&n.first>=1&&n.first+n.holes<=19&&[1e3,2e3,5e3,1e4].includes(n.unit)&&["cpu","solo","putt","range"].includes(n.mode)&&Array.isArray(n.rows)&&n.rows.length<n.holes&&n.rows.every(e=>Array.isArray(e)&&e.length===7&&e.every(Number.isFinite))&&(n.mulligans===void 0||[0,1,2,3].includes(n.mulligans))&&typeof n.name=="string"&&n.name.length<=16&&[0,1,1.5,2].includes(n.ok)&&[0,1,2,3].includes(n.green)&&[0,1,2,3].includes(n.level)}function gr(n){let e=n.first+n.rows.length,t=n.rows.at(-1);return{hole:e,id:n.course+"_"+String(e).padStart(2,"0"),honor:t&&t[2]<t[1]?1:0,double:!!t&&[t[1],t[2]].some(i=>i<t[0]||i>=t[0]+3),best:[0,1].map(i=>Math.max(0,...n.rows.map(s=>s[5+i])))}}var iu=n=>n==="ad"?"golf.round.ad.v1":"golf.round.v1";function $c(n){try{localStorage.setItem(iu(n.slot),JSON.stringify(n))}catch{}}function Ui(n){try{let e=JSON.parse(localStorage.getItem(iu(n)));if(nu(e))return e}catch{}}function el(n){if(!nu(n))throw Error("\uB77C\uC6B4\uB4DC \uC124\uC815\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694");Number.isInteger(n.windSeed)||(n.windSeed=Math.floor(Math.random()*2147483647)),n.mode==="cpu"&&$c(n),_o(new URL("Round.html?round="+encodeURIComponent(JSON.stringify(n)),document.baseURI))}function bo(n){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(n):Uint8Array.from(atob(n),t=>t.charCodeAt(0));return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Sp=["\uAD7F\uC0F7","\uBC84\uB514","\uC774\uAE00","\uC7A5\uD0C0","\uB098\uC774\uC2A4","\uD30C\uC628","\uBA85\uB791","\uC529\uC529","\uB290\uAE0B","\uBC88\uAC1C","\uD587\uC0B4","\uD589\uC6B4"],_p=["\uB2E4\uB78C\uC950","\uACF0\uB3CC\uC774","\uD1A0\uB07C","\uD638\uB791\uC774","\uB3C5\uC218\uB9AC","\uACE0\uB798","\uC5EC\uC6B0","\uD310\uB2E4","\uBD80\uC5C9\uC774","\uD3AD\uADC4","\uC0AC\uC790","\uC218\uB2EC"],ru="golf.name",su=n=>n[Math.floor(Math.random()*n.length)],tl=()=>su(Sp)+su(_p),Wn=n=>{let e=String(n??"").trim().slice(0,12);return e&&e!=="\uB098"?e:""};function us(n){let e=Wn(n);if(e)try{localStorage.setItem(ru,e)}catch{}return e}function li(){let n="";try{n=Wn(localStorage.getItem(ru))}catch{}return n||us(tl())}var Ze=n=>document.getElementById(n);function ou(n,e){let t=Ze("party"),i=Ze("roomNote"),s=Ze("roomEntry"),r=Ze("roomLobby"),o=So(new URL(location.href).searchParams.get("room")||""),a=null;try{a=sessionStorage.getItem("golf.friend")}catch{}let l=!o||o===a?a:null,c=(new URL(location.href).searchParams.get("from")||"").trim().slice(0,12),h,u,p,d=!1,g=!1,x=()=>{Ze("alias").value=n().name,Ze("roomCode").value=o||l||"",Ze("capacity").value="2",t.open||t.showModal(),Zc().catch(()=>{}),location.protocol==="file:"&&(i.textContent="\uD604\uC7AC \uB85C\uCEEC \uD30C\uC77C\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uAE30\uAE30 \uCD08\uB300\uB294 HTTPS\uB85C \uBC30\uD3EC\uD55C \uAC8C\uC784\uC5D0\uC11C \uAC00\uB2A5\uD569\uB2C8\uB2E4.")};Ze("friendsBtn").onclick=x,Ze("learnHere").onclick=()=>e(So(Ze("roomCode").value));let m=_=>{i.textContent=_.message||"\uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694."};o&&(t.classList.add("invited"),Ze("partyTitle").textContent=(c?c+"\uB2D8\uC774":"\uCE5C\uAD6C\uAC00")+" \uCD08\uB300\uD588\uC5B4\uC694!",Ze("partyLead").textContent="\uC774\uB984\uC744 \uC801\uACE0 \uB3D9\uC758\uD55C \uB4A4 \u300C\uBC14\uB85C \uCC38\uAC00\u300D\uB97C \uB204\uB974\uC138\uC694. \uC124\uCE58\uB098 \uB85C\uADF8\uC778\uC740 \uD544\uC694 \uC5C6\uC5B4\uC694."),(o||l)&&x(),l&&(Ze("consent").checked=!0,setTimeout(()=>A(!1,!0)));function f(_){if(g)return;let w=_?.players?.[h.uid]?.name;if(!u&&w&&(Ze("alias").value=w,Ze("inviteLink").value=S()),u=_,!_||_.status==="closed"){i.textContent="\uBC29\uC774 \uC885\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",Ze("beginMatch").hidden=!0;return}let C=_.host===h.uid,T=Qc(_),y=T.find(N=>N.uid===h.uid);if(_.status==="lobby"&&C){let N=new Set(T.map(B=>B.id)),z={};for(let B of T)B.uid!==_.host&&!B.here&&(z["seats/"+B.uid]=null,N.delete(B.id));for(let[B,k]of Object.entries(_.players)){if(!k.here||_.seats[B])continue;let Y=["s1","s2","s3"].slice(0,_.settings.players-1).find(H=>!N.has(H));Y&&(z["seats/"+B]=Y,N.add(Y))}if(Object.keys(z).length){h.write(z).catch(m);return}}Ze("roster").textContent=T.map((N,z)=>z+1+". "+N.name+(z?"":" \xB7 \uBC29\uC7A5")+(N.here?"":" \xB7 \uC7AC\uC811\uC18D \uB300\uAE30")).join(`
`);let v=_.settings;Ze("venueRoom").textContent=Di[v.course]+" \xB7 "+v.holes+"\uD640 \xB7 "+T.length+"/"+v.players+"\uBA85",Ze("beginMatch").hidden=!C||_.status!=="lobby";let R=T.filter(N=>N.here).length,D=T.length===v.players&&R===T.length;Ze("beginMatch").disabled=!D,Ze("beginMatch").textContent=D?"\uB77C\uC6B4\uB4DC \uC2DC\uC791":"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911 "+R+"/"+v.players,i.textContent=!C&&!_.players[_.host]?.here?"\uBC29\uC7A5\uC774 \uC7A0\uC2DC \uC790\uB9AC\uB97C \uBE44\uC6E0\uC5B4\uC694. \uB3CC\uC544\uC624\uBA74 \uC790\uB3D9\uC73C\uB85C \uC774\uC5B4\uC838\uC694. \uC774 \uD654\uBA74\uC744 \uCF1C \uB450\uC138\uC694.":y?C?D?"\uBAA8\uB450 \uBAA8\uC600\uC5B4\uC694. \u300C\uB77C\uC6B4\uB4DC \uC2DC\uC791\u300D\uC744 \uB204\uB974\uC138\uC694!":"\uCE5C\uAD6C\uAC00 \uB9C1\uD06C\uB97C \uC5F4\uACE0 \u300C\uBC14\uB85C \uCC38\uAC00\u300D\uAE4C\uC9C0 \uB20C\uB7EC\uC57C \uB4E4\uC5B4\uC640\uC694. \uB4E4\uC5B4\uC624\uBA74 \uC2DC\uC791 \uBC84\uD2BC\uC774 \uCF1C\uC9D1\uB2C8\uB2E4.":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC785\uC7A5\uD569\uB2C8\uB2E4.":"\uBC29\uC7A5\uC774 \uC790\uB9AC\uB97C \uBC30\uC815\uD558\uACE0 \uC788\uC5B4\uC694.",_.status==="playing"&&y&&(g=!0,p?.(),mr(""),_o(new URL("Round.html?room="+h.code,document.baseURI)))}async function A(_,w=!1){if(h||d)return;if(!Ze("consent").checked){i.textContent="\uC544\uC9C1 \uCC38\uAC00 \uC804\uC774\uC5D0\uC694. \uC704\uC758 \uB3D9\uC758 \uCE78\uC744 \uBA3C\uC800 \uB20C\uB7EC \uC8FC\uC138\uC694.";let T=Ze("consent").parentElement;T.classList.remove("ask"),T.offsetWidth,T.classList.add("ask"),T.scrollIntoView({block:"nearest"});return}let C=_?"":So(Ze("roomCode").value);if(!_&&!Kc(C)){i.textContent="\uBC29 \uCF54\uB4DC 10\uAE00\uC790\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.";return}if(_&&/KAKAOTALK/i.test(navigator.userAgent)){i.textContent="\uCE74\uCE74\uC624\uD1A1 \uC548\uC5D0\uC11C\uB294 \uAD6C\uAE00 \uB85C\uADF8\uC778\uC774 \uC548 \uB3FC\uC694. Safari\uB098 Chrome\uC5D0\uC11C \uC5F4\uC5B4 \uBC29\uC744 \uB9CC\uB4E4\uC5B4 \uC8FC\uC138\uC694.",location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(location.href);return}d=!0,i.textContent=w?"\uAE30\uB2E4\uB9AC\uB358 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uB294 \uC911\u2026":"\uCE5C\uAD6C \uBC29\uC5D0 \uC5F0\uACB0 \uC911\u2026";try{let T=n();h=await Kh({code:C,resume:w,lobbyOnly:w,name:us(Ze("alias").value)||li(),female:!!T.sex,size:+Ze("capacity").value,settings:{course:T.course,holes:T.holes,unit:T.unit,concede:T.ok,game:T.first}}),s.hidden=!0,r.hidden=!1,Ze("inviteCode").textContent=h.code,Ze("inviteLink").value=S(),p=h.watch(f,m)}catch(T){m(T),T.playing&&(t.classList.add("invited"),Ze("joinRoom").textContent="\uB77C\uC6B4\uB4DC\uB85C \uB3CC\uC544\uAC00\uAE30")}finally{d=!1}}Ze("makeRoom").onclick=()=>A(!0),Ze("joinRoom").onclick=()=>A(!1),Ze("beginMatch").onclick=async()=>{if(!h||u.host!==h.uid||u.status!=="lobby")return;Ze("beginMatch").disabled=!0;let _=crypto.getRandomValues(new Uint32Array(1))[0]>>>1;try{await h.write({status:"playing",start:{...u.settings,seed:_}})}catch(w){m(w),Ze("beginMatch").disabled=!1}};function S(){return new URL((location.hostname==="www.uengine.org"?"/golf":"Golf.html")+"?room="+h.code+"&from="+encodeURIComponent(Wn(Ze("alias").value)||li()),document.baseURI).href}async function M(_){let w=S(),C=(Wn(Ze("alias").value)||li())+"\uB2D8\uC774 \u300C\uACE8\uD504\uAC00 \uC88B\uC544\u300D "+(u?.settings.players===2?"1:1 \uB300\uACB0":"\uCE5C\uAD6C \uBC29")+`\uC5D0 \uCD08\uB300\uD588\uC5B4\uC694!
\uB9C1\uD06C\uB97C \uB204\uB974\uBA74 \uC124\uCE58 \uC5C6\uC774 \uBC14\uB85C \uAC19\uC774 \uCCD0\uC694`;if(!_&&navigator.share)try{await navigator.share({title:"\uACE8\uD504\uAC00 \uC88B\uC544 \uCE5C\uAD6C \uBC29",text:C,url:w});return}catch(T){if(T.name==="AbortError")return}try{await navigator.clipboard.writeText(_?w:C+`
`+w),i.textContent="\uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE74\uCE74\uC624\uD1A1 \uB300\uD654\uBC29\uC5D0 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694."}catch{Ze("inviteLink").select(),i.textContent="\uC120\uD0DD\uB41C \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694."}}Ze("kakao").onclick=()=>M(!1),Ze("copyRoom").onclick=()=>M(!0),t.oncancel=_=>{_.preventDefault(),Ze("byeRoom").click()},Ze("byeRoom").onclick=async()=>{if(!d)if(h){g=!0,p?.();try{await h.leave(u?.host===h.uid)}catch(_){m(_)}$h()}else{try{sessionStorage.removeItem("golf.friend")}catch{}t.close()}}}var Ni=(n=new Date)=>new Date(n.getTime()+324e5),fs={spring:"\uBD04",summer:"\uC5EC\uB984",autumn:"\uAC00\uC744",winter:"\uACA8\uC6B8"};function wo(n,e){return(e?.held||e?.day===Fi(n))&&Object.hasOwn(fs,e.season)?e.season:["winter","spring","summer","autumn"][Math.floor((n.getUTCMonth()+1)%12/3)]}function nl(n){let{sin:e,cos:t,tan:i,acos:s,PI:r}=Math,o=r/180,a=n.getUTCFullYear(),l=2*r/365*((Date.UTC(a,n.getUTCMonth(),n.getUTCDate())-Date.UTC(a,0,1))/864e5),c=229.18*(75e-6+.001868*t(l)-.032077*e(l)-.014615*t(2*l)-.040849*e(2*l)),h=.006918-.399912*t(l)+.070257*e(l)-.006758*t(2*l)+907e-6*e(2*l)-.002697*t(3*l)+.00148*e(3*l),u=37.5*o,p=t(90.833*o)/(t(u)*t(h))-i(u)*i(h),d=4*s(Math.max(-1,Math.min(1,p)))/o;return[752-c-d,752-c+d]}function Fi(n){return[n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate()].join("-")}function Ao(n,e){if(e?.day===Fi(n)&&typeof e.night=="boolean")return e.night;let[t,i]=nl(n),s=n.getUTCHours()*60+n.getUTCMinutes()+n.getUTCSeconds()/60+n.getUTCMilliseconds()/6e4;return s<t||s>=i}var To={id:"G-0DTYBRCZDQ",host:"www.uengine.org",page:"https://www.uengine.org/golf"},au="golf.ad",il="golf.ad.queue",bp="golf.count";var wp=n=>To.page+"?"+["source","medium","campaign","content"].map(e=>"utm_"+e+"="+n[e]).join("&"),ds;function vn(){if(ds===void 0)try{ds=JSON.parse(sessionStorage.getItem(au))}catch{ds=null}return ds}function Ap(){try{sessionStorage.setItem(au,JSON.stringify({...ds,page:wp(ds)}))}catch{}}function cu(){try{return localStorage.getItem(bp)==="off"}catch{return!1}}function Tp(n,e){if(!(!vn()||cu()||location.hostname!==To.host))try{let t=JSON.parse(sessionStorage.getItem(il)||"[]");t.length<40&&t.push([Date.now()+Math.random(),n,...e?[e]:[]]),sessionStorage.setItem(il,JSON.stringify(t)),Ep()}catch{}}function lu(n){let e=vn();!e||e.sent.includes(n)||(e.sent.push(n),Ap(),Tp(n))}function Ep(){try{if(!vn()||cu()||location.hostname!==To.host||!sessionStorage.getItem(il))return;let n=document.getElementById("golfCount");if(n){n.contentWindow.drain?.();return}let e=document.createElement("iframe");e.id="golfCount",e.tabIndex=-1,e.style.cssText="position:fixed;left:-9px;top:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none",e.referrerPolicy="no-referrer",e.setAttribute("aria-hidden","true"),e.src=new URL("app/count.html#"+To.id,document.baseURI),document.body.append(e)}catch{}}var hu=()=>!!vn()&&!vn().hole,ps=n=>({...n,season:n?.season||"spring",held:!0});function Eo(n,e,t){return n.look?.held?e?.season?ps(e):{...e,season:n.look.season,held:!0}:vn()&&!t?ps(e):e}function uu(){try{let n=JSON.parse(localStorage.getItem("golf.lighting.v1"));if(n?.day===Fi(Ni()))return n}catch{}}var fu=()=>ps(uu());function sl(){let n=Ui()&&Ui("ad");return n?{round:{...n,look:Eo(n,uu(),!0)},label:gr(n).hole+"\uBC88 \uD640\uBD80\uD130 \uACC4\uC18D"}:null}var du=()=>"\uBC14\uB2E4 CC \xB7 "+fs[(sl()?.round.look||fu()).season||"spring"]+" \uD544\uB4DC";function pu(n,e=0){return{mode:"cpu",course:0,sex:e,foe:0,holes:9,first:1,unit:1e3,ok:1.5,green:1,level:1,name:n,rows:[],look:fu(),...Ui()?{slot:"ad"}:{}}}var Xn=n=>document.getElementById(n),mu="golf.install.v1",Cp=864e5;function Rp(n=navigator.userAgent,e=navigator.maxTouchPoints){let t=/iPhone|iPad|iPod/.test(n)||/Macintosh/.test(n)&&e>1,i=/Android/.test(n);return/KAKAOTALK/i.test(n)?"kakao":/NAVER\(|Instagram|FBAN|FBAV|Line\/|DaumApps|; wv\)/i.test(n)?i?"inapp-android":"inapp-ios":t?"ios":i?"android":/Macintosh/.test(n)&&/Version\/(1[7-9]|[2-9]\d).*Safari/.test(n)?"mac-safari":"other"}var gu={ios:['\uD654\uBA74\uC758 <b>\uACF5\uC720 \uBC84\uD2BC <i class="share"></i></b>\uC744 \uB204\uB974\uC138\uC694. \uC548 \uBCF4\uC774\uBA74 <b>\u22EF</b> \uC548\uC5D0 \uC788\uC5B4\uC694.',"\uBAA9\uB85D\uC744 \uB0B4\uB824 <b>\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00</b>\uB97C \uB204\uB974\uC138\uC694.","\uC624\uB978\uCABD \uC704\uC758 <b>\uCD94\uAC00</b>\uB97C \uB204\uB974\uBA74 \uB05D!"],"inapp-ios":["\uC774 \uC571\uC758 \uBA54\uB274\uC5D0\uC11C <b>Safari\uB85C \uC5F4\uAE30</b>(\uB610\uB294 \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uAE30)\uB97C \uB204\uB974\uC138\uC694.",'Safari\uC5D0\uC11C <b>\uACF5\uC720 \uBC84\uD2BC <i class="share"></i></b> \u2192 <b>\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00</b>\uB97C \uB204\uB974\uC138\uC694.'],android:["\uBE0C\uB77C\uC6B0\uC800 \uBA54\uB274 <b>\u22EE</b>(\uB610\uB294 <b>\u2261</b>)\uB97C \uB204\uB974\uC138\uC694.","<b>\uC571 \uC124\uCE58</b> \uB610\uB294 <b>\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00</b>\uB97C \uB204\uB974\uC138\uC694.","\uC774\uBBF8 \uC124\uCE58\uD588\uB2E4\uBA74 \uD648 \uD654\uBA74\uC758 <b>\uACE8\uD504\uAC00 \uC88B\uC544</b>\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694."],"mac-safari":["\uD654\uBA74 \uB9E8 \uC704 \uBA54\uB274\uC5D0\uC11C <b>\uD30C\uC77C</b>\uC744 \uB204\uB974\uC138\uC694.","<b>Dock\uC5D0 \uCD94\uAC00\u2026</b>\uB97C \uB204\uB974\uC138\uC694."]};function xu(){let n=Xn("install"),e=Xn("installApp"),t=Xn("installGuide"),i=Rp(),s=new URLSearchParams(location.search),r=matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0,o,a={};try{a=JSON.parse(localStorage.getItem(mu))||{}}catch{}let l=x=>{Object.assign(a,x);try{localStorage.setItem(mu,JSON.stringify(a))}catch{}};if(location.hostname==="www.uengine.org"&&"serviceWorker"in navigator&&navigator.serviceWorker.register("/golf-sw.js",{scope:"/golf"}).catch(()=>{}),r){n.hidden=e.hidden=!0;return}let c=()=>s.has("room")||Xn("party").open,h=()=>s.has("install")||!a.later||Date.now()-a.later>(a.times>1?30:7)*Cp,u=()=>{e.hidden=!1,!c()&&h()&&!hu()&&(n.hidden=!1)},p=()=>{o=null,n.hidden=e.hidden=!0,t.open&&t.close()};window.addEventListener("beforeinstallprompt",x=>{x.preventDefault(),o=x,u()}),window.addEventListener("appinstalled",p);let d="https://www.uengine.org/golf?install=1";async function g(){if(o){let x=o;o=null,x.prompt(),(await x.userChoice).outcome==="accepted"?p():(n.hidden=!0,l({later:Date.now(),times:(a.times||0)+1}));return}if(i==="kakao"){location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(d);return}if(i==="inapp-android"){location.href="intent://"+d.slice(8)+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(d)+";end";return}n.hidden=!0,Xn("installSteps").innerHTML=(gu[i]||gu.android).map(x=>"<li>"+x+"</li>").join(""),t.showModal()}Xn("installNow").onclick=e.onclick=g,Xn("installLater").onclick=()=>{n.hidden=!0,l({later:Date.now(),times:(a.times||0)+1})},Xn("installClose").onclick=()=>{t.close(),l({later:Date.now(),times:(a.times||0)+1})},(i==="kakao"||i.startsWith("inapp"))&&(Xn("installHow").textContent="\uBE0C\uB77C\uC6B0\uC800\uB85C \uC62E\uACA8\uC11C \uD648 \uD654\uBA74\uC5D0 \uBC14\uB85C \uCD94\uAC00\uD574\uC694"),i==="android"?e.hidden=!1:i!=="other"&&setTimeout(u,1200)}function ms(){try{return localStorage.getItem("golf.sound")==="off"}catch{return!1}}var Xu=0,kl=1,Yu=2;var zl=1,Ra=2,On=3,An=0,Dt=1,xt=2,ii=0,Hi=1,wi=2,Vl=3,Hl=4,qu=5,gi=100,Ju=101,Zu=102,Ku=103,Qu=104,ju=200,$u=201,ef=202,tf=203,ea=204,ta=205,nf=206,sf=207,rf=208,of=209,af=210,cf=211,lf=212,hf=213,uf=214,Ia=0,Pa=1,La=2,Gi=3,Da=4,Ua=5,Na=6,Fa=7,Ba=0,ff=1,df=2,si=0,pf=1,mf=2,gf=3,xf=4,yf=5,vf=6,Mf=7;var Gl=300,Zi=301,Ki=302,Oa=303,ka=304,eo=306,Us=1e3,Nn=1001,na=1002,Kt=1003,Sf=1004;var to=1005;var Yt=1006,za=1007;var kn=1008;var Cn=1009,Wl=1010,Xl=1011,Xs=1012,Va=1013,Ai=1014,Rn=1015,Ys=1016,Ha=1017,Ga=1018,qs=1020,Yl=35902,ql=35899,Jl=1021,Zl=1022,gn=1023,Ns=1026,Js=1027,Wa=1028,Xa=1029,Kl=1030,Ya=1031;var qa=1033,no=33776,io=33777,so=33778,ro=33779,Ja=35840,Za=35841,Ka=35842,Qa=35843,ja=36196,$a=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,cc=37815,lc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,yc=36283,vc=36284,Mc=36285,Sc=36286;var Ir=2300,ia=2301,$o=2302,Pl=2400,Ll=2401,Dl=2402;var _f=3200,bf=3201;var _c=0,wf=1,ri="",Xt="srgb",Wi="srgb-linear",Pr="linear",rt="srgb";var Vi=7680;var Ul=519,Af=512,Tf=513,Ef=514,Ql=515,Cf=516,Rf=517,If=518,Pf=519,sa=35044,oi=35048;var jl="300 es",wn=2e3,Lr=2001;var ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,Tr=Math.PI/180,Fs=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function $l(n,e){return(n%e+e)%e}function Ip(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Pp(n,e,t){return n!==e?(t-n)/(e-n):0}function Er(n,e,t){return(1-t)*n+t*e}function Lp(n,e,t,i){return Er(n,e,1-Math.exp(-t*i))}function Dp(n,e=1){return e-Math.abs($l(n,e*2)-e)}function Up(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Np(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Fp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bp(n,e){return n+Math.random()*(e-n)}function Op(n){return n*(.5-Math.random())}function kp(n){n!==void 0&&(yu=n);let e=yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zp(n){return n*Tr}function Vp(n){return n*Fs}function Hp(n){return(n&n-1)===0&&n!==0}function Gp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),p=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function st(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St={DEG2RAD:Tr,RAD2DEG:Fs,generateUUID:jn,clamp:Qe,euclideanModulo:$l,mapLinear:Ip,inverseLerp:Pp,lerp:Er,damp:Lp,pingpong:Dp,smoothstep:Up,smootherstep:Np,randInt:Fp,randFloat:Bp,randFloatSpread:Op,seededRandom:kp,degToRad:zp,radToDeg:Vp,isPowerOfTwo:Hp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:st,denormalize:bn},Ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==p||c!==d||h!==g){let m=1-a,f=l*p+c*d+h*g+u*x,A=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let _=Math.sqrt(S),w=Math.atan2(_,f*A);m=Math.sin(m*w)/_,a=Math.sin(a*w)/_}let M=a*A;if(l=l*m+p*M,c=c*m+d*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*p,e[t+1]=l*g+h*p+c*u-a*d,e[t+2]=c*g+h*d+a*p-l*u,e[t+3]=h*g-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new L,vu=new rn,qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],g=i[8],x=s[0],m=s[3],f=s[6],A=s[1],S=s[4],M=s[7],_=s[2],w=s[5],C=s[8];return r[0]=o*x+a*A+l*_,r[3]=o*m+a*S+l*w,r[6]=o*f+a*M+l*C,r[1]=c*x+h*A+u*_,r[4]=c*m+h*S+u*w,r[7]=c*f+h*M+u*C,r[2]=p*x+d*A+g*_,r[5]=p*m+d*S+g*w,r[8]=p*f+d*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,g=t*u+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=p*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new qe;function eh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=Dr("canvas");return n.style.display="block",n}var Mu={};function Bs(n){n in Mu||(Mu[n]=!0,console.warn(n))}function Df(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Su=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let n={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wi]:{primaries:e,whitePoint:i,transfer:Pr,toXYZ:Su,fromXYZ:_u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Su,fromXYZ:_u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var et=Yp();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=Dr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qp=0,Os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,cl=new L,qt=class n extends ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nn,s=Nn,r=Yt,o=kn,a=gn,l=Cn,c=n.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=jn(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Gl;qt.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,_=(f+1)/2,w=(h+p)/4,C=(u+x)/4,T=(g+m)/4;return S>M&&S>_?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=C/i):M>_?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=T/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=C/r,s=T/r),this.set(i,s,r,t),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(p-h)/A,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new qt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ur=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Ro.subVectors(this.max,xr),xs.subVectors(e.a,xr),ys.subVectors(e.b,xr),vs.subVectors(e.c,xr),hi.subVectors(ys,xs),ui.subVectors(vs,ys),Bi.subVectors(xs,vs);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Bi.z,Bi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Bi.z,0,-Bi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Bi.y,Bi.x,0];return!ll(t,xs,ys,vs,Ro)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,xs,ys,vs,Ro))?!1:(Io.crossVectors(hi,ui),t=[Io.x,Io.y,Io.z],ll(t,xs,ys,vs,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Co=new fn,xs=new L,ys=new L,vs=new L,hi=new L,ui=new L,Bi=new L,xr=new L,Ro=new L,Io=new L,Oi=new L;function ll(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zp=new fn,yr=new L,hl=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(hl)),this.expandByPoint(yr.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new L,ul=new L,Po=new L,fi=new L,fl=new L,Lo=new L,dl=new L,Nr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ul.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=fi.dot(this.direction),l=-fi.dot(Po),c=fi.lengthSq(),h=Math.abs(1-o*o),u,p,d,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ul).addScaledVector(Po,p),d}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){fl.subVectors(t,e),Lo.subVectors(i,e),dl.crossVectors(fl,Lo);let o=this.direction.dot(dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,e);let l=a*this.direction.dot(Lo.crossVectors(fi,Lo));if(l<0)return null;let c=a*this.direction.dot(fl.cross(fi));if(c<0||l+c>o)return null;let h=-a*fi.dot(dl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,p,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,p,d,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,p,d,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,g=c*h,x=c*u;t[0]=p+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,g=c*h,x=c*u;t[0]=p-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+x,t[1]=l*u,t[5]=x*c+p,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-p*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=p-x*u}else if(e.order==="XZY"){let p=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,Qp)}lookAt(e,t,i){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),di.crossVectors(i,nn),di.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),di.crossVectors(i,nn)),di.normalize(),Do.crossVectors(nn,di),s[0]=di.x,s[4]=Do.x,s[8]=nn.x,s[1]=di.y,s[5]=Do.y,s[9]=nn.y,s[2]=di.z,s[6]=Do.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],g=i[2],x=i[6],m=i[10],f=i[14],A=i[3],S=i[7],M=i[11],_=i[15],w=s[0],C=s[4],T=s[8],y=s[12],v=s[1],R=s[5],D=s[9],N=s[13],z=s[2],B=s[6],k=s[10],Y=s[14],H=s[3],j=s[7],Z=s[11],ie=s[15];return r[0]=o*w+a*v+l*z+c*H,r[4]=o*C+a*R+l*B+c*j,r[8]=o*T+a*D+l*k+c*Z,r[12]=o*y+a*N+l*Y+c*ie,r[1]=h*w+u*v+p*z+d*H,r[5]=h*C+u*R+p*B+d*j,r[9]=h*T+u*D+p*k+d*Z,r[13]=h*y+u*N+p*Y+d*ie,r[2]=g*w+x*v+m*z+f*H,r[6]=g*C+x*R+m*B+f*j,r[10]=g*T+x*D+m*k+f*Z,r[14]=g*y+x*N+m*Y+f*ie,r[3]=A*w+S*v+M*z+_*H,r[7]=A*C+S*R+M*B+_*j,r[11]=A*T+S*D+M*k+_*Z,r[15]=A*y+S*N+M*Y+_*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*d-i*l*d)+x*(+t*l*d-t*c*p+r*o*p-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+f*(-s*a*h-t*l*u+t*a*p+s*o*u-i*o*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],g=e[12],x=e[13],m=e[14],f=e[15],A=u*m*c-x*p*c+x*l*d-a*m*d-u*l*f+a*p*f,S=g*p*c-h*m*c-g*l*d+o*m*d+h*l*f-o*p*f,M=h*x*c-g*u*c+g*a*d-o*x*d-h*a*f+o*u*f,_=g*u*l-h*x*l-g*a*p+o*x*p+h*a*m-o*u*m,w=t*A+i*S+s*M+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=A*C,e[1]=(x*p*r-u*m*r-x*s*d+i*m*d+u*s*f-i*p*f)*C,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*f+i*l*f)*C,e[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*d-i*l*d)*C,e[4]=S*C,e[5]=(h*m*r-g*p*r+g*s*d-t*m*d-h*s*f+t*p*f)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*C,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*d+t*l*d)*C,e[8]=M*C,e[9]=(g*u*r-h*x*r-g*i*d+t*x*d+h*i*f-t*u*f)*C,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*f+t*a*f)*C,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*C,e[12]=_*C,e[13]=(h*x*s-g*u*s+g*i*p-t*x*p-h*i*m+t*u*m)*C,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*p+t*a*p)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,g=r*u,x=o*h,m=o*u,f=a*u,A=l*c,S=l*h,M=l*u,_=i.x,w=i.y,C=i.z;return s[0]=(1-(x+f))*_,s[1]=(d+M)*_,s[2]=(g-S)*_,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(p+f))*w,s[6]=(m+A)*w,s[7]=0,s[8]=(g+S)*C,s[9]=(m-A)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,h=1/o,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),p=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===wn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),p=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===wn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ms=new L,Sn=new je,Kp=new L(0,0,0),Qp=new L(1,1,1),di=new L,Do=new L,nn=new L,bu=new je,wu=new rn,Qt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jp=0,Au=new L,Ss=new rn,Jn=new je,Uo=new L,vr=new L,$p=new L,em=new rn,Tu=new L(1,0,0),Eu=new L(0,1,0),Cu=new L(0,0,1),Ru={type:"added"},tm={type:"removed"},_s={type:"childadded",child:null},pl={type:"childremoved",child:null},Tt=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Qt,i=new rn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(vr,Uo,this.up):Jn.lookAt(Uo,vr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(Jn),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new L,Zn=new L,ml=new L,Kn=new L,bs=new L,ws=new L,Iu=new L,gl=new L,xl=new L,yl=new L,vl=new gt,Ml=new gt,Sl=new gt,Qn=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),Zn.subVectors(i,t),ml.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Zn),l=_n.dot(ml),c=Zn.dot(Zn),h=Zn.dot(ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return vl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),vl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,i),Sl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),Zn.subVectors(e,t),_n.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),_n.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,i),ws.subVectors(r,i),gl.subVectors(e,i);let l=bs.dot(gl),c=ws.dot(gl);if(l<=0&&c<=0)return t.copy(i);xl.subVectors(e,s);let h=bs.dot(xl),u=ws.dot(xl);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(bs,o);yl.subVectors(e,r);let d=bs.dot(yl),g=ws.dot(yl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ws,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Iu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Iu,a);let f=1/(m+x+p);return o=x*f,a=p*f,t.copy(i).addScaledVector(bs,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},No={h:0,s:0,l:0};function _l(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=$l(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=Uf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return et.workingToColorSpace(Ft.copy(this),e),Math.round(Qe(Ft.r*255,0,255))*65536+Math.round(Qe(Ft.g*255,0,255))*256+Math.round(Qe(Ft.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Ft.copy(this),t);let i=Ft.r,s=Ft.g,r=Ft.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Xt){et.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,s=Ft.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(No);let i=Er(pi.h,No.h,t),s=Er(pi.s,No.s,t),r=Er(pi.l,No.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Fe;Fe.NAMES=Uf;var nm=0,En=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Hi,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(i.blending=this.blending),this.side!==An&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ea&&(i.blendSrc=this.blendSrc),this.blendDst!==ta&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new L,Fo=new Ie,im=0,Mt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sa,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),s=st(s,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sa&&(e.usage=this.usage),e}};var Br=class extends Mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Or=class extends Mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends Mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},sm=0,un=new je,bl=new Tt,As=new L,sn=new fn,Mr=new fn,It=new L,at=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?Or:Br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(sn.min,Mr.min),sn.expandByPoint(It),It.addVectors(sn.max,Mr.max),sn.expandByPoint(It)):(sn.expandByPoint(Mr.min),sn.expandByPoint(Mr.max))}sn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)It.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),It.add(As)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new L,l[T]=new L;let c=new L,h=new L,u=new L,p=new Ie,d=new Ie,g=new Ie,x=new L,m=new L;function f(T,y,v){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),p.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[T].add(x),a[y].add(x),a[v].add(x),l[T].add(m),l[y].add(m),l[v].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let T=0,y=A.length;T<y;++T){let v=A[T],R=v.start,D=v.count;for(let N=R,z=R+D;N<z;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new L,M=new L,_=new L,w=new L;function C(T){_.fromBufferAttribute(s,T),w.copy(_);let y=a[T];S.copy(y),S.sub(_.multiplyScalar(_.dot(y))).normalize(),M.crossVectors(w,y);let R=M.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,R)}for(let T=0,y=A.length;T<y;++T){let v=A[T],R=v.start,D=v.count;for(let N=R,z=R+D;N<z;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new Mt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new je,ki=new Nr,Bo=new Tn,Lu=new L,Oo=new L,ko=new L,zo=new L,wl=new L,Vo=new L,Du=new L,Ho=new L,ct=class extends Tt{constructor(e=new at,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wl.fromBufferAttribute(u,e),o?Vo.addScaledVector(wl,h):Vo.addScaledVector(wl.sub(t),h))}t.add(Vo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Bo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Bo,Lu)===null||ki.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Pu.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,_=S;M<_;M+=3){let w=a.getX(M),C=a.getX(M+1),T=a.getX(M+2);s=Go(this,f,e,i,c,h,u,w,C,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let A=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Go(this,o,e,i,c,h,u,A,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,_=S;M<_;M+=3){let w=M,C=M+1,T=M+2;s=Go(this,f,e,i,c,h,u,w,C,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let A=m,S=m+1,M=m+2;s=Go(this,o,e,i,c,h,u,A,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rm(n,e,t,i,s,r,o,a){let l;if(e.side===Dt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===An,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:n}}function Go(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Oo),n.getVertexPosition(l,ko),n.getVertexPosition(c,zo);let h=rm(n,e,t,i,Oo,ko,zo,Du);if(h){let u=new L;Qn.getBarycoord(Du,Oo,ko,zo,u),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,l,c,u,new Ie)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,l,c,u,new Ie)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new L,materialIndex:0};Qn.getNormal(Oo,ko,zo,p.normal),h.face=p,h.barycoord=u}return h}var xi=class n extends at{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(x,m,f,A,S,M,_,w,C,T,y){let v=M/C,R=_/T,D=M/2,N=_/2,z=w/2,B=C+1,k=T+1,Y=0,H=0,j=new L;for(let Z=0;Z<k;Z++){let ie=Z*R-N;for(let Me=0;Me<B;Me++){let Ge=Me*v-D;j[x]=Ge*A,j[m]=ie*S,j[f]=z,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[f]=w>0?1:-1,h.push(j.x,j.y,j.z),u.push(Me/C),u.push(1-Z/T),Y+=1}}for(let Z=0;Z<T;Z++)for(let ie=0;ie<C;ie++){let Me=p+ie+B*Z,Ge=p+ie+B*(Z+1),Xe=p+(ie+1)+B*(Z+1),ze=p+(ie+1)+B*Z;l.push(Me,Ge,ze),l.push(Ge,Xe,ze),H+=6}a.addGroup(d,H,y),d+=H,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kt(n){let e={};for(let t=0;t<n.length;t++){let i=Qi(n[t]);for(let s in i)e[s]=i[s]}return e}function om(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function th(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var bc={clone:Qi,merge:kt},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},kr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new L,Uu=new Ie,Nu=new Ie,Bt=class extends kr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Nu),t.subVectors(Nu,Uu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,Es=1,ca=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Ts,Es,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Ts,Es,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Ts,Es,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Ts,Es,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Ts,Es,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Ts,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zr=class extends qt{constructor(e=[],t=Zi,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xi(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:ii});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=Yt),new ca(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Lt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Xi=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ti=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sa,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new L,zs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=bn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),s=st(s,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cs,Sr=new L,Rs=new L,Is=new L,Ps=new Ie,_r=new Ie,Nf=new je,Wo=new L,br=new L,Xo=new L,Fu=new Ie,Al=new Ie,Bu=new Ie,yi=class extends Tt{constructor(e=new ni){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vr(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new zs(i,3,0,!1)),Cs.setAttribute("uv",new zs(i,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Is.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Yo(Wo.set(-.5,-.5,0),Is,o,Rs,s,r),Yo(br.set(.5,-.5,0),Is,o,Rs,s,r),Yo(Xo.set(.5,.5,0),Is,o,Rs,s,r),Fu.set(0,0),Al.set(1,0),Bu.set(1,1);let a=e.ray.intersectTriangle(Wo,br,Xo,!1,Sr);if(a===null&&(Yo(br.set(-.5,.5,0),Is,o,Rs,s,r),Al.set(0,1),a=e.ray.intersectTriangle(Wo,Xo,br,!1,Sr),a===null))return;let l=e.ray.origin.distanceTo(Sr);l<e.near||l>e.far||t.push({distance:l,point:Sr.clone(),uv:Qn.getInterpolation(Sr,Wo,br,Xo,Fu,Al,Bu,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Yo(n,e,t,i,s,r){Ps.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Ps.x-s*Ps.y,_r.y=s*Ps.x+r*Ps.y):_r.copy(Ps),n.copy(e),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(Nf)}var vi=class extends qt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Kt,h=Kt,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Mt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new je,Ou=new je,qo=[],ku=new fn,hm=new je,wr=new ct,Ar=new Tn,Hr=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),ku.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),Ar.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(i),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Ou.multiplyMatrices(i,Ls),wr.matrixWorld=Ou,wr.raycast(e,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=r,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Wa,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tl=new L,um=new L,fm=new qe,Un=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Tl.subVectors(i,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Tl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fm.getNormalMatrix(e),s=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Tn,dm=new Ie(.5,.5),Jo=new L,Hs=class{constructor(e=new Un,t=new Un,i=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],g=r[8],x=r[9],m=r[10],f=r[11],A=r[12],S=r[13],M=r[14],_=r[15];if(s[0].setComponents(c-o,d-h,f-g,_-A).normalize(),s[1].setComponents(c+o,d+h,f+g,_+A).normalize(),s[2].setComponents(c+a,d+u,f+x,_+S).normalize(),s[3].setComponents(c-a,d-u,f-x,_-S).normalize(),i)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,d-p,f-m,_-M).normalize();else if(s[4].setComponents(c-l,d-p,f-m,_-M).normalize(),t===wn)s[5].setComponents(c+l,d+p,f+m,_+M).normalize();else if(t===Lr)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=dm.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zu=new je,Nl=new Nr,Zo=new Tn,Ko=new L,Gr=class extends Tt{constructor(e=new at,t=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;zu.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,x=d;g<x;g++){let m=c.getX(g);Ko.fromBufferAttribute(u,m),Vu(Ko,m,l,s,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=p,x=d;g<x;g++)Ko.fromBufferAttribute(u,g),Vu(Ko,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vu(n,e,t,i,s,r,o){let a=Nl.distanceSqToPoint(n);if(a<t){let l=new L;Nl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends qt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wr=class extends qt{constructor(e,t,i=Ai,s,r,o,a=Kt,l=Kt,c,h=Ns,u=1){if(h!==Ns&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yi=class n extends at{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],g=0,x=[],m=i/2,f=0;A(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(p,3)),this.setAttribute("uv",new it(d,2));function A(){let M=new L,_=new L,w=0,C=(t-e)/i;for(let T=0;T<=r;T++){let y=[],v=T/r,R=v*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,z=N*l+a,B=Math.sin(z),k=Math.cos(z);_.x=R*B,_.y=-v*i+m,_.z=R*k,u.push(_.x,_.y,_.z),M.set(B,C,k).normalize(),p.push(M.x,M.y,M.z),d.push(N,1-v),y.push(g++)}x.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let v=x[y][T],R=x[y+1][T],D=x[y+1][T+1],N=x[y][T+1];(e>0||y!==0)&&(h.push(v,R,N),w+=3),(t>0||y!==r-1)&&(h.push(R,D,N),w+=3)}c.addGroup(f,w,0),f+=w}function S(M){let _=g,w=new Ie,C=new L,T=0,y=M===!0?e:t,v=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*v,0),p.push(0,v,0),d.push(.5,.5),g++;let R=g;for(let D=0;D<=s;D++){let z=D/s*l+a,B=Math.cos(z),k=Math.sin(z);C.x=y*k,C.y=m*v,C.z=y*B,u.push(C.x,C.y,C.z),p.push(0,v,0),w.x=B*.5+.5,w.y=k*.5*v+.5,d.push(w.x,w.y),g++}for(let D=0;D<s;D++){let N=_+D,z=R+D;M===!0?h.push(z,z+1,N):h.push(z+1,z,N),T+=3}c.addGroup(f,T,M===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends dn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Qo=new L,El=new nh,Cl=new nh,Rl=new nh,Si=class extends dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),c=Qo);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),El.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,m),Cl.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,m),Rl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(El.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Cl.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Rl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(El.calc(l),Cl.calc(l),Rl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function pm(n,e){let t=1-n;return t*t*e}function mm(n,e){return 2*(1-n)*n*e}function gm(n,e){return n*n*e}function Cr(n,e,t,i){return pm(n,e)+mm(n,t)+gm(n,i)}function xm(n,e){let t=1-n;return t*t*t*e}function ym(n,e){let t=1-n;return 3*t*t*n*e}function vm(n,e){return 3*(1-n)*n*n*e}function Mm(n,e){return n*n*n*e}function Rr(n,e,t,i,s){return xm(n,e)+ym(n,t)+vm(n,i)+Mm(n,s)}var ua=class extends dn{constructor(e=new Ie,t=new Ie,i=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends dn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends dn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends dn{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends dn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Hu(a,l.x,c.x,h.x,u.x),Hu(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Sm=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:Si,CubicBezierCurve:ua,CubicBezierCurve3:fa,EllipseCurve:Yr,LineCurve:da,LineCurve3:pa,QuadraticBezierCurve:ma,QuadraticBezierCurve3:qr,SplineCurve:ga});var Bn=class n extends at{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,d=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let A=f*p-o;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-A,0),x.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let S=A+c*f,M=A+c*(f+1),_=A+1+c*(f+1),w=A+1+c*f;d.push(S,M,w),d.push(M,_,w)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pn=class n extends at{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,p=new L,d=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let A=[],S=f/i,M=0;f===0&&o===0?M=.5/t:f===i&&l===Math.PI&&(M=-.5/t);for(let _=0;_<=t;_++){let w=_/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(w+M,1-S),A.push(c++)}h.push(A)}for(let f=0;f<i;f++)for(let A=0;A<t;A++){let S=h[f][A+1],M=h[f][A],_=h[f+1][A],w=h[f+1][A+1];(f!==0||o>0)&&d.push(S,M,w),(f!==i-1||l<Math.PI)&&d.push(M,_,w)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qi=class n extends at{constructor(e=new qr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Ie,h=new L,u=[],p=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(p,3)),this.setAttribute("uv",new it(d,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),A(),f()}function m(S){h=e.getPointAt(S/t,h);let M=o.normals[S],_=o.binormals[S];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,T=Math.sin(C),y=-Math.cos(C);l.x=y*M.x+T*_.x,l.y=y*M.y+T*_.y,l.z=y*M.z+T*_.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let _=(s+1)*(S-1)+(M-1),w=(s+1)*S+(M-1),C=(s+1)*S+M,T=(s+1)*(S-1)+M;g.push(_,w,T),g.push(w,C,T)}}function A(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Sm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mn=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jr=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends Ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ll:r=e,a=2*t-i;break;case Dl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:o=e,l=2*i-t;break;case Dl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,f=-p*m+2*p*x-p*g,A=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let _=0;_!==a;++_)r[_]=f*o[h+_]+A*o[c+_]+S*o[l+_]+M*o[u+_];return r}},Ma=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Sa=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_m(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,p=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[p+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ia;var _i=class extends on{constructor(e,t,i){super(e,t,i)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ir;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends on{constructor(e,t,i,s){super(e,t,i,s)}};_a.prototype.ValueTypeName="color";var ba=class extends on{constructor(e,t,i,s){super(e,t,i,s)}};ba.prototype.ValueTypeName="number";var wa=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zr=class extends on{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends on{constructor(e,t,i){super(e,t,i)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ir;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends on{constructor(e,t,i,s){super(e,t,i,s)}};Aa.prototype.ValueTypeName="vector";var Ta=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ff=new Ta,Ea=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends Ws{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Il=new je,Gu=new L,Wu=new L,Fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qr=class extends kr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends Fl{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$r=class extends Ws{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ca=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ih="\\[\\]\\.:\\/",bm=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",wm="[^"+ih.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",sh),Tm=/(WCOD+)?/.source.replace("WCOD",wm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Rm=new RegExp("^"+Am+Tm+Em+Cm+"$"),Im=["material","materials","bones","map"],Ol=class{constructor(e,t,i){let s=i||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Ol;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y1=new Float32Array(1);function rh(n,e,t,i){let s=Pm(i);switch(t){case Jl:return n*e;case Wa:return n*e/s.components*s.byteLength;case Xa:return n*e/s.components*s.byteLength;case Kl:return n*e*2/s.components*s.byteLength;case Ya:return n*e*2/s.components*s.byteLength;case Zl:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case qa:return n*e*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:case Qa:return Math.max(n,16)*Math.max(e,8)/4;case Ja:case Ka:return Math.max(n,8)*Math.max(e,8)/2;case ja:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(n){switch(n){case Cn:case Wl:return{byteLength:1,components:1};case Xs:case Xl:case Ys:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Ai:case Va:case Rn:return{byteLength:4,components:1};case Yl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function od(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Bm(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,a0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,l0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,I0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,F0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,q0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Om,alphahash_pars_fragment:km,alphamap_fragment:zm,alphamap_pars_fragment:Vm,alphatest_fragment:Hm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:Ym,batching_vertex:qm,begin_vertex:Jm,beginnormal_vertex:Zm,bsdfs:Km,iridescence_fragment:Qm,bumpmap_pars_fragment:jm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:l0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:d0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:y0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:_0,fog_fragment:b0,fog_pars_fragment:w0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:T0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:C0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:F0,lights_fragment_begin:B0,lights_fragment_maps:O0,lights_fragment_end:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:Y0,map_particle_pars_fragment:q0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:K0,morphcolor_vertex:Q0,morphnormal_vertex:j0,morphtarget_pars_vertex:$0,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:lg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:Mg,shadowmap_vertex:Sg,shadowmask_pars_fragment:_g,skinbase_vertex:bg,skinning_pars_vertex:wg,skinning_vertex:Ag,skinnormal_vertex:Tg,specularmap_fragment:Eg,specularmap_pars_fragment:Cg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Ig,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ug,uv_vertex:Ng,worldpos_vertex:Fg,background_vert:Bg,background_frag:Og,backgroundCube_vert:kg,backgroundCube_frag:zg,cube_vert:Vg,cube_frag:Hg,depth_vert:Gg,depth_frag:Wg,distanceRGBA_vert:Xg,distanceRGBA_frag:Yg,equirect_vert:qg,equirect_frag:Jg,linedashed_vert:Zg,linedashed_frag:Kg,meshbasic_vert:Qg,meshbasic_frag:jg,meshlambert_vert:$g,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:cx,meshtoon_vert:lx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},fe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},zn={basic:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:kt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:kt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:kt([fe.points,fe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:kt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:kt([fe.common,fe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:kt([fe.sprite,fe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:kt([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:kt([fe.lights,fe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};zn.physical={uniforms:kt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var wc={r:0,b:0,g:0},ji=new Qt,xx=new je;function yx(n,e,t,i,s,r,o){let a=new Fe(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,_=g(S);_===null?f(a,l):_&&_.isColor&&(f(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===eo)?(h===void 0&&(h=new ct(new xi(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Qi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(M.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(ji)),h.material.toneMapped=et.getTransfer(_.colorSpace)!==rt,(u!==_||p!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ct(new Bn(2,2),new Jt({name:"BackgroundMaterial",uniforms:Qi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=et.getTransfer(_.colorSpace)!==rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,M){S.getRGB(wc,th(n)),i.buffers.color.setClear(wc.r,wc.g,wc.b,M,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:x,addToRenderList:m,dispose:A}}function vx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(v,R,D,N,z){let B=!1,k=u(N,D,R);r!==k&&(r=k,c(r.object)),B=d(v,N,D,z),B&&g(v,N,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(v,R,D,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,R,D){let N=D.wireframe===!0,z=i[v.id];z===void 0&&(z={},i[v.id]=z);let B=z[R.id];B===void 0&&(B={},z[R.id]=B);let k=B[N];return k===void 0&&(k=p(l()),B[N]=k),k}function p(v){let R=[],D=[],N=[];for(let z=0;z<t;z++)R[z]=0,D[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:v,attributes:{},index:null}}function d(v,R,D,N){let z=r.attributes,B=R.attributes,k=0,Y=D.getAttributes();for(let H in Y)if(Y[H].location>=0){let Z=z[H],ie=B[H];if(ie===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function g(v,R,D,N){let z={},B=R.attributes,k=0,Y=D.getAttributes();for(let H in Y)if(Y[H].location>=0){let Z=B[H];Z===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),z[H]=ie,k++}r.attributes=z,r.attributesNum=k,r.index=N}function x(){let v=r.newAttributes;for(let R=0,D=v.length;R<D;R++)v[R]=0}function m(v){f(v,0)}function f(v,R){let D=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;D[v]=1,N[v]===0&&(n.enableVertexAttribArray(v),N[v]=1),z[v]!==R&&(n.vertexAttribDivisor(v,R),z[v]=R)}function A(){let v=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==v[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function S(v,R,D,N,z,B,k){k===!0?n.vertexAttribIPointer(v,R,D,z,B):n.vertexAttribPointer(v,R,D,N,z,B)}function M(v,R,D,N){x();let z=N.attributes,B=D.getAttributes(),k=R.defaultAttributeValues;for(let Y in B){let H=B[Y];if(H.location>=0){let j=z[Y];if(j===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let Z=j.normalized,ie=j.itemSize,Me=e.get(j);if(Me===void 0)continue;let Ge=Me.buffer,Xe=Me.type,ze=Me.bytesPerElement,q=Xe===n.INT||Xe===n.UNSIGNED_INT||j.gpuType===Va;if(j.isInterleavedBufferAttribute){let K=j.data,pe=K.stride,Pe=j.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<H.locationSize;ge++)f(H.location+ge,K.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ge=0;ge<H.locationSize;ge++)S(H.location+ge,ie/H.locationSize,Xe,Z,pe*ze,(Pe+ie/H.locationSize*ge)*ze,q)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)f(H.location+K,j.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let K=0;K<H.locationSize;K++)S(H.location+K,ie/H.locationSize,Xe,Z,ie*ze,ie/H.locationSize*K*ze,q)}}else if(k!==void 0){let Z=k[Y];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(H.location,Z);break;case 3:n.vertexAttrib3fv(H.location,Z);break;case 4:n.vertexAttrib4fv(H.location,Z);break;default:n.vertexAttrib1fv(H.location,Z)}}}}A()}function _(){T();for(let v in i){let R=i[v];for(let D in R){let N=R[D];for(let z in N)h(N[z].object),delete N[z];delete R[D]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let D in R){let N=R[D];for(let z in N)h(N[z].object),delete N[z];delete R[D]}delete i[v.id]}function C(v){for(let R in i){let D=i[R];if(D[v.id]===void 0)continue;let N=D[v.id];for(let z in N)h(N[z].object),delete N[z];delete D[v.id]}}function T(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function Mx(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let T=C===Ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Cn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!T)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:_,maxSamples:w}}function _x(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Un,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let A=r?0:i,S=A*4,M=f.clippingState||null;l.value=M,M=h(g,p,S,d);for(let _=0;_!==S;++_)M[_]=t[_];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=d+x*4,A=p.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function bx(n){let e=new WeakMap;function t(o,a){return a===Oa?o.mapping=Zi:a===ka&&(o.mapping=Ki),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===ka)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new la(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ks=4,Bf=[.125,.215,.35,.446,.526,.582],ts=20,oh=new Qr,Of=new Fe,ah=null,ch=0,lh=0,hh=!1,es=(1+Math.sqrt(5))/2,Zs=1/es,kf=[new L(-es,Zs,0),new L(es,Zs,0),new L(-Zs,0,es),new L(Zs,0,es),new L(0,es,-Zs),new L(0,es,Zs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],wx=new L,Ec=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=wx}=r;ah=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,ch,lh),this._renderer.xr.enabled=hh,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Ys,format:gn,colorSpace:Wi,depthBuffer:!1},s=zf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(r)),this._blurMaterial=Tx(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,i,s,r){let l=new Bt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Of),u.toneMapping=si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ot({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),m=new ct(new xi,x),f=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,f=!0):(x.color.copy(Of),f=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let _=this._cubeSize;Ac(s,M*_,S>2?_:0,_,_),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zi||e.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ac(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,oh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kf[(s-r-1)%kf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ct(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ts-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let f=[],A=0;for(let C=0;C<ts;++C){let T=C/x,y=Math.exp(-T*T/2);f.push(y),C===0?A+=y:C<m&&(A+=2*y)}for(let C=0;C<f.length;C++)f[C]=f[C]/A;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;let M=this._sizeLods[s],_=3*M*(s>S-Ks?s-S+Ks:0),w=4*(this._cubeSize-M);Ac(t,_,w,3*M,2*M),l.setRenderTarget(t),l.render(u,oh)}};function Ax(n){let e=[],t=[],i=[],s=n,r=n-Ks+1+Bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ks?l=Bf[o-n+Ks-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,f=1,A=new Float32Array(x*g*d),S=new Float32Array(m*g*d),M=new Float32Array(f*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,T=w>2?0:-1,y=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];A.set(y,x*g*w),S.set(p,m*g*w);let v=[w,w,w,w,w,w];M.set(v,f*g*w)}let _=new at;_.setAttribute("position",new Mt(A,x)),_.setAttribute("uv",new Mt(S,m)),_.setAttribute("faceIndex",new Mt(M,f)),e.push(_),s>Ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zf(n,e,t){let i=new Fn(n,e,t);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ac(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Tx(n,e,t){let i=new Float32Array(ts),s=new L(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Vf(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Hf(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Mh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ex(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Oa||l===ka,h=l===Zi||l===Ki;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ec(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ec(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Cx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,e,t,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)e.update(p[d],n.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let S=0,M=A.length;S<M;S+=3){let _=A[S+0],w=A[S+1],C=A[S+2];p.push(_,w,w,C,C,_)}}else if(g!==void 0){let A=g.array;x=g.version;for(let S=0,M=A.length/3-1;S<M;S+=3){let _=S+0,w=S+1,C=S+2;p.push(_,w,w,C,C,_)}}else return;let m=new(eh(p)?Or:Br)(p,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ix(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),t.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*o,g),t.update(d,i,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,i,1)}function u(p,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,x,0,g);let f=0;for(let A=0;A<g;A++)f+=d[A]*x[A];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,e,t){let i=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*_*4*u),C=new Ur(w,M,_,u);C.type=Rn,C.needsUpdate=!0;let T=S*4;for(let v=0;v<u;v++){let R=m[v],D=f[v],N=A[v],z=M*_*4*v;for(let B=0;B<R.count;B++){let k=B*T;d===!0&&(s.fromBufferAttribute(R,B),w[z+k+0]=s.x,w[z+k+1]=s.y,w[z+k+2]=s.z,w[z+k+3]=0),g===!0&&(s.fromBufferAttribute(D,B),w[z+k+4]=s.x,w[z+k+5]=s.y,w[z+k+6]=s.z,w[z+k+7]=0),x===!0&&(s.fromBufferAttribute(N,B),w[z+k+8]=s.x,w[z+k+9]=s.y,w[z+k+10]=s.z,w[z+k+11]=N.itemSize===4?s.w:1)}}p={count:u,texture:C,size:new Ie(M,_)},i.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Dx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ad=new qt,Gf=new Wr(1,1),cd=new Ur,ld=new aa,hd=new zr,Wf=[],Xf=[],Yf=new Float32Array(16),qf=new Float32Array(9),Jf=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rc(n,e){let t=Xf[e];t===void 0&&(t=new Int32Array(e),Xf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Jf.set(i),n.uniformMatrix2fv(this.addr,!1,Jf),Rt(t,i)}}function kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),Rt(t,i)}}function zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Yf.set(i),n.uniformMatrix4fv(this.addr,!1,Yf),Rt(t,i)}}function Vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function Xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gf.compareFunction=Ql,r=Gf):r=ad,t.setTexture2D(e||r,s)}function Kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ld,s)}function Qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hd,s)}function jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cd,s)}function $x(n){switch(n){case 5126:return Ux;case 35664:return Nx;case 35665:return Fx;case 35666:return Bx;case 35674:return Ox;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return Yx;case 36295:return qx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}function ey(n,e){n.uniform1fv(this.addr,e)}function ty(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function ny(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function iy(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function sy(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ry(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oy(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ay(n,e){n.uniform1iv(this.addr,e)}function cy(n,e){n.uniform2iv(this.addr,e)}function ly(n,e){n.uniform3iv(this.addr,e)}function hy(n,e){n.uniform4iv(this.addr,e)}function uy(n,e){n.uniform1uiv(this.addr,e)}function fy(n,e){n.uniform2uiv(this.addr,e)}function dy(n,e){n.uniform3uiv(this.addr,e)}function py(n,e){n.uniform4uiv(this.addr,e)}function my(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ad,r[o])}function gy(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ld,r[o])}function xy(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hd,r[o])}function yy(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cd,r[o])}function vy(n){switch(n){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return fy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return yy}}var fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vy(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Zf(n,e){n.seq.push(e),n.map[e.id]=e}function My(n,e,t){let i=n.name,s=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(t,c===void 0?new fh(a,n,e):new dh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new ph(a),Zf(t,u)),t=u}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);My(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Sy=37297,_y=0;function by(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Qf=new qe;function wy(n){et._getMatrix(Qf,et.workingColorSpace,n);let e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Pr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+by(n.getShaderSource(e),a)}else return r}function Ay(n,e){let t=wy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ty(n,e){let t;switch(e){case pf:t="Linear";break;case mf:t="Reinhard";break;case gf:t="Cineon";break;case xf:t="ACESFilmic";break;case vf:t="AgX";break;case Mf:t="Neutral";break;case yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new L;function Ey(){et.getLuminanceCoefficients(Tc);let n=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Ry(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Iy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oo(n){return n!==""}function $f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(Py,Dy)}var Ly=new Map;function Dy(n,e){let t=Ke[e];if(t===void 0){let i=Ly.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(Uy,Ny)}function Ny(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function By(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zi:case Ki:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Oy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function ky(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ba:e="ENVMAP_BLENDING_MULTIPLY";break;case ff:e="ENVMAP_BLENDING_MIX";break;case df:e="ENVMAP_BLENDING_ADD";break}return e}function zy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fy(t),c=By(t),h=Oy(t),u=ky(t),p=zy(t),d=Cy(t),g=Ry(r),x=s.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),f.length>0&&(f+=`
`)):(m=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),f=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Ke.tonemapping_pars_fragment:"",t.toneMapping!==si?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Ay("linearToOutputTexel",t.outputColorSpace),Ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=mh(o),o=$f(o,t),o=ed(o,t),a=mh(a),a=$f(a,t),a=ed(a,t),o=td(o),a=td(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=A+m+o,M=A+f+a,_=Kf(s,s.VERTEX_SHADER,S),w=Kf(s,s.FRAGMENT_SHADER,M);s.attachShader(x,_),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",B=D.trim(),k=N.trim(),Y=z.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,w);else{let Z=jf(s,_,"vertex"),ie=jf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Z+`
`+ie)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||Y==="")&&(j=!1);j&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(_),s.deleteShader(w),T=new Qs(s,x),y=Iy(s,x)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Sy)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var Hy=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xh(e),t.set(e,i)),i}},xh=class{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}};function Gy(n,e,t,i,s,r,o){let a=new Fr,l=new gh,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,R,D,N){let z=D.fog,B=N.geometry,k=y.isMeshStandardMaterial?D.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),H=Y&&Y.mapping===eo?Y.image.height:null,j=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=Z!==void 0?Z.length:0,Me=0;B.morphAttributes.position!==void 0&&(Me=1),B.morphAttributes.normal!==void 0&&(Me=2),B.morphAttributes.color!==void 0&&(Me=3);let Ge,Xe,ze,q;if(j){let nt=zn[j];Ge=nt.vertexShader,Xe=nt.fragmentShader}else Ge=y.vertexShader,Xe=y.fragmentShader,l.update(y),ze=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);let K=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Pe=N.isInstancedMesh===!0,ge=N.isBatchedMesh===!0,Je=!!y.map,me=!!y.matcap,P=!!Y,Le=!!y.aoMap,Se=!!y.lightMap,ee=!!y.bumpMap,te=!!y.normalMap,Ve=!!y.displacementMap,ye=!!y.emissiveMap,Ye=!!y.metalnessMap,_t=!!y.roughnessMap,ut=y.anisotropy>0,I=y.clearcoat>0,b=y.dispersion>0,V=y.iridescence>0,J=y.sheen>0,$=y.transmission>0,X=ut&&!!y.anisotropyMap,Ce=I&&!!y.clearcoatMap,oe=I&&!!y.clearcoatNormalMap,_e=I&&!!y.clearcoatRoughnessMap,Ae=V&&!!y.iridescenceMap,ne=V&&!!y.iridescenceThicknessMap,de=J&&!!y.sheenColorMap,Be=J&&!!y.sheenRoughnessMap,Te=!!y.specularMap,ue=!!y.specularColorMap,He=!!y.specularIntensityMap,U=$&&!!y.transmissionMap,ae=$&&!!y.thicknessMap,he=!!y.gradientMap,be=!!y.alphaMap,se=y.alphaTest>0,Q=!!y.alphaHash,Re=!!y.extensions,We=si;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=n.toneMapping);let ht={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Ge,fragmentShader:Xe,defines:y.defines,customVertexShaderID:ze,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ge,batchingColor:ge&&N._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&N.instanceColor!==null,instancingMorph:Pe&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Wi,alphaToCoverage:!!y.alphaToCoverage,map:Je,matcap:me,envMap:P,envMapMode:P&&Y.mapping,envMapCubeUVHeight:H,aoMap:Le,lightMap:Se,bumpMap:ee,normalMap:te,displacementMap:p&&Ve,emissiveMap:ye,normalMapObjectSpace:te&&y.normalMapType===wf,normalMapTangentSpace:te&&y.normalMapType===_c,metalnessMap:Ye,roughnessMap:_t,anisotropy:ut,anisotropyMap:X,clearcoat:I,clearcoatMap:Ce,clearcoatNormalMap:oe,clearcoatRoughnessMap:_e,dispersion:b,iridescence:V,iridescenceMap:Ae,iridescenceThicknessMap:ne,sheen:J,sheenColorMap:de,sheenRoughnessMap:Be,specularMap:Te,specularColorMap:ue,specularIntensityMap:He,transmission:$,transmissionMap:U,thicknessMap:ae,gradientMap:he,opaque:y.transparent===!1&&y.blending===Hi&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:se,alphaHash:Q,combine:y.combine,mapUv:Je&&x(y.map.channel),aoMapUv:Le&&x(y.aoMap.channel),lightMapUv:Se&&x(y.lightMap.channel),bumpMapUv:ee&&x(y.bumpMap.channel),normalMapUv:te&&x(y.normalMap.channel),displacementMapUv:Ve&&x(y.displacementMap.channel),emissiveMapUv:ye&&x(y.emissiveMap.channel),metalnessMapUv:Ye&&x(y.metalnessMap.channel),roughnessMapUv:_t&&x(y.roughnessMap.channel),anisotropyMapUv:X&&x(y.anisotropyMap.channel),clearcoatMapUv:Ce&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(y.sheenRoughnessMap.channel),specularMapUv:Te&&x(y.specularMap.channel),specularColorMapUv:ue&&x(y.specularColorMap.channel),specularIntensityMapUv:He&&x(y.specularIntensityMap.channel),transmissionMapUv:U&&x(y.transmissionMap.channel),thicknessMapUv:ae&&x(y.thicknessMap.channel),alphaMapUv:be&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(te||ut),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Je||be),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Je&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===rt,decodeVideoTextureEmissive:ye&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xt,flipSided:y.side===Dt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function f(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)v.push(R),v.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(A(v,y),S(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function A(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let v=g[y.type],R;if(v){let D=zn[v];R=bc.clone(D.uniforms)}else R=y.uniforms;return R}function _(y,v){let R;for(let D=0,N=h.length;D<N;D++){let z=h[D];if(z.cacheKey===v){R=z,++R.usedTimes;break}}return R===void 0&&(R=new Vy(n,v,y,r),h.push(R)),R}function w(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:_,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:T}}function Wy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function id(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,p,d,g,x,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,p,d,g,x,m){let f=o(u,p,d,g,x,m);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(u,p,d,g,x,m){let f=o(u,p,d,g,x,m);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||Xy),i.length>1&&i.sort(p||id),s.length>1&&s.sort(p||id)}function h(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new sd,n.set(i,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Fe};break;case"SpotLight":t={position:new L,direction:new L,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Jy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zy=0;function Ky(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qy(n){let e=new qy,t=Jy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new je,o=new je;function a(c){let h=0,u=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,f=0,A=0,S=0,M=0,_=0,w=0,C=0;c.sort(Ky);for(let y=0,v=c.length;y<v;y++){let R=c[y],D=R.color,N=R.intensity,z=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,p+=D.b*N;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],N);C++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,H=t.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=R.shadow.matrix,A++}i.directional[d]=k,d++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(D).multiplyScalar(N),k.distance=z,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;let Y=R.shadow;if(R.map&&(i.spotLightMap[_]=R.map,_++,Y.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[x]=Y.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=B,M++}x++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(D).multiplyScalar(N),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Y=R.shadow,H=t.get(R);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(N),k.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[f]=k,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==A||T.numPointShadows!==S||T.numSpotShadows!==M||T.numSpotMaps!==_||T.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=A,T.numPointShadows=S,T.numSpotShadows=M,T.numSpotMaps=_,T.numLightProbes=C,i.version=Zy++)}function l(c,h){let u=0,p=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let S=c[f];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function rd(n){let e=new Qy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rd(n),e.set(s,[a])):r>=o.length?(a=new rd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tv(n,e,t){let i=new Hs,s=new Ie,r=new Ie,o=new gt,a=new xa({depthPacking:bf}),l=new ya,c={},h=t.maxTextureSize,u={[An]:Dt,[Dt]:An,[xt]:xt},p=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:$y,fragmentShader:ev}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let f=this.type;this.render=function(w,C,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=f!==On&&this.type===On,z=f===On&&this.type!==On;for(let B=0,k=w.length;B<k;B++){let Y=w[B],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();if(s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||N===!0||z===!0){let ie=this.type!==On?{minFilter:Kt,magFilter:Kt}:{};H.map!==null&&H.map.dispose(),H.map=new Fn(s.x,s.y,ie),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let Z=H.getViewportCount();for(let ie=0;ie<Z;ie++){let Me=H.getViewport(ie);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),D.viewport(o),H.updateMatrices(Y,ie),i=H.getFrustum(),M(C,T,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===On&&A(H,T),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,v,R)};function A(w,C){let T=e.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,T,p,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,T,d,x,null)}function S(w,C,T,y){let v=null,R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)v=R;else if(v=T.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=v.uuid,N=C.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let B=z[N];B===void 0&&(B=v.clone(),z[N]=B,C.addEventListener("dispose",_)),v=B}if(v.visible=C.visible,v.wireframe=C.wireframe,y===On?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=n.properties.get(v);D.light=T}return v}function M(w,C,T,y,v){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===On)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let N=e.update(w),z=w.material;if(Array.isArray(z)){let B=N.groups;for(let k=0,Y=B.length;k<Y;k++){let H=B[k],j=z[H.materialIndex];if(j&&j.visible){let Z=S(w,j,y,v);w.onBeforeShadow(n,w,C,T,N,Z,H),n.renderBufferDirect(T,null,N,Z,w,H),w.onAfterShadow(n,w,C,T,N,Z,H)}}}else if(z.visible){let B=S(w,z,y,v);w.onBeforeShadow(n,w,C,T,N,B,null),n.renderBufferDirect(T,null,N,B,w,null),w.onAfterShadow(n,w,C,T,N,B,null)}}let D=w.children;for(let N=0,z=D.length;N<z;N++)M(D[N],C,T,y,v)}function _(w){w.target.removeEventListener("dispose",_);for(let T in c){let y=c[T],v=w.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var nv={[Ia]:Pa,[La]:Na,[Da]:Fa,[Gi]:Ua,[Pa]:Ia,[Na]:La,[Fa]:Da,[Ua]:Gi};function iv(n,e){function t(){let U=!1,ae=new gt,he=null,be=new gt(0,0,0,0);return{setMask:function(se){he!==se&&!U&&(n.colorMask(se,se,se,se),he=se)},setLocked:function(se){U=se},setClear:function(se,Q,Re,We,ht){ht===!0&&(se*=We,Q*=We,Re*=We),ae.set(se,Q,Re,We),be.equals(ae)===!1&&(n.clearColor(se,Q,Re,We),be.copy(ae))},reset:function(){U=!1,he=null,be.set(-1,0,0,0)}}}function i(){let U=!1,ae=!1,he=null,be=null,se=null;return{setReversed:function(Q){if(ae!==Q){let Re=e.get("EXT_clip_control");Q?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ae=Q;let We=se;se=null,this.setClear(We)}},getReversed:function(){return ae},setTest:function(Q){Q?K(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Q){he!==Q&&!U&&(n.depthMask(Q),he=Q)},setFunc:function(Q){if(ae&&(Q=nv[Q]),be!==Q){switch(Q){case Ia:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case Gi:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Na:n.depthFunc(n.GREATER);break;case Fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Q}},setLocked:function(Q){U=Q},setClear:function(Q){se!==Q&&(ae&&(Q=1-Q),n.clearDepth(Q),se=Q)},reset:function(){U=!1,he=null,be=null,se=null,ae=!1}}}function s(){let U=!1,ae=null,he=null,be=null,se=null,Q=null,Re=null,We=null,ht=null;return{setTest:function(nt){U||(nt?K(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!U&&(n.stencilMask(nt),ae=nt)},setFunc:function(nt,Gn,Dn){(he!==nt||be!==Gn||se!==Dn)&&(n.stencilFunc(nt,Gn,Dn),he=nt,be=Gn,se=Dn)},setOp:function(nt,Gn,Dn){(Q!==nt||Re!==Gn||We!==Dn)&&(n.stencilOp(nt,Gn,Dn),Q=nt,Re=Gn,We=Dn)},setLocked:function(nt){U=nt},setClear:function(nt){ht!==nt&&(n.clearStencil(nt),ht=nt)},reset:function(){U=!1,ae=null,he=null,be=null,se=null,Q=null,Re=null,We=null,ht=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,A=null,S=null,M=null,_=null,w=null,C=new Fe(0,0,0),T=0,y=!1,v=null,R=null,D=null,N=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Y>=2);let j=null,Z={},ie=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Ge=new gt().fromArray(ie),Xe=new gt().fromArray(Me);function ze(U,ae,he,be){let se=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<he;Re++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(ae+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return Q}let q={};q[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Gi),ee(!1),te(kl),K(n.CULL_FACE),Le(ii);function K(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function pe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Pe(U,ae){return u[U]!==ae?(n.bindFramebuffer(U,ae),u[U]=ae,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ge(U,ae){let he=d,be=!1;if(U){he=p.get(ae),he===void 0&&(he=[],p.set(ae,he));let se=U.textures;if(he.length!==se.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Re=se.length;Q<Re;Q++)he[Q]=n.COLOR_ATTACHMENT0+Q;he.length=se.length,be=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,be=!0);be&&n.drawBuffers(he)}function Je(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let me={[gi]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[Zu]:n.FUNC_REVERSE_SUBTRACT};me[Ku]=n.MIN,me[Qu]=n.MAX;let P={[ju]:n.ZERO,[$u]:n.ONE,[ef]:n.SRC_COLOR,[ea]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[rf]:n.DST_COLOR,[nf]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[ta]:n.ONE_MINUS_SRC_ALPHA,[of]:n.ONE_MINUS_DST_COLOR,[sf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(U,ae,he,be,se,Q,Re,We,ht,nt){if(U===ii){x===!0&&(pe(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),U!==qu){if(U!==m||nt!==y){if((f!==gi||M!==gi)&&(n.blendEquation(n.FUNC_ADD),f=gi,M=gi),nt)switch(U){case Hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case Vl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,S=null,_=null,w=null,C.set(0,0,0),T=0,m=U,y=nt}return}se=se||ae,Q=Q||he,Re=Re||be,(ae!==f||se!==M)&&(n.blendEquationSeparate(me[ae],me[se]),f=ae,M=se),(he!==A||be!==S||Q!==_||Re!==w)&&(n.blendFuncSeparate(P[he],P[be],P[Q],P[Re]),A=he,S=be,_=Q,w=Re),(We.equals(C)===!1||ht!==T)&&(n.blendColor(We.r,We.g,We.b,ht),C.copy(We),T=ht),m=U,y=!1}function Se(U,ae){U.side===xt?pe(n.CULL_FACE):K(n.CULL_FACE);let he=U.side===Dt;ae&&(he=!he),ee(he),U.blending===Hi&&U.transparent===!1?Le(ii):Le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let be=U.stencilWrite;a.setTest(be),be&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function te(U){U!==Xu?(K(n.CULL_FACE),U!==R&&(U===kl?n.cullFace(n.BACK):U===Yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),R=U}function Ve(U){U!==D&&(k&&n.lineWidth(U),D=U)}function ye(U,ae,he){U?(K(n.POLYGON_OFFSET_FILL),(N!==ae||z!==he)&&(n.polygonOffset(ae,he),N=ae,z=he)):pe(n.POLYGON_OFFSET_FILL)}function Ye(U){U?K(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function _t(U){U===void 0&&(U=n.TEXTURE0+B-1),j!==U&&(n.activeTexture(U),j=U)}function ut(U,ae,he){he===void 0&&(j===null?he=n.TEXTURE0+B-1:he=j);let be=Z[he];be===void 0&&(be={type:void 0,texture:void 0},Z[he]=be),(be.type!==U||be.texture!==ae)&&(j!==he&&(n.activeTexture(he),j=he),n.bindTexture(U,ae||q[U]),be.type=U,be.texture=ae)}function I(){let U=Z[j];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(U){Ge.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ge.copy(U))}function Be(U){Xe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Xe.copy(U))}function Te(U,ae){let he=c.get(ae);he===void 0&&(he=new WeakMap,c.set(ae,he));let be=he.get(U);be===void 0&&(be=n.getUniformBlockIndex(ae,U.name),he.set(U,be))}function ue(U,ae){let be=c.get(ae).get(U);l.get(ae)!==be&&(n.uniformBlockBinding(ae,be,U.__bindingPointIndex),l.set(ae,be))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,Z={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,A=null,S=null,M=null,_=null,w=null,C=new Fe(0,0,0),T=0,y=!1,v=null,R=null,D=null,N=null,z=null,Ge.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:pe,bindFramebuffer:Pe,drawBuffers:ge,useProgram:Je,setBlending:Le,setMaterial:Se,setFlipSided:ee,setCullFace:te,setLineWidth:Ve,setPolygonOffset:ye,setScissorTest:Ye,activeTexture:_t,bindTexture:ut,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Ae,texImage3D:ne,updateUBOMapping:Te,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:_e,texSubImage2D:J,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Ce,scissor:de,viewport:Be,reset:He}}function sv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):Dr("canvas")}function x(I,b,V){let J=1,$=ut(I);if(($.width>V||$.height>V)&&(J=V/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(J*$.width),Ce=Math.floor(J*$.height);u===void 0&&(u=g(X,Ce));let oe=b?g(X,Ce):u;return oe.width=X,oe.height=Ce,oe.getContext("2d").drawImage(I,0,0,X,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Ce+")."),oe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,b,V,J,$=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=b;if(b===n.RED&&(V===n.FLOAT&&(X=n.R32F),V===n.HALF_FLOAT&&(X=n.R16F),V===n.UNSIGNED_BYTE&&(X=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.R8UI),V===n.UNSIGNED_SHORT&&(X=n.R16UI),V===n.UNSIGNED_INT&&(X=n.R32UI),V===n.BYTE&&(X=n.R8I),V===n.SHORT&&(X=n.R16I),V===n.INT&&(X=n.R32I)),b===n.RG&&(V===n.FLOAT&&(X=n.RG32F),V===n.HALF_FLOAT&&(X=n.RG16F),V===n.UNSIGNED_BYTE&&(X=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RG8UI),V===n.UNSIGNED_SHORT&&(X=n.RG16UI),V===n.UNSIGNED_INT&&(X=n.RG32UI),V===n.BYTE&&(X=n.RG8I),V===n.SHORT&&(X=n.RG16I),V===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGB8UI),V===n.UNSIGNED_SHORT&&(X=n.RGB16UI),V===n.UNSIGNED_INT&&(X=n.RGB32UI),V===n.BYTE&&(X=n.RGB8I),V===n.SHORT&&(X=n.RGB16I),V===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),V===n.UNSIGNED_INT&&(X=n.RGBA32UI),V===n.BYTE&&(X=n.RGBA8I),V===n.SHORT&&(X=n.RGBA16I),V===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){let Ce=$?Pr:et.getTransfer(J);V===n.FLOAT&&(X=n.RGBA32F),V===n.HALF_FLOAT&&(X=n.RGBA16F),V===n.UNSIGNED_BYTE&&(X=Ce===rt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(I,b){let V;return I?b===null||b===Ai||b===qs?V=n.DEPTH24_STENCIL8:b===Rn?V=n.DEPTH32F_STENCIL8:b===Xs&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ai||b===qs?V=n.DEPTH_COMPONENT24:b===Rn?V=n.DEPTH_COMPONENT32F:b===Xs&&(V=n.DEPTH_COMPONENT16),V}function _(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kt&&I.minFilter!==Yt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function w(I){let b=I.target;b.removeEventListener("dispose",w),T(b),b.isVideoTexture&&h.delete(b)}function C(I){let b=I.target;b.removeEventListener("dispose",C),v(b)}function T(I){let b=i.get(I);if(b.__webglInit===void 0)return;let V=I.source,J=p.get(V);if(J){let $=J[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&y(I),Object.keys(J).length===0&&p.delete(V)}i.remove(I)}function y(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let V=I.source,J=p.get(V);delete J[b.__cacheKey],o.memory.textures--}function v(I){let b=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let $=0;$<b.__webglFramebuffer[J].length;$++)n.deleteFramebuffer(b.__webglFramebuffer[J][$]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=I.textures;for(let J=0,$=V.length;J<$;J++){let X=i.get(V[J]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(I)}let R=0;function D(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function z(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function B(I,b){let V=i.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,I,b);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function k(I,b){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){q(V,I,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Y(I,b){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){q(V,I,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function H(I,b){let V=i.get(I);if(I.version>0&&V.__version!==I.version){K(V,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let j={[Us]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[na]:n.MIRRORED_REPEAT},Z={[Kt]:n.NEAREST,[Sf]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[kn]:n.LINEAR_MIPMAP_LINEAR},ie={[Af]:n.NEVER,[Pf]:n.ALWAYS,[Tf]:n.LESS,[Ql]:n.LEQUAL,[Ef]:n.EQUAL,[If]:n.GEQUAL,[Cf]:n.GREATER,[Rf]:n.NOTEQUAL};function Me(I,b){if(b.type===Rn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Yt||b.magFilter===za||b.magFilter===to||b.magFilter===kn||b.minFilter===Yt||b.minFilter===za||b.minFilter===to||b.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,j[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,j[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,j[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Z[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==to&&b.minFilter!==kn||b.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ge(I,b){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",w));let J=b.source,$=p.get(J);$===void 0&&($={},p.set(J,$));let X=z(b);if(X!==I.__cacheKey){$[X]===void 0&&($[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),$[X].usedTimes++;let Ce=$[I.__cacheKey];Ce!==void 0&&($[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&y(b)),I.__cacheKey=X,I.__webglTexture=$[X].texture}return V}function Xe(I,b,V){return Math.floor(Math.floor(I/V)/b)}function ze(I,b,V,J){let X=I.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,J,b.data);else{X.sort((ne,de)=>ne.start-de.start);let Ce=0;for(let ne=1;ne<X.length;ne++){let de=X[Ce],Be=X[ne],Te=de.start+de.count,ue=Xe(Be.start,b.width,4),He=Xe(de.start,b.width,4);Be.start<=Te+1&&ue===He&&Xe(Be.start+Be.count-1,b.width,4)===ue?de.count=Math.max(de.count,Be.start+Be.count-de.start):(++Ce,X[Ce]=Be)}X.length=Ce+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),_e=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ne=0,de=X.length;ne<de;ne++){let Be=X[ne],Te=Math.floor(Be.start/4),ue=Math.ceil(Be.count/4),He=Te%b.width,U=Math.floor(Te/b.width),ae=ue,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,He,U,ae,he,V,J,b.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function q(I,b,V){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);let $=Ge(I,b),X=b.source;t.bindTexture(J,I.__webglTexture,n.TEXTURE0+V);let Ce=i.get(X);if(X.version!==Ce.__version||$===!0){t.activeTexture(n.TEXTURE0+V);let oe=et.getPrimaries(et.workingColorSpace),_e=b.colorSpace===ri?null:et.getPrimaries(b.colorSpace),Ae=b.colorSpace===ri||oe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ne=x(b.image,!1,s.maxTextureSize);ne=_t(b,ne);let de=r.convert(b.format,b.colorSpace),Be=r.convert(b.type),Te=S(b.internalFormat,de,Be,b.colorSpace,b.isVideoTexture);Me(J,b);let ue,He=b.mipmaps,U=b.isVideoTexture!==!0,ae=Ce.__version===void 0||$===!0,he=X.dataReady,be=_(b,ne);if(b.isDepthTexture)Te=M(b.format===Js,b.type),ae&&(U?t.texStorage2D(n.TEXTURE_2D,1,Te,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Te,ne.width,ne.height,0,de,Be,null));else if(b.isDataTexture)if(He.length>0){U&&ae&&t.texStorage2D(n.TEXTURE_2D,be,Te,He[0].width,He[0].height);for(let se=0,Q=He.length;se<Q;se++)ue=He[se],U?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue.width,ue.height,de,Be,ue.data):t.texImage2D(n.TEXTURE_2D,se,Te,ue.width,ue.height,0,de,Be,ue.data);b.generateMipmaps=!1}else U?(ae&&t.texStorage2D(n.TEXTURE_2D,be,Te,ne.width,ne.height),he&&ze(b,ne,de,Be)):t.texImage2D(n.TEXTURE_2D,0,Te,ne.width,ne.height,0,de,Be,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Te,He[0].width,He[0].height,ne.depth);for(let se=0,Q=He.length;se<Q;se++)if(ue=He[se],b.format!==gn)if(de!==null)if(U){if(he)if(b.layerUpdates.size>0){let Re=rh(ue.width,ue.height,b.format,b.type);for(let We of b.layerUpdates){let ht=ue.data.subarray(We*Re/ue.data.BYTES_PER_ELEMENT,(We+1)*Re/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,We,ue.width,ue.height,1,de,ht)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ue.width,ue.height,ne.depth,de,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Te,ue.width,ue.height,ne.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ue.width,ue.height,ne.depth,de,Be,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Te,ue.width,ue.height,ne.depth,0,de,Be,ue.data)}else{U&&ae&&t.texStorage2D(n.TEXTURE_2D,be,Te,He[0].width,He[0].height);for(let se=0,Q=He.length;se<Q;se++)ue=He[se],b.format!==gn?de!==null?U?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,ue.width,ue.height,de,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Te,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue.width,ue.height,de,Be,ue.data):t.texImage2D(n.TEXTURE_2D,se,Te,ue.width,ue.height,0,de,Be,ue.data)}else if(b.isDataArrayTexture)if(U){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Te,ne.width,ne.height,ne.depth),he)if(b.layerUpdates.size>0){let se=rh(ne.width,ne.height,b.format,b.type);for(let Q of b.layerUpdates){let Re=ne.data.subarray(Q*se/ne.data.BYTES_PER_ELEMENT,(Q+1)*se/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,de,Be,Re)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,Be,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,ne.width,ne.height,ne.depth,0,de,Be,ne.data);else if(b.isData3DTexture)U?(ae&&t.texStorage3D(n.TEXTURE_3D,be,Te,ne.width,ne.height,ne.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,Be,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Te,ne.width,ne.height,ne.depth,0,de,Be,ne.data);else if(b.isFramebufferTexture){if(ae)if(U)t.texStorage2D(n.TEXTURE_2D,be,Te,ne.width,ne.height);else{let se=ne.width,Q=ne.height;for(let Re=0;Re<be;Re++)t.texImage2D(n.TEXTURE_2D,Re,Te,se,Q,0,de,Be,null),se>>=1,Q>>=1}}else if(He.length>0){if(U&&ae){let se=ut(He[0]);t.texStorage2D(n.TEXTURE_2D,be,Te,se.width,se.height)}for(let se=0,Q=He.length;se<Q;se++)ue=He[se],U?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de,Be,ue):t.texImage2D(n.TEXTURE_2D,se,Te,de,Be,ue);b.generateMipmaps=!1}else if(U){if(ae){let se=ut(ne);t.texStorage2D(n.TEXTURE_2D,be,Te,se.width,se.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Be,ne)}else t.texImage2D(n.TEXTURE_2D,0,Te,de,Be,ne);m(b)&&f(J),Ce.__version=X.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function K(I,b,V){if(b.image.length!==6)return;let J=Ge(I,b),$=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+V);let X=i.get($);if($.version!==X.__version||J===!0){t.activeTexture(n.TEXTURE0+V);let Ce=et.getPrimaries(et.workingColorSpace),oe=b.colorSpace===ri?null:et.getPrimaries(b.colorSpace),_e=b.colorSpace===ri||Ce===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ae=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,de=[];for(let Q=0;Q<6;Q++)!Ae&&!ne?de[Q]=x(b.image[Q],!0,s.maxCubemapSize):de[Q]=ne?b.image[Q].image:b.image[Q],de[Q]=_t(b,de[Q]);let Be=de[0],Te=r.convert(b.format,b.colorSpace),ue=r.convert(b.type),He=S(b.internalFormat,Te,ue,b.colorSpace),U=b.isVideoTexture!==!0,ae=X.__version===void 0||J===!0,he=$.dataReady,be=_(b,Be);Me(n.TEXTURE_CUBE_MAP,b);let se;if(Ae){U&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,He,Be.width,Be.height);for(let Q=0;Q<6;Q++){se=de[Q].mipmaps;for(let Re=0;Re<se.length;Re++){let We=se[Re];b.format!==gn?Te!==null?U?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,0,0,We.width,We.height,Te,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,He,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,0,0,We.width,We.height,Te,ue,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,He,We.width,We.height,0,Te,ue,We.data)}}}else{if(se=b.mipmaps,U&&ae){se.length>0&&be++;let Q=ut(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,He,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,de[Q].width,de[Q].height,Te,ue,de[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,de[Q].width,de[Q].height,0,Te,ue,de[Q].data);for(let Re=0;Re<se.length;Re++){let ht=se[Re].image[Q].image;U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,0,0,ht.width,ht.height,Te,ue,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,He,ht.width,ht.height,0,Te,ue,ht.data)}}else{U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te,ue,de[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,Te,ue,de[Q]);for(let Re=0;Re<se.length;Re++){let We=se[Re];U?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,0,0,Te,ue,We.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,He,Te,ue,We.image[Q])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),X.__version=$.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function pe(I,b,V,J,$,X){let Ce=r.convert(V.format,V.colorSpace),oe=r.convert(V.type),_e=S(V.internalFormat,Ce,oe,V.colorSpace),Ae=i.get(b),ne=i.get(V);if(ne.__renderTarget=b,!Ae.__hasExternalTextures){let de=Math.max(1,b.width>>X),Be=Math.max(1,b.height>>X);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,X,_e,de,Be,b.depth,0,Ce,oe,null):t.texImage2D($,X,_e,de,Be,0,Ce,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,$,ne.__webglTexture,0,Ve(b)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,$,ne.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(I,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let J=b.depthTexture,$=J&&J.isDepthTexture?J.type:null,X=M(b.stencilBuffer,$),Ce=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Ve(b);ye(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,X,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,I)}else{let J=b.textures;for(let $=0;$<J.length;$++){let X=J[$],Ce=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),_e=S(X.internalFormat,Ce,oe,X.colorSpace),Ae=Ve(b);V&&ye(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,_e,b.width,b.height):ye(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,_e,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,_e,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let $=J.__webglTexture,X=Ve(b);if(b.depthTexture.format===Ns)ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(b.depthTexture.format===Js)ye(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Je(I){let b=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=J}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?ge(b.__webglFramebuffer[0],I):ge(b.__webglFramebuffer,I)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),Pe(b.__webglDepthbuffer[J],I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Pe(b.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(I,b,V){let J=i.get(I);b!==void 0&&pe(J.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Je(I)}function P(I){let b=I.texture,V=i.get(I),J=i.get(b);I.addEventListener("dispose",C);let $=I.textures,X=I.isWebGLCubeRenderTarget===!0,Ce=$.length>1;if(Ce||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,o.memory.textures++),X){V.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[oe]=[];for(let _e=0;_e<b.mipmaps.length;_e++)V.__webglFramebuffer[oe][_e]=n.createFramebuffer()}else V.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)V.__webglFramebuffer[oe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let oe=0,_e=$.length;oe<_e;oe++){let Ae=i.get($[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ye(I)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){let _e=$[oe];V.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[oe]);let Ae=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),de=S(_e.internalFormat,Ae,ne,_e.colorSpace,I.isXRRenderTarget===!0),Be=Ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,de,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,V.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Me(n.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)pe(V.__webglFramebuffer[oe][_e],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,_e);else pe(V.__webglFramebuffer[oe],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(b)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let oe=0,_e=$.length;oe<_e;oe++){let Ae=$[oe],ne=i.get(Ae),de=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),Me(de,Ae),pe(V.__webglFramebuffer,I,Ae,n.COLOR_ATTACHMENT0+oe,de,0),m(Ae)&&f(de)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Me(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)pe(V.__webglFramebuffer[_e],I,b,n.COLOR_ATTACHMENT0,oe,_e);else pe(V.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,oe,0);m(b)&&f(oe),t.unbindTexture()}I.depthBuffer&&Je(I)}function Le(I){let b=I.textures;for(let V=0,J=b.length;V<J;V++){let $=b[V];if(m($)){let X=A(I),Ce=i.get($).__webglTexture;t.bindTexture(X,Ce),f(X),t.unbindTexture()}}}let Se=[],ee=[];function te(I){if(I.samples>0){if(ye(I)===!1){let b=I.textures,V=I.width,J=I.height,$=n.COLOR_BUFFER_BIT,X=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(I),oe=b.length>1;if(oe)for(let Ae=0;Ae<b.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let _e=I.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let ne=i.get(b[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,$,n.NEAREST),l===!0&&(Se.length=0,ee.length=0,Se.push(n.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Se.push(X),ee.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<b.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let ne=i.get(b[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ve(I){return Math.min(s.maxSamples,I.samples)}function ye(I){let b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ye(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function _t(I,b){let V=I.colorSpace,J=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Wi&&V!==ri&&(et.getTransfer(V)===rt?(J!==gn||$!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=me,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye}function rv(n,e){function t(i,s=ri){let r,o=et.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Ha)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wl)return n.BYTE;if(i===Xl)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===Va)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Ys)return n.HALF_FLOAT;if(i===Jl)return n.ALPHA;if(i===Zl)return n.RGB;if(i===gn)return n.RGBA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Js)return n.DEPTH_STENCIL;if(i===Wa)return n.RED;if(i===Xa)return n.RED_INTEGER;if(i===Kl)return n.RG;if(i===Ya)return n.RG_INTEGER;if(i===qa)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Za||i===Ka||i===Qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===$a||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ja||i===$a)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===cc||i===lc||i===hc||i===uc||i===fc||i===dc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===vc||i===Mc||i===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends ei{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new yh,f={},A=t.getContextAttributes(),S=null,M=null,_=[],w=[],C=new Ie,T=null,y=new Bt;y.viewport=new gt;let v=new Bt;v.viewport=new gt;let R=[y,v],D=new Ca,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=_[q];return K===void 0&&(K=new ks,_[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=_[q];return K===void 0&&(K=new ks,_[q]=K),K.getGripSpace()},this.getHand=function(q){let K=_[q];return K===void 0&&(K=new ks,_[q]=K),K.getHandSpace()};function B(q){let K=w.indexOf(q.inputSource);if(K===-1)return;let pe=_[K];pe!==void 0&&(pe.update(q.inputSource,q.frame,c||o),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<_.length;q++){let K=w[q];K!==null&&(w[q]=null,_[q].disconnect(K))}N=null,z=null,m.reset();for(let q in f)delete f[q];e.setRenderTarget(S),d=null,p=null,u=null,s=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),A.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Pe=null,ge=null;A.depth&&(ge=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=A.stencil?Js:Ns,Pe=A.stencil?qs:Ai);let Je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Je),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Fn(p.textureWidth,p.textureHeight,{format:gn,type:Cn,depthTexture:new Wr(p.textureWidth,p.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Fn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(q){for(let K=0;K<q.removed.length;K++){let pe=q.removed[K],Pe=w.indexOf(pe);Pe>=0&&(w[Pe]=null,_[Pe].disconnect(pe))}for(let K=0;K<q.added.length;K++){let pe=q.added[K],Pe=w.indexOf(pe);if(Pe===-1){for(let Je=0;Je<_.length;Je++)if(Je>=w.length){w.push(pe),Pe=Je;break}else if(w[Je]===null){w[Je]=pe,Pe=Je;break}if(Pe===-1)break}let ge=_[Pe];ge&&ge.connect(pe)}}let H=new L,j=new L;function Z(q,K,pe){H.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(pe.matrixWorld);let Pe=H.distanceTo(j),ge=K.projectionMatrix.elements,Je=pe.projectionMatrix.elements,me=ge[14]/(ge[10]-1),P=ge[14]/(ge[10]+1),Le=(ge[9]+1)/ge[5],Se=(ge[9]-1)/ge[5],ee=(ge[8]-1)/ge[0],te=(Je[8]+1)/Je[0],Ve=me*ee,ye=me*te,Ye=Pe/(-ee+te),_t=Ye*-ee;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(Ye),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ge[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ut=me+Ye,I=P+Ye,b=Ve-_t,V=ye+(Pe-_t),J=Le*P/I*ut,$=Se*P/I*ut;q.projectionMatrix.makePerspective(b,V,J,$,ut,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ie(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,pe=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),D.near=v.near=y.near=K,D.far=v.far=y.far=pe,(N!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,z=D.far),D.layers.mask=q.layers.mask|6,y.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let Pe=q.parent,ge=D.cameras;ie(D,Pe);for(let Je=0;Je<ge.length;Je++)ie(ge[Je],Pe);ge.length===2?Z(D,y,v):D.projectionMatrix.copy(y.projectionMatrix),Me(q,D,Pe)};function Me(q,K,pe){pe===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return f[q]};let Ge=null;function Xe(q,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Pe=!1;pe.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let P=0;P<pe.length;P++){let Le=pe[P],Se=null;if(d!==null)Se=d.getViewport(Le);else{let te=u.getViewSubImage(p,Le);Se=te.viewport,P===0&&(e.setRenderTargetTextures(M,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(M))}let ee=R[P];ee===void 0&&(ee=new Bt,ee.layers.enable(P),ee.viewport=new gt,R[P]=ee),ee.matrix.fromArray(Le.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Le.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Se.x,Se.y,Se.width,Se.height),P===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(ee)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(pe[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<pe.length;P++){let Le=pe[P].camera;if(Le){let Se=f[Le];Se||(Se=new Xr,f[Le]=Se);let ee=u.getCameraImage(Le);Se.sourceTexture=ee}}}}for(let pe=0;pe<_.length;pe++){let Pe=w[pe],ge=_[pe];Pe!==null&&ge!==void 0&&ge.update(Pe,K,c||o)}Ge&&Ge(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let ze=new od;ze.setAnimationLoop(Xe),this.setAnimationLoop=function(q){Ge=q},this.dispose=function(){}}},$i=new Qt,cv=new je;function lv(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,th(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),S=A.envMap,M=A.envMapRotation;S&&(m.envMap.value=S,$i.copy(M),$i.x*=-1,$i.y*=-1,$i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler($i)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,S){let M=S.program;i.uniformBlockBinding(A,M)}function c(A,S){let M=s[A.id];M===void 0&&(g(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",m));let _=S.program;i.updateUBOMapping(A,_);let w=e.render.frame;r[A.id]!==w&&(p(A),r[A.id]=w)}function h(A){let S=u();A.__bindingPointIndex=S;let M=n.createBuffer(),_=A.__size,w=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let S=s[A.id],M=A.uniforms,_=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,C=M.length;w<C;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,v=T.length;y<v;y++){let R=T[y];if(d(R,w,y,_)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],z=0;for(let B=0;B<N.length;B++){let k=N[B],Y=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,D+z,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,S,M,_){let w=A.value,C=S+"_"+M;if(_[C]===void 0)return typeof w=="number"||typeof w=="boolean"?_[C]=w:_[C]=w.clone(),!0;{let T=_[C];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return _[C]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(A){let S=A.uniforms,M=0,_=16;for(let C=0,T=S.length;C<T;C++){let y=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,R=y.length;v<R;v++){let D=y[v],N=Array.isArray(D.value)?D.value:[D.value];for(let z=0,B=N.length;z<B;z++){let k=N[z],Y=x(k),H=M%_,j=H%Y.boundary,Z=H+j;M+=j,Z!==0&&_-Z<Y.storage&&(M+=_-Z),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Y.storage}}}let w=M%_;return w>0&&(M+=_-w),A.__size=M,A.__cache={},this}function x(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){let S=A.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Cc=class{constructor(e={}){let{canvas:t=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,A=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,_=!1;this._outputColorSpace=Xt;let w=0,C=0,T=null,y=-1,v=null,R=new gt,D=new gt,N=null,z=new Fe(0),B=0,k=t.width,Y=t.height,H=1,j=null,Z=null,ie=new gt(0,0,k,Y),Me=new gt(0,0,k,Y),Ge=!1,Xe=new Hs,ze=!1,q=!1,K=new je,pe=new L,Pe=new gt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function me(){return T===null?H:1}let P=i;function Le(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",se,!1),P===null){let F="webgl2";if(P=Le(F,E),P===null)throw Le(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Se,ee,te,Ve,ye,Ye,_t,ut,I,b,V,J,$,X,Ce,oe,_e,Ae,ne,de,Be,Te,ue,He;function U(){Se=new Cx(P),Se.init(),Te=new rv(P,Se),ee=new Sx(P,Se,e,Te),te=new iv(P,Se),ee.reversedDepthBuffer&&p&&te.buffers.depth.setReversed(!0),Ve=new Px(P),ye=new Wy,Ye=new sv(P,Se,te,ye,ee,Te,Ve),_t=new bx(M),ut=new Ex(M),I=new Bm(P),ue=new vx(P,I),b=new Rx(P,I,Ve,ue),V=new Dx(P,b,I,Ve),ne=new Lx(P,ee,Ye),oe=new _x(ye),J=new Gy(M,_t,ut,Se,ee,ue,oe),$=new lv(M,ye),X=new Yy,Ce=new jy(Se),Ae=new yx(M,_t,ut,te,V,d,l),_e=new tv(M,V,ee),He=new hv(P,Ve,ee,te),de=new Mx(P,Se,Ve),Be=new Ix(P,Se,Ve),Ve.programs=J.programs,M.capabilities=ee,M.extensions=Se,M.properties=ye,M.renderLists=X,M.shadowMap=_e,M.state=te,M.info=Ve}U();let ae=new vh(M,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=Se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(k,Y,!1))},this.getSize=function(E){return E.set(k,Y)},this.setSize=function(E,F,G=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Y=F,t.width=Math.floor(E*H),t.height=Math.floor(F*H),G===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(k*H,Y*H).floor()},this.setDrawingBufferSize=function(E,F,G){k=E,Y=F,H=G,t.width=Math.floor(E*G),t.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,F,G,W){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,F,G,W),te.viewport(R.copy(ie).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Me)},this.setScissor=function(E,F,G,W){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,F,G,W),te.scissor(D.copy(Me).multiplyScalar(H).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(E){te.setScissorTest(Ge=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let O=!1;if(T!==null){let re=T.texture.format;O=re===qa||re===Ya||re===Xa}if(O){let re=T.texture.type,xe=re===Cn||re===Ai||re===Xs||re===qs||re===Ha||re===Ga,Ee=Ae.getClearColor(),ve=Ae.getClearAlpha(),Oe=Ee.r,ke=Ee.g,De=Ee.b;xe?(g[0]=Oe,g[1]=ke,g[2]=De,g[3]=ve,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Oe,x[1]=ke,x[2]=De,x[3]=ve,P.clearBufferiv(P.COLOR,0,x))}else W|=P.COLOR_BUFFER_BIT}F&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ae.dispose(),X.dispose(),Ce.dispose(),ye.dispose(),_t.dispose(),ut.dispose(),V.dispose(),ue.dispose(),He.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Dn),ae.removeEventListener("sessionend",Bh),Pi.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let E=Ve.autoReset,F=_e.enabled,G=_e.autoUpdate,W=_e.needsUpdate,O=_e.type;U(),Ve.autoReset=E,_e.enabled=F,_e.autoUpdate=G,_e.needsUpdate=W,_e.type=O}function se(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let F=E.target;F.removeEventListener("dispose",Q),Re(F)}function Re(E){We(E),ye.remove(E)}function We(E){let F=ye.get(E).programs;F!==void 0&&(F.forEach(function(G){J.releaseProgram(G)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,O,re){F===null&&(F=ge);let xe=O.isMesh&&O.matrixWorld.determinant()<0,Ee=ap(E,F,G,W,O);te.setMaterial(W,xe);let ve=G.index,Oe=1;if(W.wireframe===!0){if(ve=b.getWireframeAttribute(G),ve===void 0)return;Oe=2}let ke=G.drawRange,De=G.attributes.position,$e=ke.start*Oe,ot=(ke.start+ke.count)*Oe;re!==null&&($e=Math.max($e,re.start*Oe),ot=Math.min(ot,(re.start+re.count)*Oe)),ve!==null?($e=Math.max($e,0),ot=Math.min(ot,ve.count)):De!=null&&($e=Math.max($e,0),ot=Math.min(ot,De.count));let vt=ot-$e;if(vt<0||vt===1/0)return;ue.setup(O,W,Ee,G,ve);let ft,lt=de;if(ve!==null&&(ft=I.get(ve),lt=Be,lt.setIndex(ft)),O.isMesh)W.wireframe===!0?(te.setLineWidth(W.wireframeLinewidth*me()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(O.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),te.setLineWidth(Ne*me()),O.isLineSegments?lt.setMode(P.LINES):O.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else O.isPoints?lt.setMode(P.POINTS):O.isSprite&&lt.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))lt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ne=O._multiDrawStarts,pt=O._multiDrawCounts,tt=O._multiDrawCount,en=ve?I.get(ve).bytesPerElement:1,ls=ye.get(W).currentProgram.getUniforms();for(let tn=0;tn<tt;tn++)ls.setValue(P,"_gl_DrawID",tn),lt.render(Ne[tn]/en,pt[tn])}else if(O.isInstancedMesh)lt.renderInstances($e,vt,O.count);else if(G.isInstancedBufferGeometry){let Ne=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,pt=Math.min(G.instanceCount,Ne);lt.renderInstances($e,vt,pt)}else lt.render($e,vt)};function ht(E,F,G){E.transparent===!0&&E.side===xt&&E.forceSinglePass===!1?(E.side=Dt,E.needsUpdate=!0,yo(E,F,G),E.side=An,E.needsUpdate=!0,yo(E,F,G),E.side=xt):yo(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),f=Ce.get(G),f.init(F),S.push(f),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let re=O.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let Ee=re[xe];ht(Ee,G,O),W.add(Ee)}else ht(re,G,O),W.add(re)}),f=S.pop(),W},this.compileAsync=function(E,F,G=null){let W=this.compile(E,F,G);return new Promise(O=>{function re(){if(W.forEach(function(xe){ye.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){O(E);return}setTimeout(re,10)}Se.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let nt=null;function Gn(E){nt&&nt(E)}function Dn(){Pi.stop()}function Bh(){Pi.start()}let Pi=new od;Pi.setAnimationLoop(Gn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(E){nt=E,ae.setAnimationLoop(E),E===null?Pi.stop():Pi.start()},ae.addEventListener("sessionstart",Dn),ae.addEventListener("sessionend",Bh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,T),f=Ce.get(E,S.length),f.init(F),S.push(f),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xe.setFromProjectionMatrix(K,wn,F.reversedDepth),q=this.localClippingEnabled,ze=oe.init(this.clippingPlanes,q),m=X.get(E,A.length),m.init(),A.push(m),ae.enabled===!0&&ae.isPresenting===!0){let re=M.xr.getDepthSensingMesh();re!==null&&qc(re,F,-1/0,M.sortObjects)}qc(E,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(j,Z),Je=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Je&&Ae.addToRenderList(m,E),this.info.render.frame++,ze===!0&&oe.beginShadows();let G=f.state.shadowsArray;_e.render(G,E,F),ze===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){let re=F.cameras;if(O.length>0)for(let xe=0,Ee=re.length;xe<Ee;xe++){let ve=re[xe];kh(W,O,E,ve)}Je&&Ae.render(E);for(let xe=0,Ee=re.length;xe<Ee;xe++){let ve=re[xe];Oh(m,E,ve,ve.viewport)}}else O.length>0&&kh(W,O,E,F),Je&&Ae.render(E),Oh(m,E,F);T!==null&&C===0&&(Ye.updateMultisampleRenderTarget(T),Ye.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(M,E,F),ue.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(f=S[S.length-1],ze===!0&&oe.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function qc(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xe.intersectsSprite(E)){W&&Pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);let xe=V.update(E),Ee=E.material;Ee.visible&&m.push(E,xe,Ee,G,Pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xe.intersectsObject(E))){let xe=V.update(E),Ee=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pe.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pe.copy(xe.boundingSphere.center)),Pe.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(Ee)){let ve=xe.groups;for(let Oe=0,ke=ve.length;Oe<ke;Oe++){let De=ve[Oe],$e=Ee[De.materialIndex];$e&&$e.visible&&m.push(E,xe,$e,G,Pe.z,De)}}else Ee.visible&&m.push(E,xe,Ee,G,Pe.z,null)}}let re=E.children;for(let xe=0,Ee=re.length;xe<Ee;xe++)qc(re[xe],F,G,W)}function Oh(E,F,G,W){let O=E.opaque,re=E.transmissive,xe=E.transparent;f.setupLightsView(G),ze===!0&&oe.setGlobalState(M.clippingPlanes,G),W&&te.viewport(R.copy(W)),O.length>0&&xo(O,F,G),re.length>0&&xo(re,F,G),xe.length>0&&xo(xe,F,G),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function kh(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Fn(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Ys:Cn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let re=f.state.transmissionRenderTarget[W.id],xe=W.viewport||R;re.setSize(xe.z*M.transmissionResolutionScale,xe.w*M.transmissionResolutionScale);let Ee=M.getRenderTarget(),ve=M.getActiveCubeFace(),Oe=M.getActiveMipmapLevel();M.setRenderTarget(re),M.getClearColor(z),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),Je&&Ae.render(G);let ke=M.toneMapping;M.toneMapping=si;let De=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),ze===!0&&oe.setGlobalState(M.clippingPlanes,W),xo(E,G,W),Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re),Se.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ot=0,vt=F.length;ot<vt;ot++){let ft=F[ot],lt=ft.object,Ne=ft.geometry,pt=ft.material,tt=ft.group;if(pt.side===xt&&lt.layers.test(W.layers)){let en=pt.side;pt.side=Dt,pt.needsUpdate=!0,zh(lt,G,W,Ne,pt,tt),pt.side=en,pt.needsUpdate=!0,$e=!0}}$e===!0&&(Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re))}M.setRenderTarget(Ee,ve,Oe),M.setClearColor(z,B),De!==void 0&&(W.viewport=De),M.toneMapping=ke}function xo(E,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,re=E.length;O<re;O++){let xe=E[O],Ee=xe.object,ve=xe.geometry,Oe=xe.group,ke=xe.material;ke.allowOverride===!0&&W!==null&&(ke=W),Ee.layers.test(G.layers)&&zh(Ee,F,G,ve,ke,Oe)}}function zh(E,F,G,W,O,re){E.onBeforeRender(M,F,G,W,O,re),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(M,F,G,W,E,re),O.transparent===!0&&O.side===xt&&O.forceSinglePass===!1?(O.side=Dt,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,E,re),O.side=An,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,E,re),O.side=xt):M.renderBufferDirect(G,F,W,O,E,re),E.onAfterRender(M,F,G,W,O,re)}function yo(E,F,G){F.isScene!==!0&&(F=ge);let W=ye.get(E),O=f.state.lights,re=f.state.shadowsArray,xe=O.state.version,Ee=J.getParameters(E,O.state,re,F,G),ve=J.getProgramCacheKey(Ee),Oe=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?ut:_t).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",Q),Oe=new Map,W.programs=Oe);let ke=Oe.get(ve);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===xe)return Hh(E,Ee),ke}else Ee.uniforms=J.getUniforms(E),E.onBeforeCompile(Ee,M),ke=J.acquireProgram(Ee,ve),Oe.set(ve,ke),W.uniforms=Ee.uniforms;let De=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=oe.uniform),Hh(E,Ee),W.needsLights=lp(E),W.lightsStateVersion=xe,W.needsLights&&(De.ambientLightColor.value=O.state.ambient,De.lightProbe.value=O.state.probe,De.directionalLights.value=O.state.directional,De.directionalLightShadows.value=O.state.directionalShadow,De.spotLights.value=O.state.spot,De.spotLightShadows.value=O.state.spotShadow,De.rectAreaLights.value=O.state.rectArea,De.ltc_1.value=O.state.rectAreaLTC1,De.ltc_2.value=O.state.rectAreaLTC2,De.pointLights.value=O.state.point,De.pointLightShadows.value=O.state.pointShadow,De.hemisphereLights.value=O.state.hemi,De.directionalShadowMap.value=O.state.directionalShadowMap,De.directionalShadowMatrix.value=O.state.directionalShadowMatrix,De.spotShadowMap.value=O.state.spotShadowMap,De.spotLightMatrix.value=O.state.spotLightMatrix,De.spotLightMap.value=O.state.spotLightMap,De.pointShadowMap.value=O.state.pointShadowMap,De.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function Vh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Qs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Hh(E,F){let G=ye.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function ap(E,F,G,W,O){F.isScene!==!0&&(F=ge),Ye.resetTextureUnits();let re=F.fog,xe=W.isMeshStandardMaterial?F.environment:null,Ee=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Wi,ve=(W.isMeshStandardMaterial?ut:_t).get(W.envMap||xe),Oe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,ot=!!G.morphAttributes.color,vt=si;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(vt=M.toneMapping);let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,lt=ft!==void 0?ft.length:0,Ne=ye.get(W),pt=f.state.lights;if(ze===!0&&(q===!0||E!==v)){let Gt=E===v&&W.id===y;oe.setState(W,E,Gt)}let tt=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==pt.state.version||Ne.outputColorSpace!==Ee||O.isBatchedMesh&&Ne.batching===!1||!O.isBatchedMesh&&Ne.batching===!0||O.isBatchedMesh&&Ne.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ne.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ne.instancing===!1||!O.isInstancedMesh&&Ne.instancing===!0||O.isSkinnedMesh&&Ne.skinning===!1||!O.isSkinnedMesh&&Ne.skinning===!0||O.isInstancedMesh&&Ne.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ne.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ne.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ne.instancingMorph===!1&&O.morphTexture!==null||Ne.envMap!==ve||W.fog===!0&&Ne.fog!==re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==ke||Ne.morphTargets!==De||Ne.morphNormals!==$e||Ne.morphColors!==ot||Ne.toneMapping!==vt||Ne.morphTargetsCount!==lt)&&(tt=!0):(tt=!0,Ne.__version=W.version);let en=Ne.currentProgram;tt===!0&&(en=yo(W,F,O));let ls=!1,tn=!1,dr=!1,mt=en.getUniforms(),ln=Ne.uniforms;if(te.useProgram(en.program)&&(ls=!0,tn=!0,dr=!0),W.id!==y&&(y=W.id,tn=!0),ls||v!==E){te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",E.projectionMatrix),mt.setValue(P,"viewMatrix",E.matrixWorldInverse);let Zt=mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(P,pe.setFromMatrixPosition(E.matrixWorld)),ee.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,tn=!0,dr=!0)}if(O.isSkinnedMesh){mt.setOptional(P,O,"bindMatrix"),mt.setOptional(P,O,"bindMatrixInverse");let Gt=O.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),mt.setValue(P,"boneTexture",Gt.boneTexture,Ye))}O.isBatchedMesh&&(mt.setOptional(P,O,"batchingTexture"),mt.setValue(P,"batchingTexture",O._matricesTexture,Ye),mt.setOptional(P,O,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",O._indirectTexture,Ye),mt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",O._colorsTexture,Ye));let hn=G.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ne.update(O,G,en),(tn||Ne.receiveShadow!==O.receiveShadow)&&(Ne.receiveShadow=O.receiveShadow,mt.setValue(P,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ln.envMap.value=ve,ln.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),tn&&(mt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&cp(ln,dr),re&&W.fog===!0&&$.refreshFogUniforms(ln,re),$.refreshMaterialUniforms(ln,W,H,Y,f.state.transmissionRenderTarget[E.id]),Qs.upload(P,Vh(Ne),ln,Ye)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qs.upload(P,Vh(Ne),ln,Ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(P,"center",O.center),mt.setValue(P,"modelViewMatrix",O.modelViewMatrix),mt.setValue(P,"normalMatrix",O.normalMatrix),mt.setValue(P,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Gt=W.uniformsGroups;for(let Zt=0,Jc=Gt.length;Zt<Jc;Zt++){let Li=Gt[Zt];He.update(Li,en),He.bind(Li,en)}}return en}function cp(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function lp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,F,G){let W=ye.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=F,ye.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let G=ye.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let hp=P.createFramebuffer();this.setRenderTarget=function(E,F=0,G=0){T=E,w=F,C=G;let W=!0,O=null,re=!1,xe=!1;if(E){let ve=ye.get(E);if(ve.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(ve.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(ve.__hasExternalTextures)Ye.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&ye.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);let ke=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?O=ke[F][G]:O=ke[F],re=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?O=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[G]:O=ke,R.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else R.copy(ie).multiplyScalar(H).floor(),D.copy(Me).multiplyScalar(H).floor(),N=Ge;if(G!==0&&(O=hp),te.bindFramebuffer(P.FRAMEBUFFER,O)&&W&&te.drawBuffers(E,O),te.viewport(R),te.scissor(D),te.setScissorTest(N),re){let ve=ye.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,G)}else if(xe){let ve=F;for(let Oe=0;Oe<E.textures.length;Oe++){let ke=ye.get(E.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,G,ve)}}else if(E!==null&&G!==0){let ve=ye.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ve.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(E,F,G,W,O,re,xe,Ee=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe]),ve){te.bindFramebuffer(P.FRAMEBUFFER,ve);try{let Oe=E.textures[Ee],ke=Oe.format,De=Oe.type;if(!ee.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-O&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(F,G,W,O,Te.convert(ke),Te.convert(De),re))}finally{let Oe=T!==null?ye.get(T).__webglFramebuffer:null;te.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,O,re,xe,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe]),ve)if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-O){te.bindFramebuffer(P.FRAMEBUFFER,ve);let Oe=E.textures[Ee],ke=Oe.format,De=Oe.type;if(!ee.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.bufferData(P.PIXEL_PACK_BUFFER,re.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(F,G,W,O,Te.convert(ke),Te.convert(De),0);let ot=T!==null?ye.get(T).__webglFramebuffer:null;te.bindFramebuffer(P.FRAMEBUFFER,ot);let vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Df(P,vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,re),P.deleteBuffer($e),P.deleteSync(vt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,G=0){let W=Math.pow(2,-G),O=Math.floor(E.image.width*W),re=Math.floor(E.image.height*W),xe=F!==null?F.x:0,Ee=F!==null?F.y:0;Ye.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,xe,Ee,O,re),te.unbindTexture()};let up=P.createFramebuffer(),fp=P.createFramebuffer();this.copyTextureToTexture=function(E,F,G=null,W=null,O=0,re=null){re===null&&(O!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=O,O=0):re=0);let xe,Ee,ve,Oe,ke,De,$e,ot,vt,ft=E.isCompressedTexture?E.mipmaps[re]:E.image;if(G!==null)xe=G.max.x-G.min.x,Ee=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,ke=G.min.y,De=G.isBox3?G.min.z:0;else{let hn=Math.pow(2,-O);xe=Math.floor(ft.width*hn),Ee=Math.floor(ft.height*hn),E.isDataArrayTexture?ve=ft.depth:E.isData3DTexture?ve=Math.floor(ft.depth*hn):ve=1,Oe=0,ke=0,De=0}W!==null?($e=W.x,ot=W.y,vt=W.z):($e=0,ot=0,vt=0);let lt=Te.convert(F.format),Ne=Te.convert(F.type),pt;F.isData3DTexture?(Ye.setTexture3D(F,0),pt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ye.setTexture2DArray(F,0),pt=P.TEXTURE_2D_ARRAY):(Ye.setTexture2D(F,0),pt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let tt=P.getParameter(P.UNPACK_ROW_LENGTH),en=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ls=P.getParameter(P.UNPACK_SKIP_PIXELS),tn=P.getParameter(P.UNPACK_SKIP_ROWS),dr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,De);let mt=E.isDataArrayTexture||E.isData3DTexture,ln=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let hn=ye.get(E),Gt=ye.get(F),Zt=ye.get(hn.__renderTarget),Jc=ye.get(Gt.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,Zt.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jc.__webglFramebuffer);for(let Li=0;Li<ve;Li++)mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,O,De+Li),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(F).__webglTexture,re,vt+Li)),P.blitFramebuffer(Oe,ke,xe,Ee,$e,ot,xe,Ee,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||ye.has(E)){let hn=ye.get(E),Gt=ye.get(F);te.bindFramebuffer(P.READ_FRAMEBUFFER,up),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,fp);for(let Zt=0;Zt<ve;Zt++)mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,O,De+Zt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,O),ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,re,vt+Zt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gt.__webglTexture,re),O!==0?P.blitFramebuffer(Oe,ke,xe,Ee,$e,ot,xe,Ee,P.COLOR_BUFFER_BIT,P.NEAREST):ln?P.copyTexSubImage3D(pt,re,$e,ot,vt+Zt,Oe,ke,xe,Ee):P.copyTexSubImage2D(pt,re,$e,ot,Oe,ke,xe,Ee);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ln?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(pt,re,$e,ot,vt,xe,Ee,ve,lt,Ne,ft.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(pt,re,$e,ot,vt,xe,Ee,ve,lt,ft.data):P.texSubImage3D(pt,re,$e,ot,vt,xe,Ee,ve,lt,Ne,ft):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,re,$e,ot,xe,Ee,lt,Ne,ft.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,re,$e,ot,ft.width,ft.height,lt,ft.data):P.texSubImage2D(P.TEXTURE_2D,re,$e,ot,xe,Ee,lt,Ne,ft);P.pixelStorei(P.UNPACK_ROW_LENGTH,tt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,en),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ls),P.pixelStorei(P.UNPACK_SKIP_ROWS,tn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,dr),re===0&&F.generateMipmaps&&P.generateMipmap(pt),te.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),te.unbindTexture()},this.resetState=function(){w=0,C=0,T=null,te.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var{sin:$s,cos:ud,PI:x_}=Math;function fd(n,e,t){if(!e.sea)return()=>{};let i=[];for(let h=0;h<120&&i.length<6;h++){let u=e.route[h%e.route.length].clone(),p=h*2.4,d=60+h%11*11;u.x+=d*ud(p),u.z+=d*$s(p),e.surface(u)&32&&(u.y=22+h%8*4,i.push({p:u,r:22+h%7*6}))}if(!i.length)return()=>{};let s=new at,r=[],o=[];for(let h=0;h<i.length;h++){for(let u of[[0,1,2],[0,3,4],[0,2,3],[0,4,1],[1,5,6],[1,6,2],[3,7,8],[3,8,4]])r.push(...u.map(p=>h*9+p));for(let u=0;u<9;u++)o.push(...u===5||u===7?[.06,.08,.1]:[.92,.95,1])}let a=new it(new Float32Array(i.length*27),3).setUsage(oi);s.setAttribute("position",a),s.setAttribute("color",new it(o,3)),s.setIndex(r);let l=new ct(s,new Ot({vertexColors:!0,side:xt}));l.frustumCulled=!1,n.add(l);let c;return(h,u)=>{if(l.visible=!u,u){c=void 0;return}c??=h+12,h>c&&(t?.(),c=h+18+Math.random()*25),i.forEach(({p,r:d},g)=>{let x=h*9/d+g*2,m=ud(x),f=$s(x),A=$s(h+g*4)>.45?.31*$s(13*h+g):.06,S=.15*$s(x),M=p.y+2*$s(x*2);function _(w,C,T,y){a.setXYZ(g*9+w,p.x+m*(d+C)-f*T,M+y+C*S,p.z+f*(d+C)+m*T)}_(0,0,.42,0);for(let w of[-1,1]){let C=w<0?1:3;_(C,w*.38,.1,A*.6+.08),_(C+1,w*.04,-.36,0),_(C+4,w*.86,-.19,A),_(C+5,w*.37,-.13,A*.6+.07)}}),a.needsUpdate=!0}}function pd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][p]);let g=dd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function dd(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Mt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);a.setComponent(p+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var md=new rn,Vn=L,uv=new Vn(0,1,0),Sh=new mn({vertexColors:!0,roughness:.72,side:xt}),jt=1517369,zt=16776434,xd=8512966,fv=16366936,gd=11254988,yd=Sh.clone();yd.onBeforeCompile=n=>{let e="#include <color_fragment>";n.fragmentShader=n.fragmentShader.replace(e,e+`
 totalEmissiveRadiance += diffuseColor.rgb * 0.19;`)};function Ln(n,e,t=0,i=0,s=0){let r=new Lt;return r.name=e,r.position.set(t,i,s),n.add(r),r}function dv(n){let e=n.children.filter(s=>s.isMesh);if(!e.length)return;let t=pd(e.map(s=>{s.updateMatrix();let r=s.geometry.applyMatrix4(s.matrix),o=r.attributes.position,a=new Float32Array(o.count*3);for(let l=0;l<o.count;l++)s.userData.tint.toArray(a,l*3);return r.setAttribute("color",new Mt(a,3)),r.deleteAttribute("uv"),r}));n.remove(...e);let i=new ct(t,["Gaze","Eyes","Smile"].includes(n.name)?yd:Sh);i.castShadow=i.receiveShadow=!0,n.add(i)}function Pc(n,e,t,i=0,s=0,r=0){let o=new ct(t,Sh);return o.userData.tint=new Fe(e),o.position.set(i,s,r),n.add(o),o}function bt(n,e,t,i,s,r,o,a){return Pc(n,e,new pn(1,16,12).scale(r,o,a),t,i,s)}function ns(n,e,t,i,s,r,o,a){return Pc(n,e,new xi(r,o,a),t,i,s)}function Pn(n,e,t,...i){let s=new Si(i.map(r=>new Vn(...r)));return Pc(n,e,new qi(s,i.length*3,t,7))}function wt(n,e,t,i=0){let s=i?120:32,r=[],o=[];t.forEach(([l,c,h=c,u=0,p=0],d)=>{for(let g=0;g<s;g++){let x=g*2*Math.PI/s,m=1+i*.04*(1-d/t.length)*Math.cos(20*x);r.push(p+c*m*Math.sin(x),l,u+h*m*Math.cos(x));let f=d*s+g,A=d*s+(g+1)%s;d&&o.push(f-s,A-s,f,A-s,A,f)}});let a=new at;return a.setAttribute("position",new it(r,3)),a.setIndex(o),a.computeVertexNormals(),Pc(n,e,a)}function Ic(n,e,t,i,s){let r=new Vn(...t),o=new Vn(...i).sub(r),a=wt(n,e,s.map((l,c)=>[o.length()*c/(s.length-1),l]));a.position.copy(r),a.quaternion.setFromUnitVectors(uv,o.normalize())}function pv(n,e,t,i){let s=e?2366491:4335908;wt(n,t,[[-9,0,0,-4],[-8.6,2.9,3.7,-3.1],[-7,5.1,6,-1.7],[-5,6.4,7.4,-.8],[-2,7.3,8.5,-.2],[0,7.5,8.6],[2,7.6,8.45],[5,7.6,8.9],[8,6,7],[10,0]]);let r=Ln(n,"Eyes",0,.35);for(let l of[-1,1])bt(n,t,l*7.4,-1,0,1.25,2.1,1.45),bt(n,13075046,l*7.8,-1,-.68,.72,1.2,.69),bt(r,zt,l*3,0,-7.86,1.55,.69,.52).rotation.y=-l*.38,bt(r,s,l*3.05,0,-8.23,.57,.63,.23),bt(r,zt,l*2.85,.23,-8.45,.19,.19,.1),Pn(r,s,.16,[l*1.55,.15,-8.5],[l*2.9,.68,-8.45],[l*4.6,.34,-7.1]),Pn(n,s,e?.36:.24,[l*1.6,2.15,-8.34],[l*3.6,2.37,-7.62],[l*5.2,1.95,-6.28]),Pn(n,s,.84,[l*5.6,6,-6.7],[l*7.25,3,-3.4],[l*7.03,e?.2:-2,-2.6]);wt(n,t,[[-3,0,0,-8.35],[-2.65,1.13,.8,-8.72],[-2.2,1.04,1.19,-8.78],[-1.85,.85,1.08,-8.74],[.4,.63,.49,-8.48],[1.6,0,0,-8.34]]);let o=Ln(n,"Smile",0,-5.1,-8.25);Pn(o,e?8930870:11617092,.26,[-2.05,.46,.33],[-1.1,.1,-.01],[0,0,-.1],[1.1,.1,-.01],[2.05,.46,.33]),bt(o,e?12085075:14119529,0,-.19,-.04,1.4,.33,.21),bt(o,7025195,0,.1,-.08,1.45,.21,.17),bt(n,s,0,3,3.5,8.5,8.45,7.7),bt(n,s,0,6.8,0,8.69,5,9.69);let a=Ln(n,"Ponytail",0,2,10);return e||(wt(a,s,[[-21,0,0,9],[-18,2.4,2.4,8],[-11,3.6,3.2,6],[-5,3.9,4,4],[0,2.6,2.5,2],[1,0]]),bt(a,i,0,0,1.55,3.33,2.2,3.12)),wt(n,zt,[[4,9.15,10.46],[7,9.13,10.43],[10,7.8,8.8],[12,4.6,5],[12.5,0]]),wt(n,i,[[4,9.23,10.55],[5,9.23,10.56]]),bt(n,i,0,4,-9.5,9.4,.55,7.9).rotation.x=-.105,bt(n,zt,0,4.36,-9.5,9.41,.48,7.92).rotation.x=-.105,Pn(n,i,.42,[-2,7,-10.3],[0,8.4,-10],[2,7,-10.3]),{eyes:r,lips:o,tail:a}}function mv(n,e){let t=Ln(n,"Tour bag",53,1,5);t.rotation.z=-.12,wt(t,jt,[[0,12],[4,12],[7,10.9],[63,11.7],[84,13],[89,13],[89,0]]),wt(t,e,[[8,11.2],[47,12],[54,12.25]]);for(let i of[5,54,84,88])wt(t,zt,[[i,13.2],[i+1.1,13.2]]);wt(t,jt,[[7,0,0,-11],[10,9,6,-11],[34,9,7,-11],[43,7,4,-10],[45,0,0,-10]]),Pn(t,xd,.62,[-8,11,-14],[-7,35,-15],[0,41,-15],[7,35,-15],[8,11,-14]),Pn(t,jt,2,[11,72,0],[19,56,1],[18,38,1],[10,24,0]),Pn(t,zt,.8,[12,72,-1],[20,56,0],[19,38,0],[12,24,-1]);for(let i=0;i<8;i++){let s=i*Math.PI/4,r=8*Math.cos(s),o=8*Math.sin(s),a=110+o*1.45+i%3*3;Pn(t,gd,.62,[r,87,o],[r*1.48,a,o*1.48]),o>4?(bt(t,i===2?e:jt,r*1.48,a,o*1.48,4.9,7.8,4.7),bt(t,zt,r*1.48,a+1,o*1.48,5,1.3,4.8)):ns(t,gd,r*1.48+2,a,o*1.48,7,3.6,2).rotation.z=.32}}function gv(n,e,t,i,s,r){let o=e?20:17;if(wt(n,t,[[0,14,11],[5,14.4,11.6],[11,13.4,10],[20,o-2,11,-1],[29,o,12,-1.5],[36,o,11],[40,o-2,9],[44,7,6],[45,4]]),wt(n,i,[[42,4.9],[49,4.4],[54,5]]),wt(n,zt,[[42,7],[46,6.1]]),Pn(n,zt,.42,[0,2,-11.4],[0,12,-10.7],[0,28,-13.65],[0,36,-11.3],[0,43,-7]),ns(n,zt,-7,32,-12.1,6,3.45,.65).rotation.y=.36,ns(n,jt,-7,32,-12.5,4.5,.64,.2).rotation.y=.36,s){wt(n,jt,[[41,8],[44,8.3],[47,7.5]]);for(let c=14;c<36;c+=5)Pn(n,1590866,.18,[-11,c,-8],[0,c-1,-10.4-(c-14)*.23],[11,c,-8])}let a=[];for(let c of[-1,1]){let h=[c*(o-1),36,0],u=[c*(o+4),9,-4],p=[c*8,16,-23],d=Ln(n,"Upper arm"),g=Ln(n,"Forearm"),x=r?i:s?jt:zt;Ic(d,x,h,u,[5.2,5.36,4.55,3.95,3.94]),bt(d,x,...u,3.94,4,4),Ic(g,x,u,p,[3.95,4.27,3.82,2.98,2.71]),bt(d,t,...h,5.7,5.65,6),Ic(d,t,h,[c*(o+2),21,-2.5],[5.85,6.2,5.7,5.53]),Ic(d,xd,[c*(o+1.7),22,-2.35],[c*(o+2),21,-2.5],[5.59,5.6]),bt(g,i,c*7,16,-24,3.13,3.88,3.21);for(let y=0;y<4;y++)bt(g,i,c*6,14+y*1.16,-27-y*.45,2.24,.63,.75);let m=new Vn(...h),f=new Vn(...u),A=f.clone().sub(m),S=new Vn(...p).sub(f),M=A.clone().normalize(),_=S.clone().normalize(),w=new Vn,C=new Vn,T=new Vn;a.push((y,v,R)=>{w.set(c*(y?10:5),y?26:-16,y?-4:-22).normalize(),d.quaternion.setFromUnitVectors(M,w).slerp(md,1-v),d.position.copy(m).applyQuaternion(d.quaternion).negate().add(m),T.copy(A).applyQuaternion(d.quaternion).add(m),y?C.set(c*7,26,-3):C.set(c*R,16,-33).sub(T),g.quaternion.setFromUnitVectors(_,C.normalize()).slerp(md,1-v),g.position.copy(f).applyQuaternion(g.quaternion).negate().add(T)})}let l=Ln(n,"Yardage book");return ns(l,jt,0,18,-27,15,17,1.5).rotation.x=-.47,ns(l,zt,0,18.5,-26.9,14,16.55,1.15).rotation.x=-.47,ns(l,fv,0,21,-29.55,6,.62,.45).rotation.x=-.47,(c,h,u)=>{l.visible=h<.04;for(let p of a)p(c,h,3+9*Math.abs(Math.sin(u*13)))}}function vd(n,e){let t=n.userData.man??=n.children.some(A=>A.geometry?.name==="CaddieManTorso");n.userData.generated&&n.traverse(A=>A.geometry?.dispose()),n.userData.generated=!0,n.clear();let i=e==="winter",s=e==="summer",r={spring:2325617,summer:1279095,autumn:10044467,winter:1533304}[e]||1279095,o=t?13932659:15840401,a=Ln(n,"Caddie"),l=Ln(a,"Breath",0,94),c=Ln(l,"Gaze",0,57),{eyes:h,lips:u,tail:p}=pv(c,t,o,r),d=gv(l,t,r,o,i,s);mv(n,r);for(let A of[-1,1]){let S=A*9,M=A*3,_=t||i,w=T=>T.map(([y,v,R=v,D=0])=>[y,v,R,D+M*(1-y/96),S+A*(1-y/96)]);wt(a,_?jt:o,w([[5,3.6],[14,3.5],[28,5.3,5.8,1],[39,4.44],[47,5,5.5,-1],[57,6],[71,7.1],[78,6],[84,5]])),_?wt(a,jt,w([[7,5.2],[12,5.65],[15,5],[30,6.2,6.8,1],[47,6,6.5,-1],[60,7.4],[76,7.7],[84,t?8:5],[96,t?7:3]])):wt(a,zt,w([[5,3.9],[15,3.95],[28,5.6,6.1,1],[36,5.23,5.3]]));let C=Ln(a,"Trainer",A*10,0,M);C.rotation.y=-A*.14,bt(C,jt,0,1.6,-4,5.46,1.6,12.6),bt(C,zt,0,4.3,-4,5.28,3.35,12.48),bt(C,zt,0,6,0,5.15,4.21,8);for(let T=0;T<3;T++)ns(C,r,0,7.45+T*.65,-10+T*1.6,5,.52,.7)}t?wt(a,jt,[[78,17.6,11],[89,17.6,12],[96,14.5,11.4]]):(wt(a,i?jt:zt,[[60,21,18],[65,20.3,17],[80,18,14],[89,16,12],[94,14.6,11.49]],1),wt(a,r,[[61,21.32,18.25],[63,21,18]],1)),wt(a,jt,[[92,15.97,12.39],[97,14.96,12.13]]);let g=[];n.traverse(A=>{A.isGroup&&g.push(A)}),n.userData.parts=g.reduce((A,S)=>A+S.children.filter(M=>M.isMesh).length,0),g.forEach(dv),n.scale.setScalar(t?.01055:.01);let x=0,m=0,f=0;return(A,S,M,_)=>{let w=_?A-_.start:-1,C=_?.kind==="cheer",T=St.smoothstep(w,0,.19)*(1-St.smoothstep(w,(_?.length||2.4)-.2,_?.length||2.4));d(C,T,w),a.position.y=C?T*.08*Math.abs(Math.sin(w*9))/n.scale.y:0,T&&(M=!1);let y=1-Math.exp(-Math.min(.1,A-f)*6);f=A,x+=(Number(S)-x)*y,m+=(Number(M)-m)*y;let v=Math.sin(A*1.85);l.scale.y=1+.005*v,l.rotation.z=.016*Math.sin(A*.82),l.rotation.y=.048*Math.sin(A*.69)+.54*m;let R=(1-T)*(1-x)*(1-m)*Math.max(0,Math.sin(.74*A))**6;c.rotation.x=-.09-.49*R+.31*m+x*.062*Math.sin(A*5),c.rotation.y=.075*Math.sin(A*1.14)+1.02*m,c.rotation.z=.047*Math.sin(A*1.51),h.scale.y=1-.93*Math.max(0,1-Math.abs((A+.22*Math.sin(A))%3.72-2)*10),u.scale.y=1+x*(1.2+.82*Math.sin(27*A)+.35*Math.sin(17*A)),p.rotation.x=-a.position.y*.023-.065*Math.sin(A*2)+.22*R}}var er=1319481,ai=16775657,Ti=16448764,Md=15187315,xv={spring:[[2521976,15921124,14603965,11197638,Ti],[13263752,ai,16774373,7745361,ai]],summer:[[2509719,2047354,14406845,Ti,Ti],[1411461,1411461,Ti,er,Ti]],autumn:[[9715492,er,12561550,15385740,er],[8597058,15851454,3158078,14133854,8597058]],winter:[[1852520,1123640,2306885,10476508,1387074],[11873872,3678007,2892342,ai,ai]]},_h=new Map,bh=new Map,Lc=new WeakMap;function is(n,e){return _h.has(n)||_h.set(n,e()),_h.get(n)}function Et(n){return bh.has(n)||bh.set(n,new mn({color:n,roughness:.79,side:xt})),bh.get(n)}function Uc(n,e,t){let i=[],s=[];for(let o=0;o<=e;o++)for(let a=0;a<=n;a++){i.push(...t(a/n,o/e));let l=o*(n+1)+a;a<n&&o<e&&s.push(l,l+1,l+n+1,l+1,l+n+2,l+n+1)}let r=new at;return r.setAttribute("position",new it(i,3)),r.setIndex(s),r.computeVertexNormals(),r}function ss(n,e,t,i,s=0,r=0,o=0){let a=new ct(t,Et(i));return a.name=e,a.position.set(s,r,o),a.castShadow=a.receiveShadow=!0,n.add(a),a}function Vt(n,e,t,i,s,r,o,a){let l=ss(n,"Tailored detail",is("round",()=>new pn(1,20,14)),e,t,i,s);return l.scale.set(r,o,a),l}function an(n,e,t,i){let s=JSON.stringify([t,i]);return ss(n,"Piping",is(s,()=>new qi(new Si(i.map(r=>new L(...r))),Math.max(8,i.length*3),t,6,!1)),e)}function xn(n,e,t,i,s,r=s){let o=ss(n,"Ribbing",is("rib",()=>new Yi(1,1,1,40)),e,0,(t+i)/2);return o.scale.set(s,i-t,r),o}function Dc(n,e,t=0,i=0){return is(n,()=>Uc(i?128:48,e.length-1,(s,r)=>{let[o,a,l=a,c=0]=e[Math.round(r*(e.length-1))],h=s*2*Math.PI,u=1+t*Math.cos(i*h)*(.2+.8*(1-r));return[a*u*Math.sin(h),o,l*u*Math.cos(h)+c]}))}function yv(n,e,t,i,s){let r=e?[[-.46,.131,.104],[-.34,.123,.099],[-.05,.13,.1,-.004],[.25,.146,.115,-.014],[.48,.151,.122,-.014],[.7,.154,.107,-.008],[.86,.137,.098],[.99,.078,.069],[1.02,.05,.05]]:[[-.59,.153,.114],[-.38,.16,.124],[.12,.176,.137],[.45,.199,.15],[.7,.214,.144],[.86,.188,.128],[.96,.121,.097],[1.02,.062,.062]],o="shell"+e+t,a=(h,u)=>{let p=r[0][0]+u*(r.at(-1)[0]-r[0][0]),d=1;for(;d<r.length-1&&r[d][0]<p;)d++;let g=r[d-1],x=r[d],m=(p-g[0])/(x[0]-g[0]),f=M=>(g[M]||0)*(1-m)+(x[M]||0)*m,A=h*2*Math.PI,S=t?.009+.013*Math.pow(Math.abs(Math.sin(7*Math.PI*u+.55*Math.cos(A*2))),.65):0;return[(f(1)+S)*Math.sin(A),p,(f(2)+S)*Math.cos(A)+f(3)]};ss(n,t?"Quilted vest":"Wind vest",is(o,()=>Uc(56,84,a)),i);let l=Array.from({length:59},(h,u)=>a(.5,u/58));an(n,er,.005,l),an(n,s,.0025,l.map(([h,u,p])=>[h,u,p-.005])),Vt(n,Md,0,l[52][1],l[52][2]-.009,.006,.035,.004);for(let h of[-1,1])an(n,s,.003,Array.from({length:10},(u,p)=>a(.5+h*(.086+.005*p),.085+.017*p)));let c=a(.42,.71);Vt(n,s,...c,.014,.043,.009)}function vv(n,e,t,i,s,r){let o=n[3],a=n[e+35];n[e+23].visible=!1,o.geometry=is("face",()=>{let c=new pn(.5,56,44),h=c.attributes.position;for(let u=0;u<h.count;u++){let p=h.getY(u),d=Math.max(0,-p*2);h.setXYZ(u,h.getX(u)*(1-.17*d*d),p*(1+.1*d),h.getZ(u)-.095*d*d)}return c.computeVertexNormals(),c});let l=3678501;for(let c of[33,34,35])n[e+c].material=Et(l);n[e+36].material=Et(s);for(let c=-2;c<=2;c++){let h=c*.145;an(a,c%2?5451305:4400163,.052,[[h,-.87,-.19],[h,-.32,-.43+h*h],[h*.89,.17,-.425+h*h],[h*.65,.63,-.26],[h*.46,1.01,-.01]])}for(let c of[-1,1]){an(o,4531752,.043,[[c*.33,.18,-.23],[c*.431,.136,-.229],[c*.448,-.055,-.198],[c*.451,-.18,-.135]]);let h=n[e+(c>0?37:38)];h.visible=!1,n[e+(c>0?39:40)].visible=!1,Vt(o,16775404,c*.203,.035,-.449,.085,.052,.033),Vt(o,4333342,c*.203,.035,-.475,.049,.05,.02),Vt(o,1445657,c*.203,.04,-.49,.028,.036,.009),Vt(o,Ti,c*.203-.013,.061,-.501,.013,.012,.006),an(o,2627616,.01,[[c*.128,.058,-.48],[c*.194,.09,-.478],[c*.264,.082,-.448],[c*.307,.095,-.417]]),an(o,4727841,.012,[[c*.125,.146,-.465],[c*.211,.156,-.435],[c*.281,.138,-.399]]),n[e+(c>0?41:42)].visible=!1,Vt(o,15308928,c*.286,-.109,-.394,.059,.024,.012).rotation.y=-c*.62}n[e+43].visible=!1,an(o,12075600,.012,[[-.093,-.235,-.456],[-.052,-.254,-.46],[0,-.262,-.46],[.057,-.253,-.46],[.095,-.233,-.456]]),n[4].visible=!1,n[e+50].visible=!1,t?(ss(o,"Knit beanie",Dc("beanie",[[.16,.555,.556],[.34,.55,.56],[.5,.45,.46],[.608,.27,.26],[.65,0,0]],.015,36),i),xn(o,i,.155,.3,.573,.578),xn(o,r,.182,.207,.579,.584),Vt(o,r,0,.706,.045,.115,.1,.12)):(xn(o,i,.196,.33,.579,.569),xn(o,s,.2,.217,.582,.575),ss(o,"Curved visor",is("visor",()=>Uc(32,5,(c,h)=>{let u=2*c-1;return[.563*u,.275-.123*u*u-.087*h,-(.48+.454*h)*Math.sqrt(1-.86*u*u)]})),i),an(o,s,.012,Array.from({length:19},(c,h)=>{let u=h/9-1;return[.563*u,.188-.123*u*u,-.934*Math.sqrt(1-.86*u*u)]})));for(let c of[9,10]){let h=n[c];n[e+31+c-9].visible=!1,h.material=Et(Ti),Vt(h,er,0,-.39,0,.54,.152,.51),Vt(h,ai,0,-.309,0,.558,.17,.515),Vt(h,r,0,.08,.36,.402,.31,.115);for(let u of[-1,1])an(h,s,.034,[[.51*u,-.13,-.16],[.46*u,.15,0],[.37*u,.23,.17]]);for(let u=0;u<4;u++){let p=-.26+u*.065;an(h,13819108,.023,[[-.22,.372,p],[0,.5+p*.29,p+.014],[.22,.372,p]])}}}function Mv(n,e){let t=n.geometry.attributes.position,i=new at,s=t.clone().setUsage(oi);i.setIndex(n.geometry.index),i.setAttribute("position",s),i.setAttribute("normal",n.geometry.attributes.normal),n.geometry=i;let r=new L,o=new L;return()=>{for(let a=0;a<t.count;a+=18){r.set(0,0,0);for(let h=a;h<a+18;h++)r.add(o.fromBufferAttribute(t,h));r.multiplyScalar(1/18);let l=e?1.26:1.11,c=a>=234?1.07:l;for(let h=a;h<a+18;h++)o.fromBufferAttribute(t,h).sub(r).multiplyScalar(c).add(r),s.setXYZ(h,o.x,o.y,o.z)}s.needsUpdate=!0,i.computeBoundingSphere()}}function Sv(n,e){let t=n.children,i=t[1],s=i.geometry.name==="LadyTorso",r=e==="winter",o=e==="summer",a=r||e==="autumn",[l,c,h,u,p]=xv[e][+s],d=i.material.color.getHex(),x=d===(s?15561615:2509719)?l:d,m=[];for(let f of t){let A=f.geometry.name;if(A==="Arm"&&!o&&(f.material=Et(c),m.push(Mv(f,r)),Vt(f,c,0,-.558,0,.545,.334,.531)),A==="ProSleeve"&&(f.material=Et(o?x:c),o||(f.visible=!1)),A==="Sleeve welt"&&!o&&(f.visible=!1),(A==="Tailored slacks"||A==="Trouser yoke")&&(f.material=Et(h)),A==="LadyUpperArm"&&!o&&(f.geometry=Dc("upper"+r,[[-1.16,.08],[-1.04,.48],[-.77,.64],[-.52,.63],[.2,.55],[.83,.475],[1.08,.42],[1.16,0]]),f.material=Et(c)),A==="ProForearm"&&!o&&(f.geometry=Dc("forearm"+r,[[-1.16,0],[-1.04,.48],[-.83,.55],[-.47,.54],[.42,.44],[.82,.4],[.98,.34],[1.04,0]]),f.material=Et(c),xn(f,x,.75,.95,.407),xn(f,u,.775,.814,.414)),(A==="LadyThigh"||A==="LadyShin")&&(a&&(f.material=Et(r?2236208:3748416)),A==="LadyThigh"&&Vt(f,f.material.color.getHex(),0,.964,0,.316,.224,.316),A==="LadyShin"&&!a)){let S=o?.17:-.71;ss(f,"Golf sock",Dc("sock"+S,[[S,.448],[S+.08,.455],[.25,.37],[.8,.288],[1,.28]]),ai),xn(f,x,S+.02,S+.065,.46)}}if(o?s&&(i.material=Et(x)):(i.material=_v,yv(i,s,r,x,u),xn(i,c,.92,r?1.245:1.09,r?.086:.075,r?.083:.067),xn(i,u,r?1.157:1.052,r?1.18:1.07,r?.087:.077,r?.084:.07)),s){if(!o)for(let M of[-1,1])Vt(i,c,M*.148,.78,0,.061,.195,.064);let f=t.findIndex(M=>M.geometry.name==="LadySkirt")-46;t[0].material=Et(h),t[2].material=Et(o?x:c),t[f+22].material=Et(o?Ti:c);let A=t[f+46];A.material=Et(h);let S=t[f+47];S.material=Et(x),m.push(bv(A,S,[t[5],t[6]])),xn(A,o?er:c,-.049,.018,.145,.119),Vt(A,Md,0,-.015,-.122,.019,.021,.005);for(let M of[48,49])t[f+M].material=Et(a?2499124:ai);if(o){an(i,ai,.005,[[0,.94,-.065],[0,.77,-.093],[0,.59,-.116],[0,.43,-.126]]);for(let M of[-1,1])an(i,ai,.007,[[M*.062,.97,-.048],[M*.084,.795,-.07],[M*.016,.875,-.085]])}vv(t,f,r,p,u,x)}else if(!o){for(let f of[-1,1])Vt(i,c,f*.19,.756,0,.073,.223,.078);t[2].visible=t[3].visible=!1,t[4].material=Et(c);for(let f of t)f.name==="Pearl snap"&&(f.visible=!1);t[7].material=t[10].material=Et(p),t[8].material=t[9].material=Et(u),r&&(xn(t[7],c,-.22,-.072,.51,.51),xn(t[7],u,-.147,-.124,.515,.515))}return m}var _v=new Ot({visible:!1});function Sd(n,e="summer",t=!1){if(t){let r=Lc.get(n);return(!r||r.season!==e)&&(r={season:e,move:vd(n,e)},Lc.set(n,r)),r.move}let i=n.children;if(!i.length)return;let s=Lc.get(n);if(s?.first!==i[0]||s.season!==e){if(s)for(let a of s.original){let{m:l,material:c,geometry:h,visible:u}=a;l.geometry!==h&&["Arm","LadySkirt"].includes(h.name)&&l.geometry.dispose(),l.material=c,l.geometry=h,l.visible=u,l.clear()}let r=i.map(a=>({m:a,material:a.material,geometry:a.geometry,visible:a.visible})),o=Sv(n,e);s={first:i[0],season:e,original:r,updates:o},Lc.set(n,s)}if(!(s.revision!==void 0&&s.revision===n.userData.poseRevision)){for(let r of s.updates)r();s.revision=n.userData.poseRevision}}function bv(n,e,t){let i=new je,s=new L,r=new L,o=new L,a=[new L,new L],l=a.map(()=>new L),c=new L,h=new L,u=new L,p=new L,d=new L,g=new L,x=new L,m=new L,f=new L,A=new L,S=96,M=[0,.046,.09,.14,.18,.23,.28,.32,.35,.36,.384],_=Uc(S,M.length-1,()=>[0,0,0]);_.clearGroups(),_.addGroup(0,S*6*8,0),_.addGroup(S*6*8,S*6*2,1),n.geometry=_,n.material=[n.material,e.material],e.visible=!1;let w=_.attributes.position.setUsage(oi),C=Array.from({length:S+1},(T,y)=>{let v=y*2*Math.PI/S;return[Math.sin(v),Math.cos(v),Math.cos(24*v)]});return()=>{i.copy(n.matrix).invert();for(let y=0;y<2;y++)a[y].set(0,-1,0).applyMatrix4(t[y].matrix).applyMatrix4(i),l[y].set(0,1,0).applyMatrix4(t[y].matrix).applyMatrix4(i);c.addVectors(a[0],a[1]).multiplyScalar(.5),r.addVectors(l[0],l[1]).multiplyScalar(.5).sub(c).normalize();let T=St.smoothstep(n.parent?.userData.stance?.bend||0,0,.3);A.copy(c).addScaledVector(r,Math.max(.12,.43-c.length()));for(let y=0;y<M.length;y++){let v=M[y],R=v/.384,D=St.clamp((v-.17)/.4,0,.59);u.lerpVectors(a[0],l[0],D),h.lerpVectors(a[1],l[1],D),s.subVectors(h,u).multiplyScalar(.5),p.addVectors(u,h).multiplyScalar(.5),o.crossVectors(r,s).normalize();let N=St.smoothstep(v,.015,.205),z=St.smoothstep(v,.09,.33);T&&(d.copy(c).multiplyScalar(3*R*(1-R)).addScaledVector(A,R**3),g.copy(c).multiplyScalar(1-2*R).addScaledVector(A,R*R).normalize(),x.copy(s).multiplyScalar(St.smoothstep(R,.02,.35)),m.copy(s).addScaledVector(g,-s.dot(g)).normalize(),f.crossVectors(g,m).normalize());for(let B=0;B<=S;B++){let[k,Y,H]=C[B],j=1+H*.044*R,Z=Math.tanh(k*2.2)*1.015,ie=(.09+.037*R)*j,Me=(.129+.46*v)*k,Ge=(.104+.32*v)*Y,Xe=p.x+Z*s.x+k*ie+Y*o.x*(ie+.018),ze=p.y+Z*s.y+Y*o.y*(ie+.018)*z,q=p.z+Z*s.z+Y*o.z*(ie+.03),K=Me+(Xe-Me)*N,pe=-v+(ze+v)*N,Pe=Ge+(q-Ge)*N;if(T){let ge=(.1+.078*St.smoothstep(R,0,.15)*(1-.68*R))*j,Je=.029*(1-St.smoothstep(R,0,.4))+ge;K+=(d.x+Z*x.x+m.x*k*Je+f.x*Y*ge-K)*T,pe+=(d.y+Z*x.y+m.y*k*Je+f.y*Y*ge-pe)*T,Pe+=(d.z+Z*x.z+m.z*k*Je+f.z*Y*ge-Pe)*T}w.setXYZ(y*(S+1)+B,K,pe,Pe)}}w.needsUpdate=!0,_.computeVertexNormals(),_.computeBoundingSphere()}}var Nc=n=>typeof n=="number"?Math.abs(n):Math.hypot(n.x,n.z);var{sin:Ht,cos:Ei,PI:wv,abs:$t,min:tr,max:Fc}=Math,Av=80,wh=340,Tv=n=>$t(n)<3.5?0:Math.round(18+62*tr(1,($t(n)-3.5)/4)),Ev={spring:[16761304,16772338,16422074],summer:[7514931,10668359,4620338],autumn:[15422230,16758047,12921620],winter:[16777215,15004671,16186111]};function Cv(n){let i=new Bn(.6,.4,24,10);n.geometry.dispose(),n.geometry=i,i.boundingSphere=new Tn(new L,1.1),n.material.side=xt,n.material.roughness=.86;let s=i.attributes.position.setUsage(oi),r,o;return(a,l,c)=>{let h=Nc(l),u=tr(1,h/7),p=h?Math.atan2(l.z??0,l.x??l):r??0;if(r=r===void 0?p:r+Math.atan2(Ht(p-r),Ei(p-r))*(1-Math.exp(-7*c)),!l&&o===r)return;o=l?void 0:r;let d=a*(2.2+h*1.85),g=r+.12*u*Ht(a*2.1),x=Ei(g),m=Ht(g);for(let f=0;f<=10;f++){let A=0,S=-.4*f/10,M=0;for(let _=0;_<=24;_++){let w=_/24,C=f/10,T=d-8*w+C*.85,y=(.19+.38*u)*Ht(T)+.18*Ht(T*1.73+C+2*a)*u,v=-(1-u)*(.15+.85*w)+u*w*(.17*Ht(T+.6)+.12*Ei(d*.57));_&&(A+=.6/24*Ei(y)*Ei(v),S+=.6/24*Ht(v),M+=.6/24*Ht(y)*Ei(v)),s.setXYZ(f*25+_,x*A-m*M,S,m*A+x*M)}}s.needsUpdate=!0,i.computeVertexNormals()}}function _d(n){let e=n?[[0,-.58],[.31,-.21],[.41,.16],[.33,.42],[.12,.52],[0,.36],[-.12,.52],[-.33,.42],[-.41,.16],[-.31,-.21]]:[[0,-.62],[.04,-.4],[.19,-.26],[.28,.03],[.19,.31],[0,.58],[-.19,.31],[-.28,.03],[-.19,-.26],[-.04,-.4]],t=[0,0,-.08],i=[.75,.59,.5],s=[];e.forEach(([o,a],l)=>{t.push(o,a,.28*$t(o)+.13*a*a);let c=.86+.27*a;i.push(1,c,c),s.push(0,l+1,(l+1)%e.length+1)});let r=new at;return r.setAttribute("position",new it(t,3)),r.setAttribute("color",new it(i,3)),r.setIndex(s),r.computeVertexNormals(),r}function Rv(){let e=new Uint8Array(4096).fill(255);for(let i=0;i<32;i++)for(let s=0;s<32;s++){let r=Math.hypot(s-15.5,i-15.5)/16;e[4*(i*32+s)+3]=255*(1-St.smoothstep(r,.24,1))}let t=new vi(e,32,32);return t.magFilter=t.minFilter=Yt,t.needsUpdate=!0,new Ot({map:t,transparent:!0,depthWrite:!1,toneMapped:!1})}function bd(n,e,t){let i=e.getObjectByName("Flag"),s=i&&Cv(i),r=new Jr({vertexColors:!0,side:xt});function o(_,w=r,C=Av){let T=new Hr(_,w,C);return T.instanceMatrix.setUsage(oi),T.frustumCulled=!1,T.visible=!1,n.add(T),T}let a=o(_d(!0)),l=o(_d(!1)),c=o(new Bn(1,1),Rv(),wh),h=new Tt,u=new L,p=new L,d=new Fe,g=17,x,m,f=0,A=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,S=Array.from({length:wh},()=>({p:new L,phase:A()*wv*2,spin:2+A()*5,scale:.69+A()*.58,age:0}));function M(_,w,C,T=!1,y=!1){let v=x===void 0?0:tr(.1,Fc(0,w-x));x=w,s?.(w,C,v);let R=C.x??C,D=C.z??0,N=Nc(C),z=t.season==="spring",B=t.season==="winter",k=B?c:z?a:l,Y=T?0:B?tr(wh,160+Math.round(24*N)):Tv(N);if(a.visible=l.visible=c.visible=!1,!Y){f=0;return}if(m!==t.season){m=t.season,f=0;for(let j=0;j<k.instanceMatrix.count;j++)k.setColorAt(j,d.setHex(Ev[m][j%3]));k.instanceColor.needsUpdate=!0}c.material.opacity=y?.7:.9,r.emissive.setHex(y?z?5317176:2561284:525571),k.visible=!0,k.count=Y,_.getWorldDirection(p),u.copy(_.position).addScaledVector(p,7);let H=1+.16*Ht(w*1.76)+.09*Ht(w*3.3);for(let j=0;j<Y;j++){let Z=S[j],ie=Z.p;if(j>=f||$t(ie.x-u.x)>10||$t(ie.z-u.z)>7||$t(ie.y-u.y)>6||Z.age>7){ie.copy(u);let q=j<f&&(!B||N>1.5);ie.x+=q&&$t(R)>=$t(D)?-Math.sign(R)*(6+A()*3):(A()-.5)*18,ie.z+=q&&$t(D)>$t(R)?-Math.sign(D)*(4+A()*2):(A()-.5)*12,ie.y+=B?j<f&&!q?3+A()*2:A()*7-2:A()*5-(j>=f?1.7:.5),ie.y=Fc(ie.y,t.ground(ie)+.14),Z.age=j>=f?1:0,Z.vx=R*(B?.43:.72),Z.vz=D*(B?.43:.72)}Z.age+=v;let Me=w*Z.spin+Z.phase,Ge=((B?.31:.62)+.12*Z.scale)*H;Z.vz+=(D*Ge-Z.vz)*v*3,Z.vx+=(R*Ge-Z.vx)*v*3,ie.x+=v*(Z.vx+.28*Ht(Me)),ie.z+=v*(Z.vz+.54*Ei(Me*.75)+.32*Ht(w*2+Z.phase)),ie.y+=v*(B?-.85*Z.scale+.14*Ht(Me):(z?-.36:-.72)+.52*Ht(Me)+.37*Ei(Me*.61));let Xe=t.ground(ie);B&&ie.y<=Xe?Z.age=8:!B&&ie.y<Xe+.045&&(ie.y=Xe+.045+.07*$t(Ht(Me)));let ze=Fc(0,tr(1,Z.age*3,10-$t(ie.x-u.x),7-$t(ie.z-u.z),6-$t(ie.y-u.y),7-Z.age,(_.position.distanceTo(ie)-1.1)*1.4));h.position.copy(ie),B?(h.quaternion.copy(_.quaternion),h.scale.setScalar(.043*Z.scale*ze*tr(1,Fc(0,(ie.y-Xe)*4)))):(h.rotation.set(.9*Ht(Me),Me*.83,Me*.51+Z.phase),h.scale.setScalar((z?.069:.112)*Z.scale*ze)),h.updateMatrix(),k.setMatrixAt(j,h.matrix)}k.instanceMatrix.needsUpdate=!0,f=Y}return{update:M,get count(){return f}}}var Ah=new L(-.45,.42,-.79).normalize(),wd=`
uniform vec3 source;
uniform float moonlit;
float hash21(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
// SeaLife.TickNightLights, evaluated on the sea mesh so land and islands
// occlude the flecks. Invert d = 45 * 1.04^k to find the nearest of 90 rows.
vec3 moonPath(vec2 delta, vec2 axis, vec2 side){
 float d=dot(delta,axis);
 float lateral=dot(delta,side);
 float k=clamp(floor(log(max(d,45.)/45.)/log(1.04)+.5),0.,89.);
 float row=45.*pow(1.04,k);
 vec2 cell=vec2(k,floor(t/.12));
 float lit=step(.25,hash21(cell));
 float width=.06*row*mix(.4,1.,hash21(cell+vec2(13.,.5)));
 float drift=.025*row*sin(k*2.7+t*.6);
 vec2 offset=abs(vec2(lateral-drift,d-row));
 vec2 halfSize=.5*vec2(width,max(.6,.008*row));
 // Average coverage of the flat quads at grazing angles.
 vec2 pixel=max(fwidth(vec2(lateral,d)),vec2(.001));
 vec2 edge=clamp((halfSize-offset)/pixel+.5,0.,1.);
 vec2 coverage=min(edge,2.*halfSize/pixel);
 float sparkle=lit*coverage.x*coverage.y;
 float glow=exp(-dot(offset/halfSize,offset/halfSize)*.65)*lit;
 return vec3(1.,.85,.48)*(sparkle+.09*glow);
}
float ripple(vec2 p,float time){
 vec2 cell=floor(p),q=fract(p)-.5;
 float h=hash21(cell),a=6.283*h+time*(1.1+1.8*hash21(cell+5.));
 q.x+=.16*sin(a*.69);
 q.y+=.17*cos(a)+.12*q.x*sin(a*.43);
 float flicker=max(0.,sin(a)*.68+.32);
 vec2 s=q/vec2(.14+.21*h,.045+.12*flicker);
 float aa=min(.5,length(fwidth(p))*.45);
 return flicker*(1.-smoothstep(.3,1.+aa,dot(s,s)));
}
vec3 glitter(vec3 view,float swell,float wave){
 vec2 axis=normalize(source.xz),across=vec2(-axis.y,axis.x);
 vec2 ray=-view.xz/max(.001,length(view.xz));
 vec2 pos=vec2(dot(world.xz,across),dot(world.xz,axis));
 if(moonlit>.5){
  vec2 delta=world.xz-cameraPosition.xz;
  float angle=dot(ray,across)+.007*swell;
  float haze=exp(-angle*angle*340.)*smoothstep(.8,1.,dot(ray,axis));
  return moonPath(delta,axis,across)+vec3(.048,.046,.041)*haze*(.8+.2*swell);
 }
 float fuzz=length(fwidth(pos));
 float slant=dot(ray,across)+.009*swell+.004*wave;
 float ahead=smoothstep(.65,.98,dot(ray,axis));
 float spread=.096+.072*view.y;
 float x=slant/spread;
 float strip=exp(-x*x)*ahead;
 float halo=exp(-.12*x*x)*ahead;
 float falloff=smoothstep(.005,.09,view.y)*(1.-smoothstep(.52,.95,view.y));
 float scale=clamp(log2(max(1.,fuzz*1.5)),0.,9.);
 float stepSize=exp2(floor(scale));
 vec2 uv=pos*vec2(.56,1.24)/stepSize;
 float r=mix(ripple(uv,t),ripple(uv*.5,t),fract(scale));
 float fine=mix(ripple(uv*vec2(2.7,2.1)+8.,t),ripple(uv*vec2(1.35,1.05)+8.,t),fract(scale));
 float facets=(r+.62*fine)*(.82+.18*swell);
 vec3 tint=vec3(1.,.92,.69);
 float glints=facets*(3.9*strip+.47*halo+.24);
 float haze=(.098*strip+.023*halo)*(.84+.16*swell);
 return tint*(glints+haze)*falloff;
}
`;var{clamp:Th,smoothstep:Id}=St,Pt=L,Ci=rn,rs=Math.PI/180,Iv=new Pt(0,1,0),os=new Ci,Eh=new Pt(0,0,1),kc=.06,co=(n,e)=>Array.from({length:e-n+1},(t,i)=>n+i),Pv={torso:[0,1,2,3,4,26,27,28,29,30,31,32],head:[...co(5,10),...co(34,38),...co(47,51)],neck:33,skirt:[],legs:[{thigh:11,foot:[13,14,45]},{thigh:12,foot:[15,16,46]}],club:[23,24,25],arms:[{upper:17,sleeve:[39,40],fore:[18,19],hand:[21,22]},{upper:20,sleeve:[41,42],fore:[],hand:[43,44]}]},Lv={torso:[0,1,2,20,21],head:[3,4,...co(23,26),...co(33,45),50],neck:22,skirt:[18,19,46,47],legs:[{thigh:5,shin:7,sock:48,foot:[9,31]},{thigh:6,shin:8,sock:49,foot:[10,32]}],club:[15,16,17],arms:[{upper:11,lower:12,sleeve:[27],fore:[],hand:[14]},{upper:13,lower:29,sleeve:[28],fore:[],hand:[30]}]},ho=(n,e)=>new Pt(n.elements[e*4],n.elements[e*4+1],n.elements[e*4+2]),Oc=n=>{let e=ho(n,3),t=ho(n,1);return[e.clone().sub(t),e.add(t)]},lo=18,Ad={arm:[.21,.41,.56,.74,.87,.96,1,1.05,1.14,1.24,1.4,1.62,1.81,1.91,2],leg:[-.13,-.06,.08,.2,.34,.59,.78,.84,.88,.95,1,1.06,1.1,1.14,1.28,1.42,1.76,1.84,1.91,1.97,2,2.01]},Dv=(n,e,t)=>{let i=n.attributes.position,s=new Pt,r=new Pt;for(let o=0;o<lo;o++)s.add(r.fromBufferAttribute(i,e*lo+o));return s.multiplyScalar(1/lo).applyMatrix4(t)};function Ch(n,e){let t=n[1].geometry.name==="LadyTorso",i=t?Lv:Pv,s=i.legs.map(a=>{let[l,c]=Oc(n[a.thigh].matrix);return{hip:l,knee:c,ankle:a.shin?Oc(n[a.shin].matrix)[1]:Dv(e(a.thigh),20,n[a.thigh].matrix)}}),r=i.arms.map(a=>{let[l,c]=Oc(n[a.upper].matrix);return{shoulder:l,elbow:c,hand:ho(n[a.hand[0]].matrix,3)}}),o=(a,l)=>a.clone().add(l).multiplyScalar(.5);return{lady:t,map:i,legs:s,arms:r,P:o(s[0].hip,s[1].hip),S:o(r[0].shoulder,r[1].shoulder)}}var Td=(n,e)=>n.clone().applyAxisAngle(Eh,e),Uv=Math.sin(20*rs),Ed=Math.cos(8*rs);function Pd(n,e,t=e){let{P:i,S:s,legs:r}=n,o=r.map(_=>_.ankle),a=(o[0].x+o[1].x)/2,l=s.distanceTo(i),c=Math.min(...r.map(_=>_.hip.distanceTo(_.knee)+_.knee.distanceTo(_.ankle)))*.995,h=n.arms[0].hand,u=Math.atan2(h.y,-h.x),p=0;for(let _ of[.14,.2,.27,.34,.41])p=Math.max(p,Math.atan2(e(-_,0)+.05,_)-u);if(p=Math.min(p,20*rs),!p&&o.every(_=>[0,-.12,.12].every(w=>Math.abs(e(_.x+w,_.z))<.005&&Math.abs(e(_.x,_.z+w))<.005)))return null;let d=-p,g=a,x=o.reduce((_,w)=>_+e(w.x,w.z),0)/2,m,f,A,S=0;for(let _=0;_<7;_++){m=o.map(z=>{let B=0,k=0,Y=0;for(let j=-3;j<=3;j++)for(let Z=-2;Z<=2;Z++){let ie=j*.09,Me=Z*.08,Ge=g+ie,Xe=z.z+Me,ze=e(Ge,Xe),q=Math.hypot(e(Ge+.1,Xe)-ze,e(Ge,Xe+.1)-ze)/.1,K=Math.exp(-((ie/.16)**2+(Me/.14)**2+((ze-x)/.2)**2+(q/1.1)**2)/.9);B+=K,k+=ie*K,Y+=Me*K}let H=new Pt(g+(B?k/B:0),0,z.z+(B?Y/B:0));return H.y=e(H.x,H.z),H});let w=Math.min(m[0].y,m[1].y),C=Math.max(m[0].y,m[1].y);x+=((w+C)/2-x)*.7,A=Td(s,d);let T=w+kc+c+l*Ed,y=Math.hypot(s.x,s.y),R=Math.atan2(s.y,-s.x)-Math.asin(Th(T/y,.2,1)),D=T<y&&R>0?Math.min(R,50*rs):0;d+=(Math.max(D,0)-p*(D?0:1)-d)*.8,A=Td(s,d);let N=Math.min((w+C)/2+i.y,w+kc+c,A.y+l*Uv);N=Math.max(N,A.y-l*Ed),f=new Pt(A.x-Math.sqrt(Math.max(0,l*l-(A.y-N)**2)),N,0),S=Th((N-A.y-(i.y-s.y))/l,0,1.3),g+=(f.x+(a-i.x)+.16*S-g)*.8}let M=.1;return{turn:d,bend:S,h:e,shift:new Pt(f.x-i.x,f.y-i.y,0),feet:m.map((_,w)=>{let C=new Pt(-(e(_.x+M,_.z)-e(_.x-M,_.z))/(2*M),1,-(e(_.x,_.z+M)-e(_.x,_.z-M))/(2*M)).normalize(),T=new Ci().setFromUnitVectors(Iv,C),y=T.angleTo(os);return y>38*rs&&T.copy(os.clone().slerp(T,38*rs/y)),{move:new Pt(_.x-o[w].x,t(_.x,_.z),_.z-o[w].z),tilt:T}})}}function Bc(n,e,t,i,s){let r=e.clone().sub(n),o=Math.max(1e-4,r.length()),a=r.clone().divideScalar(o);if(o>=t+i)return n.clone().addScaledVector(a,o*t/(t+i));let l=Math.max(o,Math.abs(t-i)+.001),c=(t*t-i*i+l*l)/(2*l),h=s.clone().addScaledVector(a,-s.dot(a)).normalize();return n.clone().addScaledVector(a,c).addScaledVector(h,Math.sqrt(Math.max(0,t*t-c*c)))}var Cd=(n,e,t,i)=>{let s=t.clone().sub(n).normalize(),r=e.clone().sub(n);r.addScaledVector(s,-r.dot(s));let o=Id(r.length(),.002,.03);return r.normalize().multiplyScalar(o).addScaledVector(i,1-o)};function nr(n,e,t,i){let s=e.clone().sub(n),r=i.clone().sub(t),o=r.length()/s.length();s.normalize(),r.normalize();let a=new Ci().setFromUnitVectors(s,r),l=new je().makeRotationFromQuaternion(a);if(Math.abs(o-1)>1e-5){let c=new je,{x:h,y:u,z:p}=s,d=o-1;c.set(1+d*h*h,d*h*u,d*h*p,0,d*h*u,1+d*u*u,d*u*p,0,d*h*p,d*u*p,1+d*p*p,0,0,0,0,1),l.multiply(c)}return l.multiply(new je().makeTranslation(-n.x,-n.y,-n.z)),l.premultiply(new je().makeTranslation(t.x,t.y,t.z)),{m:l,turn:a}}var ao=(n,e,t)=>new je().makeTranslation(e.x,e.y,e.z).multiply(new je().makeRotationFromQuaternion(t)).multiply(new je().makeTranslation(-n.x,-n.y,-n.z));function Rd(n,e,t,i,s,r,o){let a=e.attributes.position,l=n.matrix.clone(),[c,h,u]=i,[p,d,g]=s;n.matrix.premultiply(r.m);let x=n.matrix.clone().invert(),m=(C,T,y)=>new Ci().setFromUnitVectors(T.clone().sub(C).normalize(),y.clone().sub(T).normalize()),f=m(c,h,u),A=m(p,d,g),S=new Pt,M=new Pt,_=new Pt,w=new Ci;for(let C=0;C<t.length;C++){let T=t[C]-1,y=Id((T+.2)*2.5,0,1);M.copy(h).addScaledVector(S.copy(T<0?h:u).sub(T<0?c:h),T),_.copy(d).addScaledVector(S.copy(T<0?d:g).sub(T<0?p:d),T),w.copy(os).slerp(A,y).multiply(r.turn).multiply(new Ci().copy(os).slerp(f,y).invert());for(let v=C*lo;v<(C+1)*lo;v++)S.fromBufferAttribute(a,v).applyMatrix4(l).sub(M).applyQuaternion(w),o&&!C&&S.set(0,0,0),S.add(_).applyMatrix4(x),a.setXYZ(v,S.x,S.y,S.z)}a.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()}function Ld(n,e,t){let i=Ch(n,e),{map:s}=i,r=new Ci().setFromAxisAngle(Eh,t.turn),o=(M,_)=>{for(let w of M)n[w].matrix.premultiply(_)},a=i.P.clone().add(t.shift),l=i.S.clone().applyQuaternion(r),c=nr(i.P,i.S,a,l),h=new je().makeRotationFromQuaternion(r),u={P:a,S:l,legs:[],arms:[],turn:c.turn},p=ho(n[s.head[0]].matrix,3),d=os.clone().slerp(c.turn,.5);o(s.torso,c.m),o(s.club,h);for(let M of s.skirt){let _=ho(n[M].matrix,3);n[M].matrix.premultiply(ao(_,_.clone().applyMatrix4(c.m),c.turn))}let g=os.clone().slerp(c.turn,.72),x=os.clone().slerp(c.turn,.42),m=p.clone().sub(i.S).applyQuaternion(g).add(l),f=ao(p,m,x),[A,S]=Oc(n[s.neck].matrix);return o(s.head,f),o([s.neck],nr(A,S,A.clone().applyMatrix4(c.m),S.clone().applyMatrix4(f)).m),u.head=m,s.legs.forEach((M,_)=>{let{hip:w,knee:C,ankle:T}=i.legs[_],{move:y,tilt:v}=t.feet[_],R=w.distanceTo(C),D=C.distanceTo(T),N=T.clone();N.y-=kc;let z=N.clone().add(y),B=w.clone().sub(i.P).applyQuaternion(d).add(a),k=new Pt(0,kc,0).applyQuaternion(v).add(z),Y=Math.max(0,B.distanceTo(k)-(R+D)*.998),H=ao(N,z,v);if(Y>0){Y=Math.min(.1,Y*1.15);let K=new Pt(.13,0,0).applyQuaternion(v).add(z),pe=ao(K,K,new Ci().setFromAxisAngle(Eh,-Math.asin(Math.min(1,Y/.17))));H.premultiply(pe),k.applyMatrix4(pe)}let j=new Pt(1,0,_?.1:-.1),Z=Cd(w,C,T,j),ie=Th((R+D-B.distanceTo(k)-(R+D-w.distanceTo(T)))/.3,0,1);Z.z+=(_?1:-1)*.55*ie;let Me=Bc(B,k,R,D,Z),Ge=K=>t.h(K.x,K.z)+.07-K.y,Xe=Ge(Me);if(Xe>0){let K=k.clone().sub(B).normalize(),pe=new Pt;for(let Pe=-150;Pe<=150;Pe+=15){let ge=Z.clone().addScaledVector(K,-Z.dot(K)).normalize().applyAxisAngle(K,Pe*rs);pe.addScaledVector(ge,Math.exp(-5*(Math.max(0,Ge(Bc(B,k,R,D,ge)))/.05+(Pe/130)**2)))}Me=Bc(B,k,R,D,Z.normalize().lerp(pe.normalize(),Math.min(1,Xe/.04)))}let ze=nr(w,C,B,Me),q=nr(C,T,Me,k);M.shin?(o([M.thigh],ze.m),o([M.shin,M.sock],q.m)):Rd(n[M.thigh],e(M.thigh),Ad.leg,[w,C,T],[B,Me,k],ze,!0),o(M.foot,H),u.legs.push({hip:B,knee:Me,ankle:k,sole:z})}),s.arms.forEach((M,_)=>{let{shoulder:w,elbow:C,hand:T}=i.arms[_],y=w.clone().applyMatrix4(c.m),v=T.clone().applyQuaternion(r),R=w.distanceTo(C),D=C.distanceTo(T),N=Cd(w,C,T,new Pt(-.35,-1,_?.5:-.5)).applyQuaternion(r),z=Bc(y,v,R,D,N),B=nr(w,C,y,z),k=nr(C,T,z,v);M.lower?(o([M.upper],B.m),o([M.lower],k.m)):Rd(n[M.upper],e(M.upper),Ad.arm,[w,C,T],[y,z,v],B),o(M.sleeve,ao(w,y,B.turn)),o(M.fore,k.m),o(M.hand,h),u.arms.push({shoulder:y,elbow:z,hand:v})}),u}function ir(n,e,t=null,i=!1){if(t){let me=ir(n,t),P=ir(new ti,e[0]),Le=ir(new ti,e[1]);return n.add(P.player,Le.player,P.caddy),{...me,player:P.player,choi:Le.player,caddy:P.caddy,animate:(Se,ee,te,Ve,ye)=>(Ve?Le:P).animate(Se,ee,te,0,ye)}}let s=0,r=new DataView(e),o=new TextDecoder;function a(){return s+=4,r.getInt32(s-4,!0)}function l(){return s+=4,r.getFloat32(s-4,!0)}function c(me){let P=s;return s+=me,P}function h(){let me=a();return o.decode(new Uint8Array(e,c(me),me))}function u(me,P=Float32Array){let Le=c(4*me);return Le%4?new P(e.slice(Le,s)):new P(e,Le,me)}function p(me){return Array.from({length:a()},()=>me())}let d=()=>new Fe(l(),l(),l()).convertSRGBToLinear(),g=()=>new L(l(),l(),l());if(a()!==4102)throw Error("Invalid scene");let x=g(),m=d(),f=l(),A=l(),S=d(),M=d(),_=d(),w=d(),C=l(),T=g(),y=()=>p(()=>({name:h(),geo:a(),cast:a(),ids:p(a),matrix:u(12)})),v=y(),R=y(),D=a(),N=a(),z=s,B,k=Array.from({length:D},()=>{let me=y(),P=me.length*12,Le=p(()=>{let ee=a(),te=a()*3,Ve=P;return P+=te*2,{id:ee,size:te,offset:Ve}}),Se=i?c(4*P*3*(N+1)):u(P*3*(N+1));return B??=s,{nodes:me,flex:Le,stride:P,frames:Se}});if(i){if(D!==13)throw Error("Expected one exported golfer");let me=new Uint8Array(B+e.byteLength-s);return me.set(new Uint8Array(e,0,B)),me.set(new Uint8Array(e,s),B),new DataView(me.buffer).setInt32(z-8,1,!0),me}let Y=p(()=>{let me=new at;me.name=h();for(let[ee,te]of[["position",3],["normal",3],["uv",2]]){let Ve=a();Ve&&me.setAttribute(ee,new Mt(u(Ve*te),te))}let P=p(()=>u(a(),Uint32Array)),Le=new Uint32Array(P.reduce((ee,te)=>ee+te.length,0)),Se=0;return P.forEach((ee,te)=>{Le.set(ee,Se),me.addGroup(Se,ee.length,te),Se+=ee.length}),me.setIndex(new Mt(Le,1)),me.attributes.position&&!me.attributes.normal&&me.computeVertexNormals(),me}),H=p(()=>({shader:h(),color:d(),gloss:l(),metalness:l(),double:a(),tex:a()})),j=p(()=>{let me=a(),P=a(),Le=a(),Se=me*P*4,ee=new vi(new Uint8Array(e,c(Se),Se),me,P);return ee.wrapS=ee.wrapT=Le?Us:Nn,ee.colorSpace=Xt,ee.anisotropy=4,ee.magFilter=Yt,ee.generateMipmaps=!0,ee.minFilter=kn,ee.needsUpdate=!0,ee});if(a()!==4102||s!==e.byteLength||D!==26&&D!==13&&D!==1&&D!==0)throw Error("Scene incomplete");let Z={value:0},ie=H.map(({shader:me,color:P,gloss:Le,metalness:Se,double:ee,tex:te})=>{let Ve={color:P,map:j[te]||null,side:ee?xt:An};return me.includes("CapeTide")?Dd(Ve,Z):me.includes("Unlit")?new Ot(Ve):new mn({...Ve,roughness:1-Le,metalness:Se})});function Me(me,P,Le=0,Se=Le,ee=0){let te=me.matrix.elements;for(let Ve=0;Ve<12;Ve++)te[Ve+Math.floor(Ve/3)]=P[Le+Ve]*(1-ee)+P[Se+Ve]*ee;me.matrixWorldNeedsUpdate=!0}function Ge(me){let P=new Lt;for(let Le of me){if(!Y[Le.geo].attributes.position)continue;let Se=Le.ids.map(te=>ie[te]),ee=new ct(Y[Le.geo],Se.length===1?Se[0]:Se);ee.name=Le.name,ee.matrixAutoUpdate=!1,ee.castShadow=!!Le.cast,ee.receiveShadow=!0,Me(ee,Le.matrix),P.add(ee)}return P}let Xe=Ge(v),ze=Ge(R),q=new Lt;for(let me of Xe.children)(me.name==="Sea"||me.name==="SeaNear")&&!me.material.uniforms&&(me.material=Dd(me.material,Z,!1));let K=q,pe=new Lt;t||n.add(Xe),D&&n.add(ze,q,pe);function Pe(me,P,Le,Se=0,ee){let te=Se?pe:K;te.userData.poseRevision=(te.userData.poseRevision||0)+1,me+=Se*13;let{nodes:Ve,frames:ye,flex:Ye,stride:_t}=k[me];te.userData.slot!==me&&(te.clear(),te.add(...Ge(Ve).children.slice()),te.userData.slot=me);let ut=St.clamp(Le,0,1)*N,I=Math.floor(ut),b=Math.ceil(ut),V=P*(N+1),J=(V+I)*_t,$=(V+b)*_t,X=ut-I,Ce=(oe,_e,Ae)=>{te.children.forEach((ne,de)=>Me(ne,ye,oe+de*12,_e+de*12,Ae));for(let{id:ne,size:de,offset:Be}of Ye){let Te=Y[ne],ue=Be;for(let He of[Te.attributes.position,Te.attributes.normal]){for(let U=0;U<de;U++,ue++)He.array[U]=ye[oe+ue]*(1-Ae)+ye[_e+ue]*Ae;He.needsUpdate=!0}Te.computeBoundingSphere()}};if(te.userData.stance=te.userData.joints=null,ee&&me%13<11){let oe=_e=>Y[Ve[_e].geo];k[me].rest||(Ce(0,0,0),k[me].rest=Ch(te.children,oe)),(ee.club!==me||ee.of!==te)&&(ee.stance=Pd(k[me].rest,ee.height,ee.drawn),ee.club=me,ee.of=te),Ce(J,$,X),ee.stance&&(te.userData.stance=ee.stance,te.userData.joints=Ld(te.children,oe,ee.stance))}else Ce(J,$,X)}n.fog=new Xi(m,f,A),n.background=new Fe(10336987);let ge=new jr(w,C*Math.PI);ge.castShadow=!0,ge.shadow.mapSize.set(1536,1536),ge.shadow.normalBias=.003,ge.shadow.bias=-13e-5,Object.assign(ge.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:60}),n.add(ge,ge.target,new Kr(S,_,Math.PI),new $r(M,.48));let Je={meshes:Y.length,vertices:Y.reduce((me,P)=>me+(P.attributes.position?.count||0),0),materials:H.length,textures:j.length,clubs:11,slots:D,steps:N,tee:x};return console.log("Bada scene",JSON.stringify(Je)),{course:Xe,player:q,choi:pe,caddy:ze,animate:Pe,sun:ge,light:T,clock:Z,stats:Je}}function Dd({color:n,map:e},t,i=!0){let s=new Jt({uniforms:bc.merge([fe.fog,{depthMap:{value:null},base:{value:n},source:{value:new L(0,1,-1)},moonlit:{value:0}}]),defines:e?{SHALLOWS:1,...i?{}:{NO_DEPTH:1}}:{},fog:!0,vertexShader:`#include <fog_pars_vertex>
  varying vec2 st;varying vec3 world;
  void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;st=uv;
   vec4 mvPosition=viewMatrix*vec4(world,1.);
   gl_Position=projectionMatrix*mvPosition;
   #include <fog_vertex>
  }`,fragmentShader:`#include <fog_pars_fragment>
  uniform vec3 base;uniform float t;uniform sampler2D depthMap;
  varying vec2 st;varying vec3 world;
  ${wd}
  void main(){
   vec2 p=vec2(world.x,-world.z);
   float wx=sin(p.x*.61+p.y*.19+t*.86),swell=sin(p.y*1.32+wx*1.7-t*1.3);
   float wave=sin(p.y*4.7+p.x*.48+swell*2.+t*2.12)*.5+sin(p.y*6.2-p.x*.85+wx-t*2.4)*.5;
   float strength=1.-smoothstep(.12,.62,length(fwidth(p)));
   vec4 depth=vec4(1.);
   #ifdef SHALLOWS
   depth=texture2D(depthMap,st);
   #ifdef NO_DEPTH
   depth.a=1.;
   #endif
   #endif
   float dist=depth.a*60.,eddy=sin(p.x*.51+p.y*.37+wx)+.6*swell+.42*wave;
   vec3 ocean=mix(depth.rgb,vec3(.012,.43,.39),(1.-smoothstep(6.,48.,dist+eddy*2.))*.85)*base;
   vec3 viewDir=normalize(cameraPosition-world);
   float reflection=pow(clamp(1.-viewDir.y,0.,1.),4.);
   vec3 col=ocean*vec3(.64,1.08,1.03)*(1.+.08*swell+.16*wave*strength);
   col+=vec3(.12,.21,.27)*reflection*base.b+vec3(.56,.83,.91)*smoothstep(.69,1.,wave)*strength*(.6+.4*wx)*base.b;
   float d=dist+eddy*1.32,crest=sin(1.24*d+1.5*t+.8*wx);
   float foam=(1.-smoothstep(6.,19.,d))*smoothstep(.38,1.,crest+.34*wave)+.65*(1.-smoothstep(3.,10.,d))*clamp(.82+wave,0.,1.);
   col*=mix(1.,.42,moonlit);
   col+=glitter(viewDir,swell,wave);
   gl_FragColor=vec4(mix(col,vec3(.83,.96,.97)*base,clamp(foam,0.,1.)*.83),1.);
   #include <colorspace_fragment>
   #include <fog_fragment>
  }`});return s.uniforms.depthMap.value=e,s.uniforms.t=t,s}var Rh={center:{x:-62.17765808105469,y:14,z:339.8504943847656},tilt:{x:-.011292697861790657,y:.005944285076111555},bumps:[{x:1.3510479927062988,y:2.3140268325805664,z:.15385402739048004},{x:2.627821683883667,y:5.686181545257568,z:-.08651597052812576}],tiers:[],min:14,max:14.2586};var Ri=Rh;function Nd(n=Rh){Ri=n,as.set(n.center.x,n.center.y,-n.center.z)}var as=new L(Ri.center.x,Ri.center.y,-Ri.center.z),F_=[.08,.068/.95,.063,.058];var Ud=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function zc(n,e){return Math.hypot(n-as.x,e-as.z)}function sr(n,e){let t=n-as.x,i=as.z-e,s=Math.hypot(t,i),r=.42+Ri.tilt.x*t+Ri.tilt.y*i;for(let o of Ri.bumps)r+=o.z*Math.exp(-((t-o.x)**2+(i-o.y)**2)/32);for(let o of Ri.tiers)r+=o.w*Ud((t*o.x+i*o.y-o.z+1.5)/3);return as.y+r*(1-Ud((s-14)/7))}function Fd(n,e){return new L((sr(n+.05,e)-sr(n-.05,e))/(2*.05),0,(sr(n,e+.05)-sr(n,e-.05))/(2*.05))}var ci=[{kind:"Driver",name:"\uB4DC\uB77C\uC774\uBC84",speed:63.72,launch:13,rpm:2700,length:1.12,plane:47,back:135,carry:201,total:230,ladies:190,icon:"data:image/png;base64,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"},{kind:"Wood3",name:"3\uBC88 \uC6B0\uB4DC",speed:60.08,launch:11.5,rpm:3600,length:1.06,plane:49,back:133,carry:185,total:210,ladies:170,icon:"data:image/png;base64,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"},{kind:"Utility",name:"\uC720\uD2F8\uB9AC\uD2F0",speed:55.59,launch:12.5,rpm:4400,length:1.01,plane:52,back:131,carry:168,total:190,ladies:152,icon:"data:image/png;base64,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"},{kind:"Iron5",name:"5\uBC88 \uC544\uC774\uC5B8",speed:51.21,launch:13.5,rpm:5e3,length:.97,plane:54,back:130,carry:151,total:170,ladies:135,icon:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAACMCAYAAAA5kebkAAAia0lEQVR4nO19CXQc1Znuf2vpXVK3dnnFuy3ZwSgG22y2IYGEzMssOVIgb8hADoTMMGHz+BGWIHUIgUzGTnACnhgyhiSEhzQnJJNJZpzzguUQs8TYQ4glr/KqxdotqdV73fvOf6tKbsvdklputbrl+3EaubtruV31f/ffbxFIAowxmRCibXvptadWr13jVWSiHT5yTG5ra2d2h4NEo+E2l6ot/uIX7/QzBkAIYckcX0Ag0yAls3FtbS0X+MMnTrzU1tbmk2VFKiwsYLIsk2g4rNltzhmDEcvnAAirr69P6tgCApmIpITY6/XSuro6+XvferK9p6v7V0SSiMedp7ndeRDVNGD4H408gNs2NlYJ7SGQ9ZjwLN/W2b2942wHVRVVKiosBAAih4JBarM6rtr20uvrvV7CyZTa4QoIZDhBqqurNcaY9NjD9zacPduxX5JlqaAgX3M5HaBpUaqqqkSBfnlyhisgkB0ahOD/znZ1vDAw6AOb1QoFBfmgaUwOBANMkqT/9b2XflZikIlvKyBwORGEouDv2/O7+taWlnZJluWCgnxmUVUSjUSow+F0qcDuww3r6yduxgkITDUmJLwYvm1oaJB/+tOfDvX19b1OKYPc3Bwtv8ADlFISiURQxfzdjh07bFVVQE2NIyCQbZjw7L5+/XoUfDhxsuXllpbWgCzLclFhAZpXUigU1BxO1/xA1PY3SKZdu3YJZ13g8iIIIXqU6ptPPXyws7NzFxCJeDwempubAxRDvowBBXoPbtrQoJNJQCDbkAr/gLR3tG/p6e5hqqqQwsICtKnkYDCA72/Y9qO6ZV4vYRj5SsG5BATSiksSWiNKBb956PXd7e1nm2RZIfkeD7XbbKhFNJvVrlAt/DBWqdTXCz9EIPtwybM6Ouu7YXf0XF/vjmAwTFxOJ0UtEtU0ORgKMkmW/+rFF39cXF2tR75SM2wBgSwhyPr163mu40jT4Z+cPnOmG0O+WJ9lUS0Y8tWcTlchWJU7sT4LyZSaYQsIZAlBjIpdafNmb2dXV9cvNI0Sd16u5nbngqZpUjgcZozSu2tqahQkU2qGLSCQHqTKcUaSkDNnTny3/ezZqCTJcmERr8+SwpEQs1rt5UWzl64jhICozxK47AiCIV80s7xPbDrY1dn5NjrrHrdby8lxghbVmKIohFDtEYNIAgJZg5SFXhsaGvBYrKu76+X+/n6w2ayAVb6UUikQCDBFtWx44aXXl5nFjqk6r4DAZCJlgrphwwburL/5/u6fn2lpOS7LCjrr1G63EapFNbvdYSfA7okhk4BAxiOVgsqd9d2vvhrs7u56NRgMg9PhYPkejx7yDQaAEXbHd77zY+eGDXrkK4XnFhCYFKR6JuclJQf/dOCHLa2tPuwVMVtyI5Gw5nA4y+wetUpvyRVVvgKZj5QKKYZ8MUq1deuzHb29Pbwl12205GpGfRah2v24bWOjcNgFMh+TNou3ne2K25JrtdkrRUuuwGVLENGSKzCdMFkaRLTkCkwLTBZBREuuwLTApAinaMkVmC6YtNlbtOQKTAdMGkFES67AdEA67H/RkiuQtZhUoRQtuQLZjkmftUVLrkA2Y9IJIlpyBbIZk04Q0ZIrkM1Il2MsWnIFshJpIYhoyRXIVqQttCpacgWyEWkTRNGSK5CNSKcgipZcgaxDumdq0ZIrkFVIqxCKllyBbMOUzdKiJVcgG5B2goiWXIFswlRpENGSK5AVmCqCiJZcgazAlAifaMkVyBZM2ewsWnIFsgFTRhDRkiuQDcgE+1605ApkLKZU6ERLrkCmY8pnZdGSK5DJmHKCiJZcgUzGlBNEtOQKZDKmnCAGREvu5QlSU1Mj4T3Fv5CBUCADYLTkSoSQg6/V/ert2bNmbTBacmWfb4gpdkUiwQC25P5uqscqcElkIE1NFaS8vJE0NTWx+vp6zev1xlZto4+ZUVXcGeP07tq1S9mwYUP0ey/+2xfWrF7zmsvl0E6ePC03Hz/BLBYrSJIUjEa1j99/7x0HDTKJ3EiWkQFGADXHb3a9N8Nhdawmitr6wr/UvJtpJMkYguBYMOS7/q67rP/4N/+7cXlF+fz+/n760Z8PSJFwJJqT61Z8gwNb/uHeL2w0yTTVAxYYPxmq6urkwl1/mhHSQssosGssFrXSarUudTgcc3Nycx1dnV1BAFjpdmhHAWoB2x0gA5BJBMHsuUwI0bb96LWn1qxe61Vkoh0+clRubWtndruDRKLhdn+ftmjTpjv9jA07+AJZQQbbUofDPtft8TgKCgoAm+RyXC5wOOygKmr4d2/tsrS2tvz4X7c++3eoWTBHBhmATCMIQaF/4IHHSj75mduOzZ8319nV1QUHGg/i55rD6ZSH/IG7//GeO16pq2NydTXJiIs4TUEmgwwWi4UqisJzWliYGo1GicWiwtGjx9ied9+P2J326zY//di+mhomZYIWyQgnfWRLbnV1dcfH167+1YIF8+5wu/Oibnee0tvbF9uS+4poyU0tMIrUVFFByhsTOtAQlwzvNy11FOaOiwyapiEhJHyZx8TIZCgUhgXz59PW1nZr8/Hjmwkh65uaqjNi8s6IQcTCVK/Pfvel9WuurvxdcVEhtLS2SYePHANVVaiqWiASCt/89/fe0ZBJqjjbgEJbXV0tlZeXE6/Xi9dw5IQj/+Xn/36Gy6osI4p0jdVqqbTZ7HE1g91uB6tVJwOqepMM+Df2gEiGBGMB1CJtbe3arobfy7KirP/us0/srqqqk+vrp/b+ZpQGiW3JJYQ0vP7vv9lfWlqyymjJlf0BPzZTKaFQEFtyG6Z6rFkGUlVVxQmBDWtGFHBY+B554l9m57msq/x+/5WRSPhjaCbZbNa5bvd5MrhyXOCw65oBJyskGSZ2kQx4zxijUjAY0jU9IQkJcdHACIFwOAJlpaVk9qxZcKy5efPzzz9/XW9vYwQAy4umztfMOA0S66x/d9uOu65ds3aH027Tmo+fkE+eOsOsNiswSodClC186N4vdJh+y1SPOVN9CEwGx/MfHq7ZnD/U1X2VxqI3qKp6i8VivfLcuX6H0+mEoqLCGDKohpkEw5qBMUowSMJPwiVIj8zKsgyLFy8Cq9UK0Wh03ARBIKkURYFz585pDQ1vywG//66tm2tfRbOufgqthIzTIAYo2sTvvLX33+fOmv3ssmVLS/ML8llbWzvRIhHNlZPror5BbMn9xvbt+xTG2EUh38uRNEY2WmpqqmBomhg+BHd0a374Q0dnY0tFVIuskyXpU5HB/pXFpUUFhUVFUFpSDD/60SvwzjvvajabnVc1IBkopYZmMFsNUCvEOzMBSUJfIgSf+MRN8MQTjyY9diQTkqqgoIDMnFnGDhxoeqyuru71xsbG6FRqkYzUILF4+dX6b69Zs/r/MKpFDx46rLSf7aAOp1OKhELHP9zrW7p9+30RuEwR61iP9CNQCz/06NOLQ4HgrQzoDYqirnK5XHOQECXFxXyRDKfTQXNzc2l3dzf50pe+IgWDQYJawDSREMmYSdgq7XA44KWXXsQW6qS1CALPPzAwwLXIwODAky9s+cYzU+lrZiRB0Gyq37nTE4lG2Znm1mUrl694a8aMMktnZxc5cvQYDlqzO5xyKBj4SrGn5A2/PKjAoMQvoMPhZH51iBzZu7ff6/VOeZgwnY71VzfWlEcj0dWUsRtkWV5ttVqWlJaVyUgItycPcnNymNPp1CSJkGhUw2gSsdlssG/f/8Bjj30dfQtOjomAGBrA7XbDiy8+P2GCUErBbrexDz/8CPbt299XMnfeotpH7unTLbn0a5GMMrFMf6K+vj4XLJ73rLJSNG/OFdH+gUF1yB/g1wgdRpwdJUliNrvthTAJP6dQKxCnfvHCLEzzLG5pxcrr/hYAfpPlka5RHesHHn1uTnCofxUDuEEi5DpJkirnzJ2L7QKQn+/hQprjckVlRTFzDlgdrcQKo6oq0NLSwkOtSBZc4fJSwCZIMBOSJKHDThYumI+lRvmdLac2EkKe4Pcx5rdflgRBchj27kDdL3aes9tyFwUCfuyU4rORsY05KxFZkpAo7thj4A1WLVbwD/lvRYIUFRVlpJYcr2Md61zHOtaKrNxCaPjKmbNmOnBlyvyCfMjLzQVsFVAtKtM0KvG8g6Yp4QjO5BdcO/N0gPJ88uQpyCRQSsHpdEqLFy+kf/zj3n/a9OS3f1xVVXVkKpKHGUUQAzyU/sabOw8wxlZRSpEZajxVjWwyiTO8M4AWDPhlBuxatNEzvYdkIo51UVEx1xCFhfmQk5OjWSwW7ljzJJymyRH/+WuikyL+7K4n6UJw+vQZUBTd97hUkCRNqkTHCEciZOHC+fT06TNYgvI4IQRLUNJeEp9xBGloaDBv52Fc9d0wuxJtftF3aH5FImF0NpctXbl2JiHkDAphuvyReG3BtbW1pKKign9eX48paQDTsTbGxceGZsSuPR8t1mj0Vkbhhu5DLatycp1zitCxLikBNJ1cLie12+08IYeEoJTKplmE10JV1QvMlTjjG35hWHVgYADa2zv4fokIIknSmIKP3+P+5iLklwo9eWiR5s+/grZ3dHx+49ef3VpdXZ32EpSMI0hXVxe/uhJTPopGeYAqqVmDF21plDrQWw+RZQBwxhTOiQA7GQHWx8tLXnSTcPZPEF6+8DMkiYGNjz1TThlZzVj0hnf3HV6dm5uzpKS0VC4uLgIPZqpjHOuhIT+aTZLP55NMoUSB9Pl8hoBeGFHCJ3mZgmsKut/vh6EhP9cqSIr29rOYe+DRo3iCTQjhx8dE3vnI1sWaghAJgsEgVFbORhLzcV2KNjFKUMhUl6BkHEGqqqr4XVKI1KlpnCETGSOVZUXSokNrAeC3l+KHeL3eKIB33Ns/99wP8wIBPwGgEuYU8BWCaJndYS8N+oags7eXDPYPuC1Wy41M064NBoOVDqdLVmQL5OS4eBSIUi3a091D8KVpXEsouPpkIBC4SIjQXjd9i1gBx/dYAoL5Cb3yGW17PitzTYQCjEnBo0ebuZmF4Vk81sjjh8Nh+PSnb4XFixdykiDXo1GNExC3j9UueK7rr7+OEw/3S4m5JRF50aIFWktr67qHvvbNdekuQck4gpiz7blz/c0Oj2NIURR3NBod1c6Kr0X4DLYudhXHZKNpNTU1NslS+DiRiDNKeciSEEYYEHATSfo4o3iP+Li4H8EYc4ZYuFSyyX4CSiQCmiXgH4BwKJzbf64f8wzcrEHtoCgqhjOxhgmPq2FUDgMUgUAAQ69KTo4jJh+hZ6rz8vIuMoVQKHNyci7qM8L9MKN98bXRZ3u8Plg+8oc/vAMR7sTHv7ySJMO6dTfA7NmzYHBwkBMJcyho9uHY/f4AoKbH7RD4G1NGjgwoQck4ghiRLLJ9+/YhB7vihKKoVyFBksnZoKCFwyGc3a587bX/KCSEdE+kJCVktTptDG4DYCoBwgjFlDH/Kqpp2h5CSEQCEgXCgpKkBCUAGo5GjgQCgSWRcPhGjdJbcIZFQc3Lc9OFC+dDWVkZJuhwHPzpvrIsIzPkkQIcT8BGzvAmEoVmcZZPBDwWmk7HjjUnNK8Y91NkeOaZb8PQ0JARFla55pk7dw5cf/1auPnmDeDxeMDn6+faZDz+SrJgANLy5eVad3fPx5tP992+dbP31aq6Crm+evLDvhlHEER9fb103333Rd5487fHZFm+KlnBNhxYarPZPLIdlgLAH/CYsTmEMfbn57OGQn213sdXjbX9nXfeX6DkOG4hFNbZrLbbHU7b/ILCAmdJSQkrKSnmM7/NZsMCTC7MpqCjAI4mxJMJ1GToi7S1tfNcSCLHmhkhdjTXzPeoJf785wOwf/+H8Mtf/hruuecuuOmm9ZxEqc49T3UJSkYSxPQZGIFDxuyG03+yh8HSeCUYClYiQZLyQxgjVdXVWMYBIyNgOI5HvvbN5QG/f61G2Y2yIq+22WyLZpTNgOKSYsxDcF/CZrPxZy8iGfAGo51v7j9RxItK4fHifZ5oe77mMaVcq3V2dkF3dw8ny2iRJzLCv8F7gqYWft7R0QE1Nd/kuZS7776Tm1yTQRIMTixZslhrb+9Ysvu9A5uwBCUdWiQjCWKCUHKSUg1VbNJipfcl8Ju6AQC2mtGx8WSsvYTQetQ2PCYL8OUHauZokcAqIHCjLMnXRiKRyllz5ugZa4+Rsc5xRRVF5WFpdKwxSWeaPiioKIRxxhiXMIzR4YhULJBkIx1xJF+yUSzcHjXC4cNHuTZItsSEGWFiBBINXy+/vIOf60tf+iIMDvoSknaiwN+Tn+/BsC/74IP9j3ztW9//1+eqq3twMpvMEpSMJIgpzCrAQTSVuG2SJEw/hDG4+gc/qHNVV1f7YvyQcWWsGaE32Gy2W2w2+5X5BbEZ6xz+PBNVVRmlVIpGeXOQgs7pSAcV/42mDEagzIiS+TnmIFDoUZhMgdM/H+THGRmBwmOMJMhEolhYroN+xPvv7+UOOgr4RHMX1Dg/Rt927PgJLFgwH2688XpOEllOHUliS1BOn27J7+nqxDWbn6yrr5cmswQlIwlSVVXFTRrGaHM4HPJLkuTSNC3pSFYkEmY2q7W0rCx/cU1NzYe1tfVKVVWdNp6MdUlZcUF+fgH0D/Qb+YhczWJRGUaZ+np7pd7evosca5zNcUYeKawomCiosdubwhornObnTqcD8vJyh30V83ipimLh7i6XC37+819ybTXGdQTzssdqjliY0TZ06FGTrFz5sVETjxMFXg9XTg7MmjWTdXScvRY/a2xsvPx8EDOS9corrww43TNOq1a1HAmSrHHLAKiiqHIQgsu9Xu9+rGWMVwqOGevcvNhScA8KHZVlme7f/z88Y93b2yvrNxyFXealHrEzPwLfezzuYXNHF0Y2HPkZKTBodsUTpESmVyqjWJgcRL9hNP9DkiR+DNRmCCRcooiXXoVrh+PHT8CuXbvhr//6s9DfP8C3TyVQMPyBIKGa9r45zHhJ22lNEAPk7rvvDr7xi53tsiyXT6QBSpYkPkurFsutX3lw0/tEsl9Po9Hr7n/4KV4KPm/B/ISl4Gg6oWNYWXlV3JucyMaOJ8SmYxzvc1P40gWTsL29vTyChddHN8Mu1HoIn28IiosLYd68K7hma25uhsHBId4/nkiTyLICv//9H+Azn/l0yv0Qo3aMDA5gSJkcgjQgYwnS0NDAZwbGCEaybk4mkqXfKAltf/nIkaPQ19f3eVVxVs+YOUMpLBhfKbgZHZrKUOxkRLFMoubn58PChQtg7959wwKPxzInA/RNPvvZz8Bf/MVtgAuJ47FOnDgF3//+Nl6eEo8k+B6Th83NJ6Cjo5O37vLnTaYoL2Jk9gkGGhRFPYGfYZEnXI4EMSExODSRlSjRDDp8+AifoVeuXCmjY5qXp/sR4ysF15GMHZ3oGDhDo4+SOVEs1AIWuOmmdTyrj8EC/eUDn28QAoEgrFlzDVRWroTjx4/zc+AxcnNzeb7j9dffGEWD8I5AOHv2LMyYUZqyrLpxbOb3B4jfH/DbFRuv0a8vvwx9kAuKFiWp0ShpH5e+NqtUe3p6oaenD2677VaYM2cORoAw4iTjzb9w9h395qEgxakYjus3oC8w0mTCz3Glj0yKYiEp9O6/PFi2bAknLxYYYm5Dz9foDndf3zm+vhUeB/fFY6xYsRzeeqsB2tt18yzedcBj4zpmqTaxsBwnEAhIoXCwy+O5oosPtLaWgXf8tXLThiBmdIKGWXNYCvtkWXaON5KFm6CzOHNmGS8TxxoiXkeVxFI0/NyUwqFDhy9wgs3ZGYV75KydHVEsfRw2mxU0jfJrg1oFyYBOO/7F5OGyZUvhqquu5L8nFjhmNE9bW1sv+p0m8CN9v/PXJ1UEwZC5ptGTXu99fp7EneRFzDOWILW1tczr9YJlYKgvZHH4VUXhod6x9kMVjzH4vr4+qKzcMFwblKyaNzUCCstIIUCh9Hjyjdk5u6JYup9ghffe2wuvvPITHs1Ckwu1E7bdYmIW98P6qm3bnocZM8pGlLrrWmv0a4f3QRetVJdl+QN+/A3cvKqoaJr00veMJYjZfltbWzu0rODaZkVRizFpiBxItI9pA586dYrPtlgYOFEb2DTVrr12tWECTZ8oFl6jn/3sDfjjHz/ghDZ/D2ouBP5u1CRHjhyDhQsXgqYNDhciYr3VaP0j5rHQfBsrx5IscCLAyY8x1oTvGxt55cPlSRADvOuu7he/xe7CtWNFsnTtMQhtbWd5pSmaA2hTT9RJ1LUI1lJp0yaKxXv2VZVH8pAQ+G8kbyyJ0VRE7bhnz7uwdu1qThb8DsmEpMIarkTZd7PPpLS0ZNQy+on8dvQ/BgcGwCKrH6UjgpXxBDHbbxmjh8Zy+MzSbLSNsVhw3rx5KYmgTLcoFm5rbmP+vpG/EcmADvuePe8BY9+D1atXcSLh6if/+Z//lTD5Z+Qp4Ior5kJZWekkhHgjJBQKRSyS3ImflZfrzXWXLUGSab/Fm4/RotbWdli+vILH6fH9pd6g6RbFQkHHIstVqyrh7bf3JPQnzAlnz553ODFQK2DgA8eVKPtuZt7XrLmab48ETUUmHc9lRLCIb8g3VOwpbMbPvbXAkmj2nH4EGW/7rekInzhxkt+QJUuWXOBYThTTMYqlfyfB0qVL4Ne//m/e1xGv3daExWKBU6dOc1MTk4CJS1P064IJyE984uZh4qcKSBCfb4hoUdrc3u4YSteazBlNkPG235pCe+ZMC1RULOMxfVNQJ4rpGsXSt6fcDP3c5/4S/vSnj0a9TkxfXWRYWyUyOVHb9PYOwB13VPNuw1RpDxNIBiQdpbTz5e33RcrK2pB9lzdBxtN+awpgW1sbv4Hz5s2f0JKXl0sUC6GX4QzxsnRsmd258/9xp33kGmMmElXxmjCXD8K8ye23V/FjpzpJiIIwMDiIV/jP6ShSzAqCjKf91pzpsf4Hi+pwBr+UyNV0j2LFrouFr40bH+RRqQMHmrhWSXZdK4WTYxBmzpwBjz++ib9PVXnJxUWKAyARwkO86ULGE2S09ltTe2DZAya50Dm/1PWYpnsUy1wXC8ek+xVW+NSnPskTq6dOnRkO/caSKN6YzYkJq4KXLVsGNTWPQ2lpqRGMSH0Vb7qLFLOGIONpv0XfA8tK0EFMlfaYrlEsc10ss3oX98ek3jPP1MKuXb+HN9/8D15HhQs5qKqFm2P68fX98TfqPSIRXnJy++3VcNddf8sdfexHT2UX4VQWKWYNQRK138YWJfb19cM111w9ZglEspiOUSyz+zEW5vFwdRJ8AA42PH3wwX5obW3j/gSS1bzeSIT58+dDZeWVvLJ30aKFnLj4u1NNjqksUswagiRqvzW6aoeLEtEGTkVo14SEAk/pBVEss10VZ3zUVrHnMmL1RhTLDLCQC6JYsQJsfq4v5hAbdzj/fL9YJcVXkzA01/BZjfHoRBrZm6FnxJMxG1GbYYIPF17AaFRvL1ZE9w5rLqvVZiyajT3tWPkbNgtBU25WTXWRYtYQJFH7LS6pE1uUGM/GN6HLQ3IaWTMEHvsiEjnHXIjN9yMd4FiRH45iXUhe1EwJhTjOZ/Gpn+ixaIn3SAw0B4PgDwR4N6bb7YaCwgKQ8NoaCso0sc6d0/0bgteGmdc4FThvak5lkWLWECRe+y3ej/EUJeJbHvN3OSEvL0d34Cdw8rj3PpFEGMtlxlvndjIQxjVyNZrysln8fcz8i0WHhkYyuzVT3WtunJRHb80AgqnppqJIMasIMrL9VpYkNlZRok4OvQW0sMBt3NC0+HXgdOirEKYHKMCTfxaCgjpKojAVQE2NZiR2NvYP+Ka0SDGrCBLbfkspZXpRYtuoRYno7OJMV1yYz//ijDRJk/hF4HNvmm5h+n4TGL5GKkPo+l/ThMUoWE9fP4RCuBg2uSDEm+4iRRNpf2LPpUSyKKWNkiSRYDCktLa08UXKEq+wAVxzoAZJRA7cJuHrEsZLhqNFk/9KNxhLzctY9ZKTIxQOQ0dnD7Sd7ebmqUkOI4TNgsEQ8fl8Po8n/3yRYpqQFRrEbL8NRAIn7BHH2TMtLW5ZUaxLliwm8SJXSJjCgjzIy8XMMOUO58grOj6fYPT7oC+ThUmGUb4f6wxjbDMVJEgHFFnGJfKhp/ccN6fMZ42MbOyy2WzR7u4elTLa0t5+cCidESw+TsgC8MWjGSPh7dtb/Tbb2mPHju+5+upVM5xOJxawXdSmju/9AYzG6AtGXwRegKeOGprE73Cb0Zxxizr65UNikpjkYJxDjCPSNDZJ9aRf4u/HwlhBPpJCkpr3qn/QB+f6Bw2NoXcr8mEYA8bnLgaDQe3dd99Tjx07jmubbfnB1u2RqqqqyYgOZDdBEFVGTdY/PPjE2rzcvBlzZs/SNC0qJ9IEfn8Ccpjfx6xukgiJjm2GcPXEWCLpYaAqip4lj/s1A0mWwBLzTMF40B+wk1iAFVXRw7AJNsDfEE+DDn+vbzTqGHSwS9Kk3H8hBALBEPT29fPrz8cmny8ENZ8/IkmSdvz4Cbmx8aDS09PdaJGljT/Y8vROY6X9tBbGZYkCZwQv4pYt9bYjpz78sKK8fPHq1atoOByZyLrWHGNN3uMN1iTcTk+MjHGccZwEcw2j7M21VMJrwDh5kESJDoC7IglHgwWFFieDeL6eoW1xMhiNpOhz9J0bAN+QnxMhlhhm2Qtqjb6+PvrRR43yqVMnw4yxZ9etXfGt6urqcDofxHrB2CELUFVXJ9dXV2sPbqr9vMVi+7+f/OSGiNvtVrHGaTIzuOnAqPweZ7BgNBNOT1yOeYQxviejmnBoRiJREx3brArQe90vLnNBU1bTaPTgwUPK0WPHob+vb6fD6finzc8+cQC3SeczCbPSxKrXnXTCQNofDoc6Dh8+VlKxvDzqdDhkDAFOZiJuspGKtMJoP90sNBx9fzLhMRJjVwyGxN8AD6AnMmNNPbM0x2KxUOzlOXjwiHLq9Kk2i6I+uW3rMztwm3U1Ncpur5evxg9ThOyRKuNBKQ9u+saSYCj0fGFh4a0rlpdjD4imaZo80SapbCVWtoKNcMKbmg4qBw8eQu2yoygv50mv99E2NKdwm6kwqUYiy6Tj/DPp7n/oqa8SCZ5etGhx3oqPVURzXC7+uLNkfnhU0/ABmsmNgKE/lPy0b5acTzYymfD0Yicc0Am3Wy0bt/xzzU7zufT6o7czA5l7NRMgdnZ55GvfWjzkH9paVFR064oVFeByusa5WBnaxPrzLMb9oBfD6bZYVKo/8viCzt/EuxFgkiSz0SJR8c6FK84nw8NMJjw7b04ldMLRz6yrqqLpWIhhWhPEhGGf8pnm/kee+ioA/BUvg2dsdK/dvKuUyXaHvVxWFHlMUhl+JmVMyvfk5437mX5GHwc+cgF7M7iGG0Oq9LJ2Cnm5uWCxWLOe8MwsFwmF4OChwxnnhE9bgiAuNfRX9eVH81TfgKSqFhaJ6M7+aGAuu6xGSTlAeMxkFaUykSSNaQCqRbVezZ+1Ps6HnGBvks1mvVoiRMVdEmcYMp/wYGiPtvZ2OHH8RJuqKF///hbvv8U64WmrIr3cCGICZ6DyCbRgZoITmEpkIuEJ30ay2x22PGduztPfyTAn/LIgyMSBzx1LYmsAqK6ulgCqkjpLeXlj0tcZn75bXo6tL+NHNghcTYY54WPhMifIdEPmEr6iooJVZaATLiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAmYL/D95iE7GVJVcjAAAAAElFTkSuQmCC"},{kind:"Iron6",name:"6\uBC88 \uC544\uC774\uC5B8",speed:49.08,launch:15,rpm:5800,length:.955,plane:55.5,back:129,carry:143,total:160,ladies:127,icon:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAACMCAYAAAA5kebkAAAlX0lEQVR4nO19CXQc1Znuf6uqd3VrlyV5N14l9uANs9jDOoRkWF4rh+ElQICYHF4gYAwkOEiChCWEJSYZjw3EQJLHRJoMJCYkMAOWh+Ql4LHDYkm28SZb+760eq2q+85/q0tqt7pbaqm71W3fj9PIXV1ddbvq/+6/3yIQByilIiFE2fLSrx9duXpVtSQS5cDBQ2Jraxu1WK1Elv2tWQZl8Te+8XU3pQCEEBrP8Tk40g1CPDtXVVUxgT9w9OhLra2tLlGUhIKCfCqKIpH9fsVitpUOBYw3AhBaW1sb17E5ONIRcQlxdXW1WlNTI77wxKa2nq7uHUQQSG5OtpKTkw2yogDF/9TAPbhvfb2Taw+OjMekZ/nWzu5tHe0dqkEyCIUFBQBARJ/Xq5pN1vO2vPTG2upqwsiU2OFycKQ5QSoqKhRKqfC9++6sa2/v2CuIopCfn6dk2aygKLJqMBgEFdRvJWe4HByZoUEI/q+9q+Png0MuMJtMkJ+fB4pCRY/XQwVB+MoLL/3fGUEysX05OE4ngqgo+Hv+8n5tS3NzmyCKYn5+HjUaDEQOBFSr1ZZlALoed6ytnbwZx8Ex3ZiU8GL4tq6uTvzVr3413NfX94aqUnA47Epefi6oqkoCgQCqmFu2b99udjpB1TUOB0emYdKz+9q1a1Hw4eix5pebm1s8oiiKhQX5aF4JPp9XsdqyFnhk8w1Ipp07d3JnneP0IgghWpTqh4/e19jZ2bkTiEByc3NVh8MOKoZ8KQUV1Dtw17o6jUwcHJmGRPgHpK2j7bme7h5qMEikoCAfbSrR6/Xg+4u3vFKzrLqaUIx8JeBcHBwpxZSENhilgne++8autrb2BlGUSF5urmoxm1GLKGaTRVIV/31YpVJby/0QjszDlGd1dNZ3wS65v693u9frJ1k2m4paRFYU0evzUkEUr/uXf3m9qKJCi3wlZtgcHBlCkLVr17Jcx8GGA788fuJEN4Z8sT7LaDBiyFex2bIKwCR9HeuzkEyJGTYHR4YQJFixKzz7bHVnV1fXW4qikpxsh5KT4wBFUQS/30+pqt5WWVkpIZkSM2wOjtQgUY4zkoScOHH0+bb2dlkQRLGgkNVnCf6Aj5pMlrLC2UsvJYQAr8/iOO0IgiFfNLOqH9nY2NXZ+SE667k5OYrdbgNFVqgkSYSoyv1BInFwZAwSFnqtq6vDY9Gu7q6XBwYGwGw2AVb5qqoqeDweKhmM637+0hvL9GLHRJ2XgyOZSJigrlu3jjnrb3606z9ONDcfEUUJnXXVYjETVZEVi8VqIUDvCCETB0faI5GCypz1Xa+95u3u7nrN6/WDzWqlebm5WsjX6wFK6E3PPPO6bd06LfKVwHNzcCQFiZ7JWUlJ46f7tja3tLiwV0RvyQ0E/IrVaiux5BqcWksur/LlSH8kVEgx5ItRqs2bn+zo7e1hLbk5wZZcJVifRVTlbty3vp477Bzpj6TN4q3tXRFbck1my/m8JZfjtCUIb8nlOJWQLA3CW3I5TgkkiyC8JZfjlEBShJO35HKcKkja7M1bcjlOBSSNILwll+NUQCrsf96Sy5GxSKpQ8pZcjkxH0mdt3pLLkclIOkF4Sy5HJiPpBOEtuRyZjFQ5xrwllyMjkRKC8JZcjkxFykKrvCWXIxORMkHkLbkcmYhUCiJvyeXIOKR6puYtuRwZhZQKIW/J5cg0TNsszVtyOTIBKScIb8nlyCRMlwbhLbkcGYHpIghvyeXICEyL8PGWXI5MwbTNzrwllyMTMG0E4S25HJmAdLDveUsuR9piWoWOt+RypDuk6R6A3pL7z33rsSX3J1k2m1JQkC+cONEc2pL7SEUFdGHkK9iAxZHRoMTprBDKysr0SY+Z0NXV1Xhv0+r+TjtB9JbcBx6o+mVx6cyHFy1ckI/1WR3tnRjyle12R4ELhrAl99m6up04Xnm6x8wxNTJglURtLWRE92hamC2UUpEQorz8+r+/tHLF8jsoVeT6+kapq7sHcyLE5/M0dDZ/cW5VVZXCNUimkaF6TIDlllvuzaGSsFg0GsoNgnSWwSguF4hwGAK96198cbNf2ys97vO0a5Dwltw5c2bfWlpSzFpyu7p7sSVXDWnJ/QAjX+i7TPeAOeiENEMoGSRRPNsgiucZTcZyu91eUFBQAPkFBWCQRPj88/qLBgfoTgDymrOmRqytSA8NkxYECbbkCoSQxl/X7Phw9qxZ64ItuaLLNUwliyQQrwdbct+f7rGenqBTJ0NhIeTl5YLD7gCbzQJms5kaDAZVEAg1SAba0dEhdHZ2fq+mpuaN+vp6Gc+ZDlokLQgS0kUoB1ty12VlWVlL7uDgUHhLbmOQTDw3kgSgP1hRkRwyiIJAVaoSWVYErJjw+/0iRjEDkgxLlixW2to6luz6276NP3/usR/V1JSLFWmgRdKGIHpL7tpbb/2PmTNnHTmzvGwBtuS2trUJAX9AttlyLK6hQUwcbgiSiRMkMSBOp5MRorq6WvfxkkIGCD0pISMvWZbxGMKCBfPonj1776989qUtTqezD7BQdZp9zrRw0sOd9S2v/PrRVStXV0siUQ4c/EJsaW2jFouVBGR/m7tPWbRx49fdlI6sucURJyorK3GCERrKy2ltmD93332VeX0u1xlEEs+cLBlQK4QCSTAecB+/z6f81/t1Ym9/7xNbnv/hI+ngb6YbQVie4557vjfjii9fc2jB/Lm2rq4u2FffiNsVq80mDrs9t/2fO256taaGihUVZNpVcCZqidBcQ+XWrdbOfcfPVahyBQVyldViXupwOHKTSYZIwOOYjEbauP8A/fjj3bLVlnX2jx9/8GBVFRA08eB0N7FCW3IrKio6vrR65Y4zzph/U05OtpyTky319vaFtuS+yltyx9cSDeXlBGqxZaBCqa2tHZlM7nnoqTkBz9BlClUv6d7f/A/2bPuc0tKZkF+QB4UF+ZCVlRWXmZQIMA0SCJCFCxeox4+fMLa0NH+fEHJLTU3NtFZ7pBVBIrTkfq2osIC15Pb29p/UkvvtO0ldOqjgdNQS4fkHNF3v2VC10uf3XQFAriSq/9ySmaXWkuJipiVyc3OozWZTBEEgsiwLiqKMONA0TEMkmhihwHMZjUb0RdS2jo6vbfjBk5srKir2VFZSYbq0SNoRRG/JJYTUvfHv7+wtLp5xQbAlV3R73Jg4lHw+L7bk1sHpDkqJs6JWACcA+hKhWuLBB5+aNeRzrVAV5dq773t0lc1mXXbGwoVMSxTk54PdnqWYzSaqKKqApPD7/SOyoJPCYDCgwIIoCiOEwI9UVQG/PwB+v5bTE4TETPJ4Dp/PT85YsEBtaWkzHT5y5FlCyNqGhoppcwXSygcJd9af37L91gtXrd5us5iVw0eOiseaTlCT2QRUVYd9Kl343Tv/ueM0q88ilZWVeM+ESFri3gceO9/j9VwqCsLVkiStKJxRZEftO2NGETak0exsh0LIqJbQiTAq/JrGsFqtTOg7Ojrg2LEmaG1th6GhIfaZzWaDkpIZMH/+PCgpKQFKVXC7PQkjiaZFDNDa2qbsrPtvUZSktc8/+cgup7NGRFMRUox0JQipqqoiDQ1d1pu+ccMXy5YtLe7u6aH7Pq8nqqoqWXaH6HINVd59582Pbd36P4ZvfetLY+qzThXSaHmJWqGsrB4d7JN+58MPP5HfN+y6iAK9ThKFlTabfVnRjCKYUVTETCdcUslkMuHq+YKsKEiKke+Gm0iqqo5ojL17/w5/+MOf4NNPP4fe3l4WhsWuT4QgEBBFEc0yOOecs+H6678K5557NgwPuzUfMQGmFx7HIEnqh3/+f8Khw4f3lJ0xY01vb2+guroKY5cpva9pSZBQvPxa7dOrVq18kKqK3Lj/gNTW3qFabTYh4PMd+WS3a+m2besDcIqGYSP6Eg9ULfEHlCuoKq8zmUwXZWfn5JeWloxoCYfDoQgCIYqsICnGaIlIQOKg1ujv74d//deX4f33dwK2PZvNZpAkKcznQC0DjDQej5fN9k7nDfDNb97CjoNEmypJcMx43v7+fqWu7kPR43bfuvnZqmAJSmq1CEnXWbP23XdzA7JMTxxuWXbumWd9UFpaYuzs7CIHvziEg1YsVpvo83ruKsqd8Ru3OCTBkMAunNVqo27DMDm4e/dApEK5TAvDjmgJqq4TBOFKi8W6uLikWCwqKoT8vDzUEri+sUpVOq6WiATcH82mpqYmqKz8IRw+fASysx1AiMCEPZKTrh8bzSrcp6+vH7785X+Ehx/ewIiVCLCwr8mk/u1vH5F9+xoOXn7JeWdjCUqqtUhaEUT3J2pqarLBmLtbEEmhIitoVuRJksSMXJy58OIJLARJVUJgCLeT4EWjlKo2m03wDrv/9/+6/sp30jXSNZKsa2igoc414jsbKsv8srKCUHqdQZIuys7RtASaTbg8kj0rSxYliSgK+hIqmp0TJkWowAeFENrbO+CBBx6Gjo5ODPGyazxREAIgihL09PTA7bffCnfe+U0sD2KO/VSBptzg4CDTIoNDg5u0EpTU3s+0Iggi2FpLa95696OsLMdyj8eNawShYz5GAPRZLHxGzM7JhYG+vs0V1195786dO6V169bJ6awlNj79sn2g5fAKVVavlgzipUaD8fzi4hKxsDAfZsyYgaaTarVaWUGnLMtEd7BjhVujfYY+BGqH4CTDrteGDQ9hNS04HI64yKFDO41WMvLCC8/A0qVLwOOZuuOOxLdYzPSTTz6DPXv29s2YO39R1f139GmnS40WSbswr3ZvifqbN9/dRym9QFVVvGOGSDcbG9XDbyiaX16PW6RAL8RZeqqPdYu0cB0GEMoxCRcB9fWFJDwC3dBQTsOTdaglZFVeSahwrbujacWMwqJZhYWFzJfIzcXcRLaCdjg+pk5/4TXAbehMh4xvjBmE+6Hg62HY0O1er48JL37Hbs+CN9/8PXzyyedoqkUlBwlORGwhjRBtNToGnO0F8Hq97HibNj0MiQCe0+8PkIVnLFCOHTue19nctIEQopWghNWLnTYEqaurCwoePYCrvgfNrmi7j/kMHdlAwE9EUVy29NzVMwkhJ5Aok/VHokTD4p69tm79vfXA8U/PVfxwJaXKFUajcWVxbgkumAeFhQVo96s2m1XFH9TfPyi0tLSNZK2130iZrR9uTqHNPzg4yP6t80QvAESB1baPDhejUahFUPiQKG+99XvIyrIxQkWCIAjg8yGpvMzksdmsMWZ7C8700NraCtjrwdY3m6LDjsdFk3nx4oXqxx/vfmDjpqdfdzqdB1OVPEw7gnR1dbG7KVDpM1lmDl9cepoVbSkqmiQ26iPLAOBEtNl+Iofb+PTTWVazmUAvgNfiIWaPhRoMsp2YrWV+v58IqkBUQRFVFbObgt1gMJUzMaSUoIBiZMjv9839tOHjy0RJnG212tiB8QlbhFAFw6h9fb0kEJCxnIP9Vt38CflNbJseVQoVeBT23Nw89vfk7QILxerEQTll4VODgR0Hl1f67W/fgv7+QfbvSAQRgiSaO3cOXHLJRcxH2bXrw5iRJywJOnDgIMycWco02FQJMt0lKGlHEKfTye6yRIRORWEMmcwYVVGUBEUeXg0A7xUWotkTf7DgvsrKXJtsOUDcJJsaVWpRLARMhCjEKEEAe3pAoQL1CkT0SBJBX8mhKLIxIMts1kWzo6SkFLJzssGexYiBz0JRiECIHJAFs9ks4qw76k9oMzxuQwKFm05aVlscsz2arR/ZHKLBR00AfPTR7jHECj2m1+uFxYsXw1NPPQZ5eXlgMEjw5JM/gbfe2sFIFRrSxb84Njx2Y+NBuPzyf4gaAcukEpS0I4huvvT3Dxy25lqHJUnKkWU5pp0VWYso+PfS0FUc40VpVpbPLdNvAiF+hWqzuyRKsgjSwCMP3bV7zx6QfrvjJ4uGhlwrFEW5VhCEC4wmY0FhQaFxwfy5UFxcTDBkirkCoCCgkgm/5pGECLPTemIuFCiQ0UyhOIUN2tra4IsvDrMoVjRBlmUZbr75a1BcPIOZdxhFW7v2YmaWofmEkwB+VfODkCyan4IaJ3j9IVklKHhbAaoScvyY54Y0BM7g27Ztk3KK5n1kNlvO83o9aJtPWKWi845PzlVVtdfv8iy5+eavdsdZkqKXdOBSNGPIdde9m5Yo/sDVRBL+0WCQlhfkF+ZhD30xc7BzwG63jzjK+oOB4kU8whXP8ZFkGMr9y1/+Cps2VbEEYbimYWaNPwDFxUWwdeuL4HK5WSg4aPLCK6+8xjLspaWlzKzC31tUVAA5OTmwYME8lmGfKpFjlqDs/G9REIXLXnj6Bx8kuwQlHTUI1NbWCuvXrw/85s33DomieF68ZSPIBFmWVbPZnCtaYCkA/BmPGd4pF6ukI7hGE8OGymeK3D29F6kCuU4QhJUOu31xYWERizjl5eUwBxtnZbSUgpWwIWbT5PsjwhHJlIoU6o61P2oFNN9OnGiGQECOOT5BEODpp59jIeDh4WG2v8lkZIlFnAhWrVoOX/nKlwFXw3S73SAIaGJpGfZEQyct1n/NmzcXDhw48CAAfABYz59EpCVBdJ+BEtgftLlx+o/3MKrBYJS8Pu/5SJBIfkhoSUewx10JL+lQFf863+DQRXmFBfklpaWMFNms8C8b21OJHoLF8KkurOGCqVXDRhbuyOFrzGCP/UGaSTP6gR6tcrlcY6JYaALh47ZDo1g4LpdrmB3/s88+Zz5FZBNPm63b2zugqekEI5QeXkZtg+fDY7/44hb43e/ehvXrb4eLL74IBgb62W9NVOFiJOCx0UdTFLkdUoC0JIgOopJjWFodDMLE912UeM2OXwcAm4PRsZOSdUHzSQ0v6fj2vY9cabFYFs+ePUfEaAyGYlFLWK0WlqzDiJMsyyPXTq9XGi/3oDnEo9sxPItCr+cYRrcPsePo++vOu56/CD227iiHh3PxPQpS+DGQFEVFRay4EC3saOaZHpUyGAwjuZZQouHEhdEwjGw9+ujjcNddd8JNN1Uw8iQTOFkOu9nYj+L7kMUlTh+C6KFeA0AjmkosQxYnUJD9fjbjLv/pT3/pAIBhbY3fk5N1eknHsN93UWFh4UhJB5oNVotFbjrRTHBJmra2NhaG1WftyeQedOjCimZZqJOsb8dcAzr3um+gHy87O3tEYHXgcdEH0NzJkwmCx44E3K5Hw8LHGnYNIdZnOCHgsfB3/OxnW5j5deON1yes1CSymeUnHjTnCBzXk7BwuhHE6XQyyaBUPez3+9yCIGQpihJ3JEuWA6rNaites2Ze6QUXLN3/1FNbs4+0HsPs/NWSKF0qCML5c+eUipioKx4p6UAtAaxfwuv1Si3NzcEZmEwp94B2e7iwhc7QEzG9IoVtEdEc4miFg7hd12hThRrUYEjSLVtegkWLFkJZ2bKElJpEIwj6Q5JkOAwpQFoSBJ1ydDteffXVQVtO6XGDyVCGBJlE1I24XC5hx//sffj2b2+0Nnc0ryksKCzFkg6MOOGMnJPjCCnpUNGXYHdVL+tYs2Z10ASCKeUeom0PN8mSDc0UVJm2i6U9wr8TquHCgcdAjYSk+MUvXodnnvlRwltyg+egbreHuN0eF0jQhNtry+pPPw0SBLntttu8v3nr3TZRFMviiWTps3ZTUxM5ePAQzJo165YLL1zNyh8cDoeaZbOqWP6LixEoiiLKsi/izD0qTGlXDDyutokW3dJL1OMRYF/QT8LvoTkVq2weCwv37v0Eli+/gEW+EqlFdA3iD/g9dqOjl22sqqJQXQ2nHUH0xeEoJRjJuiyeSJZWP+SHw4ePwplnlsPKlSsU5uxTJIUseH2alkCMF4pNRDY4emXtaK/3RPaPlK+IFhiIFN1CkwrbY4eGXCxkOrF+ERVWrLgAZs+eBe3t7bB7954xJmfoedF8+/Of/wqrVq1IWCZdhyiK6tDQkKjIyn5rjnuY1dgleYXNtCWIDoHC/nhqA3Xt0damRQGXLVuGAiTqJkW8uYnQytmTxhVhZoxWWYtCE+4P4HYtt6AJaqzolhatoiyMGmriRAsMRIpuaf6QFnLGmX68S4DnHh4eZp2CN954HetJx+rf9957n4V3MUIWTlitbVfCHAWLkqHZlWgwbU6oGyOQwTA9nJYEGSlaFIT6YBn2hC6GLjTHjh1jCSVc4xe1yWRUPQoWLlwXLpSRcgyxKmtR2EPDtpOJbuG/sV9jbBTr5MDARKJb6Hu9/faf4MiRYxFLTfRrmJubA1dffWUwXCywc1922TqoqfktdHf3RAwwoN/W1dXDrg9GA8dLRsYDtCIGBgdBVegn+s9M9hK0aUuQ+nrN+VL99LBf8LtEUbSNF8nStUdnZxfL5paXlzETYTI3SBd4XLggPEoUnmOIFt3SZ3IUQhTu8HButKLEZEa39HqunBwcjxpzps7JycGGJUZw/B7+xdwH5lEwiahVD5zcoagXOaIZhz5fop53FLwfrEIaCLRCipC2BKmqqqLV1dVgHBzu8xmtboMksVDvRL57/PhxKCkpZo1Hk+1J0CMzF164akwFbawcw0RNr1hFicmMbiE5cIwo5OOtQkIifCZJIsuyx+pVRzJpJq1m1iVCgegOumtoCCyCYV8qciCItH1ybDDUK/z9xN+HKaWHJcmA29TxBBpnLuxJWLZs6ZQjKPh9vQcDZ3T9he91vyL8hbNs+AuFPdK+OEujMIW/EhUY0MteQl/ab5GY+RmawQ8H+iqDg4OsCgAnA/234/Qda9LR74OuARMV7UV58Hi8xOv1eESRtOG2siSHeNNagwTBSkJq3noPuwtXjxfJwhuOq3Ng+ygWtSWiYSfRVamhiFVkGC3qFY54W24xVzHIHG57REf75GV3BuCdd/4Ey5YtYf9GYuExMAASzQTE86LZiBXDaN4mArrpxrLoHq/fYbYzE6s6ySHetCeI3n5Lqbp/PG2g275481avXslmPT26MxUkooI2shBjfsEfMXQbHt3SnfREttwi0IlGhzpa0aIgCPD2239kqyguXryQvd+x4x3o7OwGq9Uc0TzE86LvgaUyCe4JoV6vFx9F1ur3G/xsroTkI60JMtH2W905x2UyTSYzzJ49OyHaI3SZoalU0GIpOIY9Ty5WBBZI0IRIs9WjR7eS03KLlbr/9m+1YDJpwjz2mkrQ19cH27e/DmvXXgIDA4NsUTl0ziORA8+JUaslSxazejLcP1GhXlzmCa+XLMttz2/e4HE4BgVIwbpnaU2Qibbf6qq9ubkFFi48g8Xr8WJOhSC6wGNjUajNPZkKWhQoLH4Mz1PMnGljgqQLW+pabjGyRODyy9fBjh1/iGpGqsGxY+/Itm2vsPNgDkUUT47ehZNqzZpVk44eRgOa12gaEoDP8f0U1hk4dQgykfZbfVZsaWllMzsSJFGxdzwGFt6hwzrRHEOk6BYOJVI/SLzRrUS03OrjRK2G61fhYgx//OO7wWV/lKgtumazmf1WFPxI5MBrhJ2H55xzFpx33rkJXdBaH0cw2dqH/6uvr+cE0YsWt23bNmyl845KkuE8JEikokUM7WIvNNq/ifA99GgMhosTUUEbL6KNP9L2eKNe+v5oht5yy82sfASjf1iuHmuhh2jQM/1Ikltv/TozAzUTN5GPRfAR9LUkQlIW4k3rMG94+y0AwfZbRprwaEtPTy/rlMNS62hJs8kiWjg3tIko9BVazhJvWUsoJnpsPcMd6YXaLPyF2kBfxR21wbx58+D739/I8ht6jiQekOA40Pe6445b4UtfOi/obyW6SDFAvB6vSgSJhXhThbTWIBNpv8Ub0dzczLr+EhXanQgizdrRCJFOLbfhAYPgwmxwzTVXwe9+9wd2/XAhh2gl+jp0cuKYMFdy++23wU03fY2NJZHNUsFJkLrdbmF42DVkNUqHcHttjRMrspOOtCdIrPZbJAxqDgw7YsY7Gb3QONOGC3G8uYd0armNFDBAkt1wwz/BxRevYY8/qK9vZNlyk8k0JiejEwdD1D6fl5mguGD1VVddwcLTyZic0GpAE0tRlb4sh6D1CqcIaU+QaO23uo+A6zthxGfu3LkJWeoyFCgI+/cfOMn+nmruYbpbbqMFDPA3zpo1C55//sfw3nv/Bf/5nx/AkSNHmUbQs/u61kCHfc6cWYxQ1157DVseCH2YZC3WgCFenAjlgHqkurralYoy94whSLT2W3zgJM7Mx4+fYD0fSBKcjRNFEAEFXlVZ1erJVbWaqYIrDYbPrKO5B7ZA/ciiCHrLbagA69vRh9L3DX4SohFGx8OezKn7IiEbdTMpvCVAf8hNPOYhagCcdLCv/JprroampuPs1dXVzTQaEhqTi0ikefPmMBKjVksmOfTxsuAHoVqTVAqR9gSJ3H4rU0kSSWur5q8tWrRopIU0EjR5iC/ooQQFHht/omXTmRDr78Md61CRH7HnyZhZO6oQR9gWJa4Vo94p3sXnNDMR1xPG3zx//jwW+NB/v55sxHAwTkZYfkKCNV6J640aNf1CNw7haimqWp+qMveMIUjk9lsBn87KQrtYdGe325hNHE4QfIv74bq42dnaAs2T0S8R7300iQgucBaphCQZ8AcCoGLNU6KPHyS6IgdGCtb1ZxVqpha+IjeTTeGkTPbx2Fq+RTsX+h9a+6621E+qQrwZQ5DQ9ltcchJtUqxLwmgMljVESqpp5MAnKBmhID8nWPKQmutqs1ogddCeGZhsENR4Cao0jgbW904pDA66YGDQdVKZu2fYnbKVTDKOIDoEqu7XwrzAHEgM6+IKJZGccz1xVVSQx/5qpQ+pGSczsFI0x6XuN8GI5kjYMUd65TUTDrPvPX0D4PMFRmrLcCWT4WE3GXYPD0lUOpaKlUwyKlEYGslSVagXBZG4XMMS9nyUlUXv+cCLj5oDNUg0cmgrk0d5TWG8ZCRalPxXqkFpYl6jj5UWwOf3Q0dnD7S2YzBAI4d2Lm0fVVVJIBCQLRbLANuAZe4pQkZoEL391hPwHLX6ra1NTc25ubm55pKSErZQdKQ8RUF+NmQ7tJ4EEZ3IsGNOzCeIfR/Y/WNJhhifj3eGcfaZDhKkApIogqwo0NPbz8wp9NlCJzs9jG82m+Xu7h6DSmlzX1+uO5UhXjZOyACwNXQpJf5t21o6/PTylpaWnatWrTCbTEbq9frGtKmzYjyPF9webb2rMQguzhwrNImfac/1iO6MGw2xLx8Sk4T1rYcdYgKRpvFJGqtzb0IkHec0JIEk1e/VwJAL+geGghpjdMFrXWsYjXhvvcpf//o3w6FDR8BgNDz3s83rA06nM/FLpWQ6QRCVVVXi+urqwF33PHJ9UVHRjLlzZit+f0CMpgnc7ijk0D+fwBL9UcPGQbHWSiqiSQ8FgyRpIdCIH1MQRAGMUZYV0oEmIhtGFAGWDBIII3mXyL8hkgYd+VzbKeYYNNApaVLmv2BHo9cHvX0D7PqzsYVUSmvLBrGJSzly5KhYX98o9fR01xtFYcPPnnv83eCzJlO6il+GEISSqiqiOBw1lgPH/n77zJkl1G63E2+MxOB4ziTBuxljl1gzr/41tKOjRnUwiubD54TEGsUEpnfMt8T4NtNSUQWcMvIgiaIdAL+KJIwFIwotTgaRSvOD2hYng1gkRVO3r38QXMNuRgSdGKMakKA5Rfv6+tTPPqsXm5qOYdfgk+vWnPNERUWFfyoPYj3lCeKsqcXJR7l3Y8NXHXbHgvnz5wVUSg3jrcoRC5PIHUZEzNMHnzsYY4fYn48TLNCTk5HC3PrYFCqDH5+nGAPDbk/MzyHGOJl2EDQtFWWPkaoAzKPo5pTONa3fxIAEkj//fJ/0xaEj4kBf37tWm/WBZ598ZN/Pn8dqihqxujp5T5HKeILUak46oSDs9Qf8nQcPHioqP7NMtlmtIsbIcZ9UVPAmA4lIK8T66VrGf7zvx96BTsA/ibpAA2OxlsgMNfX00hyj0ajiY6MbGw9KTcebWo2SYdOWzT/ajvtcWlkp7aquVpL5iLXxkDlSRSneaXrvxseWeH2+nxYUFFx11pllWA6haAtQT66LMFOJlamgYU54Q0Oj1Ni4H7XL9sJs+6bq6oda9SVFp8OkCkeGSQdFx4Fd4bu/++h3iACPL1q0OPuss8tle1YWPrQzrh8uK4owiW48LA6Lf+QJWkAtkwmvjnXCAZ1wi8m44bkfV76L+1RWVkr4jEhIE6Tv1YyC0Nnl/oefWDzsHt5cWFh41VlnlUOWLSvmcpqjQJtYZf0SkdZ3ivIVPTys4sMqT67AjfE1AlQQRG2NmonyipW9qyQeHqYz4emoOTXGCb909VnMCXfW1Ig1Tic+KzJlScBTkiA6gvYpm2nuvv/R7wDAdWxpUu1Z5NGh31WViharpUyUJHFcUgX9THzOeV5uXnb4mrSxzqUlLfNZbwbTcONIlVbWrkK2A5+vbsp4wlO9nsrng8b9B9AJh1AnHPdJ9qOcT0uCIKYa+nN+66Fsg2tQMBiMNBDQnP1YoFkW0SCTMgD/uMkqVRWJIChUAcxxmZYDUINWuD/+vItdpmazablACEbqYmQY0p/wENQerW1tcPTI0VaDJP3gxeeqfxHqhKesivR0I4gOnIEms05rOjiBiUQ6Ep6wfQSLxWrOtjnsjz+TZk74aUGQyYOOdjxNZG8AqKioEACccZ2lrCz+NZwaGhpoWVlZXKTPBIGrTDMnfDyc5gQ51ZC+hC8vL6fONHTCOTg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODggXfD/AVpj+dBtloIuAAAAAElFTkSuQmCC"},{kind:"Iron7",name:"7\uBC88 \uC544\uC774\uC5B8",speed:46.98,launch:17,rpm:6600,length:.94,plane:57,back:128,carry:135,total:150,ladies:119,icon:"data:image/png;base64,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"},{kind:"Iron8",name:"8\uBC88 \uC544\uC774\uC5B8",speed:44.93,launch:19.5,rpm:7400,length:.925,plane:58.5,back:126,carry:127,total:140,ladies:112,icon:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAACMCAYAAAA5kebkAAAlTklEQVR4nO19CXQc1Znuf29V761dsi3J8iKvkjCbA7IhCXYCYR4GAslI85I3DOQEwgwMCcEQEiBIDQE/JmMSM4fwAiTGnhAOEicw4YSMeQ9sY8ISYlZL8oJXbda+91pV953/VpfcanW3Fne3uqX75XSEq6urblf/3/33ewlMAYwxiRCiPvXM8w9Wrl/nkiWiHjr8udTW1s5sdjtRFH+b06Su/Kd/usHNGAAhhE3l+gICqQY6lZNra2u5wB86fvyZtra2YUmSaX5+HpMkiSh+v2qzOoqGAuZvAhBWX18/pWsLCKQipiTELpdLq6urk3756APtPV3drxJKSU52lpqdnQWKqgLD/2mB7+O5DQ1VQnsIpD2mPcu3dXY/3XG6QzPJJlqQnw8ARPJ5vZrVYr/gqWde2OByEU6m+A5XQCDFCVJdXa0yxuhPfnjLntOnOz6kkkTz8nJVp8MOqqpoJpOJaqB9LzHDFRBIDw1C8P9Od3U8OTg0DFaLBfLyckFVmeTxehil9JpfPvP7+UEy8XMFBOYSQTQU/P1/eaO+taWlnUqSlJeXy8wmE1ECAc1udzhNwG7FE+vrp2/GCQjMNKYlvBi+3bNnj/S73/1upK+v7wVNY5CZmaHm5uWApmkkEAigirlx+/bt1qoq0AyNIyCQbpj27L5hwwYUfDh+ouXZlpZWjyRJUkF+HppX1OfzqnaHs9SjWL+BZNq9e7dw1gXmFkEI0aNUP3vwh02dnZ27gVCSk5OjZWZmgIYhX8ZAA+1mPHXPHp1MAgLphnj4B6S9o/3xnu4eZjLJJD8/D20qyev14L+/9NRv6spcLsIw8hWHewkIJBVnJbTBKBW8ducLe9vbTzdKkkxyc3I0m9WKWkS1Wmyypvp/iFUq9fXCDxFIP5z1rI7O+l7Yq/T39W73ev3E6XBoqEUUVZW8Pi+jknTdr361c151tR75is+wBQTShCAbNmzguY7DjYf+81RzczeGfLE+y2wyY8hXdTic+WCRb8D6LCRTfIYtIJAmBAlW7NKtW12dXV1dr6iqRrKzMtXs7ExQVZX6/X7GNO07NTU1MpIpPsMWEEgO4uU4I0lIc/PxX7SfPq1QKkn5Bbw+i/oDPmax2MoLSlZfRggBUZ8lMOcIgiFfNLNc99/T1NXZuQ+d9ZzsbDUjwwGqojJZlgnR1LuCRBIQSBvELfS6Z88evBbr6u56dmBgAKxWC2CVr6Zp1OPxMNlk3vjkMy+UGcWO8bqvgEAiETdB3bhxI3fWX35/7x+aW1qOSZKMzrpms1mJpiqqzWa3EWA3h5BJQCDlEU9B5c763h07vN3dXTu8Xj847HaWm5Ojh3y9HmCEfevnP9/p2LhRj3zF8d4CAglBvGdyXlLS9MmBX7e0tg5jr4jRkhsI+FW73VFoyzFV6S25ospXIPURVyHFkC9GqZ54YktHb28Pb8nNDrbkqsH6LKKpt+O5DQ3CYRdIfSRsFm873RWxJdditV0oWnIF5ixBREuuwGxCojSIaMkVmBVIFEFES67ArEBChFO05ArMFiRs9hYtuQKzAQkjiGjJFZgNSIb9L1pyBdIWCRVK0ZIrkO5I+KwtWnIF0hkJJ4hoyRVIZyScIKIlVyCdkSzHWLTkCqQlkkIQ0ZIrkK5IWmhVtOQKpCOSJoiiJVcgHZFMQRQtuQJph2TP1KIlVyCtkFQhFC25AumGGZulRUuuQDog6QQRLbkC6YSZ0iCiJVcAQWpqaihaCvgXUhDyDN2XJw5vuOGG+sULSx5dvXpVIbbktrWd5vVZGRmZTm14CFtyHwo666IEZXaQgTQ2VpDy8gbS2NjI6uvrVZfLFepr4mSYUr7njM3Ou3fvljdu3Kj8Zmf91srKyrs0TVGaDh6WOzo6sWed+n3eYzbZX3HTTTf5sAQl1R6cwNTJEH4Sao7Xdr9XZLfYK4lsan3y32veTTWSzBhB0A/BEpQHHvpF2RcvXbe/pKTI2tHRCY1NhwghBKt8JfeI+3/ddsu3fm+QaabGKnD2ZKiqq5Pyd39S5FN9ZRqwi81m04UWi2W13W5fnJGZae/q7PICwPnZdvUIQC1gkAbmsIk12pJbXV3dtPOF/9pdsmjhVTk5OWpmZoY00D8Q2pL7gmjJTSszCSKS4f3G1fb8zMXZOTn2vLw8wNB+htMJdrsNTLLJ/8abu62trS33uX6+5ca6uoqUiV7OqAMcJIj22C//z1fWV677v7m52exUcws98vkxMJtMjEpU1VRy3r98t7oJfRYk1UyOd46BTF8zWFfb7baIZDCbzZosy9wHxRVuFEUhZrMJjhz5nP3l3fcDNoft0q0P/2R/TQ2jqaBFZkyDIIwo1QayYe+SPyxpLCjILw+25NKAn2fW5eGhQWzJvUVk1hMOUlVVR+OpGcxhZFBVFQlB8TV6U0LA5/PDstJSrbW13XL02LGthJANjY3VKRG9nPFBGP7Fr3/z+80XV677d5NMlcOfH5Wbm1uY1WbD3vUe5gtU3HbbDV2MjTZgCcSRFFAFUF9drcZTM6iqyv+OuZkebBkHNKdRi7S1tau797wlSbK84Rdb7t9bVVUn1dePHdecI4iR57j77tqCL1/+lYYVy0vzunt6oOFAE9GYpmRkZMrDI0N33/bdb28VznriSPHYY89mnGo7sdGvBC4EgDVWq60sEWSIBiSJSZa1fW+/Qz8/enR/+bL5l/b29gZcrlqcFtmcJQiCMSZh5OrZnS89U3nxRTczpioNDU1yV3cPhnyJz+dp7Gw5cn5tba0qNEj8SFGzbVtmx8muDSygXSfJ0hW5ObkLi4qLABfVSCQZohFElmXo7+9X9+zZJ3nc7pue2Fq7AzVZuHabMz5IpJbcRYtKbioqXMBbcru6e7ElVwtpyX0z6NiLxOEUScFNlfqxpOg60X1FXk7ewqKiQlgwfx5WM2gOh13jNaMxfAYSB0KMGywhoCgK5OXlkeLiQnbgQONP6urqXmhoaFAA0MqYmYkxJQgSbMnFvEjT83Wv7itZuHBjsCVXGh4eYbJNpsTrwZbcN2Z6rLOTFA4NOzuRCF6vL+FkiAa8Fy7ksWrVSrW9vWPV3vcO3PPk4w89gmHf6uqZqaZICRMLYfgXv/zVb7+9rnLd806nXT1x4pR09NhxZjZbgFLqVRR17e23fKvJSDLO9JjTyXzKQfMpCik0TX+UySRDNOBYbDYr+/jjT2H//g/75i9euqL2rpv7+MhmwLxOCQ0S2pK74aab/lBcvPDYORXlpdiS29beTgP+gOJwZNuGhwYxcbg52JI7lwlCqqqqaHl5OXG5XMr0NIWXTkZLMAwdRhpAgshEKQW/P0CWLyvFCTK3s+XkZkLI/dy0noGavJmfMiI460/95vkH11Wud8kSUQ8dPiK1trUzm81OAoq/3d2nrrjnnhvcczDkO4YUxsFt27ZZmo51Xamq6nWy4WgXFcL8KWoKFMxIoJRGPN9ocEsE8LoWs5k1HTzE/vrXDxS7w3nuvz38o8O1tUCSnTxMGQ0S3pK7cOGie0qXLnZgS+7pjk69JdfhKGTgwZbc5+rrGZYjpJyzHqk8v7a2llRUVIw73tDQQAA24DIVY443VlSw8oaGMdLncrk0I5ONs+l7fztU6fb5rj90vPvq+fMKVhcXF4eQgjvaFO15TVPRHOV5BpwPUfjCBRvlH5N1BoHOHCcwMjICfD8Xgp81/AQFMjIywG7HHh417toEr+cPBMjy5aXaqVPNZixBIYTcWFdXl/RkcUoRxGjJra6u7li7vvLVZcuWfis7O0vJzs6Se3v7Qltyn0tWSy6u+BhJiCOZeJh5jqLVYozVNWntuvmBn1Wqfnb9239t3GQymcqWL1sG+fm5KKhaZmaWxphKe3v7aE9PL0WhHhgYBEp1UhjawO12w8iIO3hcvzbKt8fjDQo73ivkS2qMnxsebbroorXgdDr5ZxIBPXlopqWlS7T2jo5/2PzTLU9UV1cnvQQlpQgSoSX3H+YV5POW3N7e/jEtuf9yC9mTjJCvbs5MTogR27b9Z2Zvby//b1zSyOPxMjCTIovNsijg8TONBHMIKhfMtbLJlI8Cp5uXQBiBACFklUmSnYqiaj6flwwMDcGtd/xkgc1mK7PZHYDyikT0+31qW1u7YT6N+hTGX5vNNkoEPIzCbjabeZ7DIA2eh5qjuNgBDoedn6Mf18/Ha+AaZuFaR5IkTpRE+SLBEhQy0yUoKUcQoyWXELLnhZde+3DBgvlfCLbkSm6PGxOHss/n/V6kKT1eCBZGspqaGis1599HKHEoGhcGQhhhQCCbULqW4ewZKiGMOfvd/SVg1p07j+oFYuFOsCng9QU0VCRB34maKFU1rU9RlU4gTCWUjFBC/YSQPK/Xmz/sH1nANAYmkwmWlS6DnJxsyMhwMJvVrjLQKD4jVdVkvD1uSkQIX5dvdCh43GKxjPtuOFr93HHfeZQESBiurYmufXTTS2/TMI4nC4QSacWKZWpLa+tld/74Z5cluwQl5QgSoSV3u8Nm5S25QydHwltyOwxhTsQgfBaLw8rgKgBm4pO7BiRYMulnqroXgCijMhk8rjF1HxCi8EXAUIplmSh+tR8C7CBqlH7WSwGyYHl+kXLzzdcNGfe69Y6flCuKer0sy5vsDntJQX5BYOHCYlpUtIDb+zhjqBonBv/NdBkNKqMoZg6aWVMBEgHJgxoDiclGycHzuJwYqDnwmM/nG/VNEqlF/P4AFC5YQEoWLoTPjx7dum3btkt7exsCyUoepipBNOxRfufND15avLBkS1nZ6gW5vCW3naiBgOoMacl9+un9MmNsXH3W2ZDG+KzF5+urdd33BUgQbr/7p+sVv/r3FMimjMzMVUXFxbBgwTwoyM/j9r1h7/v9/onGO6XjkbUHcCLivQ4fPgJNTQfh1KkWQN8PyYD+i9Pp4IGA5cuXQXl5GSxYMJ+/h5+JFgWLBxgAPeeccrW7u2ft0VN9//OJra4dVXUVUn0SkocpFeaNhGd31D+2bl3lj5imKk0HD8ntpzs0u8NBAz7fsY8/GF799NO3Tm2anDIYqampHfOcGhsbCYZbx56nO/IVFRVMj04B7e3NJbm5WHDn4k7lr3/9N9NnR/50ccDnu55SssnpzFiNtU8oaPl5uSwrKwt/cO5ThGqFiQR9uuFWw//AGij0Tfbu3Qcvv/xfcPDgYXC7Pfwc3UEnIUTSuBbJz8+HL37xEqiu/iYUFxfB8PBwwkjCw74Wi/bee++TAwcaD1/+5QvOxRKUZBQypiRB0Gyq37UrJ6AorPloa9n556x5s6io0NzZ2UUOH/kcB63a7A7J5/X887yc+S+6pSEZhiiXKLvdwdymEXL4gw8GDMGcyTwFOt+3bX6gMuDXrpcI2ZSR4SxDTVG4YD6ajSwrKxMdmTGkiEaISAKI58bKYcTyNfAvCrvX64Vt256E//7v1/m/rVYr/4sYHxLW/RI0r5BE8+blw513/its2PBlGBpKHElwPIODg7yQcXBo8AEsQUlGIWNKEcTwJ+rq6rLAnPMBlUiBqqgobLmyLPMnH4z44A/BNMY0QoDb8egjBK+ByTHqHXH/499f/7XXzjbSNdkwbygZQ/MUlLBNGZlZZQsXLoQF8+djWDaoKbiTTcNtfP07oJM8fixozoQKrGGC4ext5CmM43qYd2BUoMPDvMa9MD9SV/cHLOvgJe14ang+JBJ0f4QCrrGsKAG4//574Wtf+yoMDg6NkitRJSh/+9uHfTmFhSv/93139ADmnRKYME4pHwTJEdz6YLDulV39NmvmCo/HjWsEcUEInmP8uESiVKKUZodeA2dhk9kC7hH3lQDwWkFBAUlGmBc1xb0PPFbp8/tH8xTLSksBnWyn08Fk2axKEqHDwyN0YGCQR58GBwdH7ffQsCsKmX58bIjW4/GMI4juWOvPJPy9WGFeVdV4OfuOHc9zcuTgIuLBZzwZMP6bqJxgeI+tW7dBSclCWLFiGc+pxFuThJagnDzZnNvX1fkDAHiwrr6eJrIEJaUIEgTvPX/x5V0HGGNf0DQNfzVTJLMD2RT+o6L55fW4JQbsEnT0p7OtW3iYFwg4VabiPCUBJX4KxCzJ8jmqpjKf50yewmKxljkcDi4w+PlAwKc2NzdTn88fEn06Y8+jsGIo9gw5dCHGfERWVuboTG4If1ZW1mh0yQDeC53r8NVyYoV58eNInsbGJvjoo48hMzMzJjlIyJjDgWPEMQ0NDcH27Tvh0UcfSlhUC++F33Xx4kWso/P05UiQhrCKg1lPkD179gSfLjuEq74HhTXa6ePew5k8EPATSZLKVp+/vpgQ0oxEmY4/4jebMyygXUtQUWl0hErUp2lavsZYhXfEzU0eFHLMU+TmZqOIsty8PGzqooxx80k2Zm2MAIULGDrH4QIf/FIRhSya6TPVMC+ej2N65ZVXud9gLB4eDsLHgddR+AxuhHgjXQ8nhg8//JhHv8rKVnNtlwh/RNU05vZ4sF8F19DCoAiZUwTp6uri0kKZ/CnatlNdHpUvqqVqmh29dR8pA4DmqTxEJFNtbS1fzXHL/fd34VpNePz7369Z5FEDN1DKNjkcjuGCggJrcfFqUowmVAYm6rh9iMSQDZMmNPoTSbDw+EQh3El+50kf562tJjM37xoaGnnOI9LYgr0ZgOND8wv/Dg+PcLMskiZBMiApPvroEzj33DXc10kUkPhMY8P438GI4dwhSFVVFX/6MqGdqsoZMp0xapIkU1UZWQ8Ar0/khwTXhUUtgyt5oLRwifnBjx4q8/m8V4MG3yQWWlm2eBUULyyCvNwcruonm6eIR64iXmFevbWVwunTPTzHgVoslul0113fh4svvggCAT/s3Pk8vPbaLm6ehZPKyLBj7sTwixKTOPQTJJ8s0RN4rLGxYm6ZWIYh3d8/cNSeYx+RZTlbUZSYdlZkLcKrTC/Df2/YMH7huWikuGPzI+V+v/sqIOx6YKxy6ZJSqbBwARQU5OFMqlBKeUg2lBSTyVPEozQ8HmFe3byy8Ay1kQmP9Dk0vf7u766AjRsvg87OLq45rr12E+zb9w4PC6O5Nd40pDyiNpko2NkQxON2g0SlY5AEpBxBgpEs8vTTT4/Y2ZLjsmy6AAkylZA0mjp+P8/+nvf883/MJ4R04zWx7HwiUlCqVJaWLpEKCws5KbCaGHflDZICs/bjBC80AhVJ4DAcGqn+Kdr5iQzzopmEpmt7++mYxMYxu90e2L17Ly95R0Lg51GroCkV5cmDLEtB8zL+MMw+tCw0RqINYnYTBFFfX09vvfXWwIsvv/65JEkXTLVsBDWIoiia1WrNAbNSVlNT825tLa73yhN4E5IiJyd7lBSUUtnIHqM5gojcU3HGZg8/7vX6gk7rWCFGP8Ao40hemNfEfQp00jFaNjg4zMkQCiOB2NbWBmvXXggFBfn8u7/55m5OumiBBbz+vHnzImqXs4WR+xoZcdOhoeGBbEfmITxeX1eFFXJziyCGz8AIHAw+bDSxpnoZzWQyy4pdPdflcu1DIZwsKRRFlTFyg8J34sTJMREeY3ZG4Q6ftXE2R/MjXFjH91ScyUnMRJgXgdnyl19+Fd59930eYQs1i4wQdHNzCzz88Ba48MLzeW/J3r1vxdA6SCoKa9ZUJLTiV782qFarJSlJ7pQkiAGikROapuoV4tNJpmgqDPQPfPPG7/1Qslnt36ZU+cJEpAh+ls/qKPDd3T3jZkMUypyc3DHNSPpxysvSz3TfGVEjEw+Dpk6YV3fAr7jiK/DOO+/GiHaZ4LPPDmDmmn9X7CCM5NTrESwvLF26BNauvYCbZokI8UqSpA0MDEr+QKCxtvbOAYB+6krw4h0pSRAj1GsCaEJTifeMTgHBH1c6fPgwHD9xamNZWdnGosKiCUkxtrVDX8jskksqgybQ2HtEE4Bo4dxUCfMi0E/AcpPLLvsSrF9fCfv2/QVyc3PHEY0xvWEKiRHaJxJ+DzyO3+PGG2+AjAxnsHAxkQu0E965iYtrQ4KRkgSpqqri0sSYdtTv97kppU5VVScdydLNIAWOHz8JK1euYJdcsl7FRdCwRzsWKSJdB2dbLKk4W6RKmDf0MyjYmzf/gJMFK3gtFvM4ImuTiEjh87z99n+GDRu+yIMAiSIHmtroAzGmfZSMJCEiJVdMNyJZg4Ntg0xjp2QZFxyYXA+6MfN3dXVxe37VqlUEo09er1fCpfaD15+SYBrnT/dljOtsX5GubUSWIr3QBwl/oW+B7+FfvCaam6tWreCRremAcYee8oY2JEaiVjoxEMDVVDQ2mIwkYcpqkCDId77zHe+Lr+xqlySpfGqRLAYtLa28UDA7O5Ov2DFdm3gqP3g6hHmNal4Emk5vvLEbdu36f+Mc9al+54cf3sLvefXV/yMhFb14D5/PR9wjI0lLEqY0QYzF4RgjGMn66mQjWfjDDA+7uXBceOEFEQVtKsCZNkK9VxqHec2Qm5vDyfH22+/wHhAsVoxGDho2sUTKoOM5eK8nnvgVlJYuRbM2WNFL0jpJmNIEMUAZHJzsno5G/P706dP8B5s/f/5ZrbyBwnDw4KFZFeZF4DPC74Ql6uh3xMIw105IYI2bUDabddzkYES8sKJ3x47fwSOPYHvAlHK7KZkkTGmCjBYtUtoQLMWe0EYyhLStrR2WLSvl5RGGwE73B5ltYV68Bva77979Fq+8RXJFu66iKPCNb3wd1q27mGuEP/7xT7wY0W63ji4PFKmi99Chw7Bq1Urwej0RTct0SRKmNEGMOn/Nz476qX9YkiRHrEiWLogydHZ2c/MECXI22mO2hnkNx37//v2jKyVGq8X6+tevhnvv3czzGvgsMCS8efO90Nh4MGLBov65IU6ic86p4P5OPF2RZCcJU5ogtbW1zOVygXlwpM9ntrtNssxDvbE+g7NVS0sLX3kD4/rRivEmi9kY5sX7oeCeOHGKTyhoOoUDBR+17zXXXMX9J/ST0P/BSNU112yCTz45AMHUyLhx4G9w8uSpuFf0zkSSMGXDvKHttx81fzTCGDuKod5YWx7ozvkI9PT0wYoVy+OayZ0tYV70ebDEBDUrzvQYXQvnlmFaYsIvKysTurq6obu7m5fGY2RQDxGbxplYoZ9H/yxRFb1GkhDmugYJAlcIUeteeR27C9dHi2QZznl7ezt3InGBBDRdZmJ2TuUwrx5R80JfXx94PL6oKyzicSyH37fvL5xQxnEk2PHjxyd8romow5qJJGHKE8Rov2VMOxhLIxizHhKktLSU28fTdc5ne5gXo1YY3UNHu7+/L2opCmoYp9PJl/PB++J95s0r4Is8YF4JOxEjWbxIbvxcImqxkp0kTHmCTKb91nCm0QTAJWgWL14UtxXHZ2OY16ivwiawU6eax9w/HH/+8+vwpS9dyomBAn/s2An48593Bdt0x3/GGCfuT6Kbbyytk4QpT5DJtt/ij4fOOTqR+GOerXM+m8O8eC6aTZjMe+ed96LeB03VTz/9DG6//U645JJ1nPxvvfU290mikcr4rmVlq3hgI16m1kwlCVOeIJNpvzUWC8AfrrLy4mCh3NlvpT5bw7xGGT/mNl588aWopEMNYbfbuWO+c+fv+TGMbEUjR3CWh5KSEigvL+eaNF5m1kwlCVM6ihVatOj3d44AA2y/xcMsXIgxc44rdSxaVBIX7REe5jX6t0NfKAyRXuHn4ctYDTL8ZdzjbF9TjYThhIJL81RWXhSMZkVOVmiaxs1AXBYIX9EWeEDgNTCZuGnTlfzceITGIyQJh8ckCec6QULbbwEItt9y0oTPLC0tbbB4ccm0C+7mXjWvzAX61ltvxu5NTuJosz1jLDh7R9+TEImDgYXzzlvD8yR6yXt8RWsmkoTpYGJFbb8Ndc5xRly+fDmf7eON2VvNq5tQl1/+Faire2k0jDvVAIcsy/z+2Ix277138WvE07yaySRhWhAkVvvtGec8jy8sEE/zaraGeUO3YMPPXn75RigtXQLPPLMdOjo6+W5VxnhYlO9p7FKF3xdzKkuWLIGamvtg0aJFoyugpHsnYdoQJFr77RnnvAfWrbtodM+8eGI2hnnDt2DD74b+CNZO/fa3O3gJPD5Xw0yjIdtAG+YWdhDiQnKoga699mr47ndv4tG7RJFjppKEaUGQyO23Cq6WTjAxiD8IboEc7w0lKQq8po0J8xoLP6PQYK1X6P2Mvgg9zGvsF0jGhHlDBdg4ri8lFFoafsbXCJ288V1c5Z7b4iEHz2xXEF6CrlfjRkK4VkDhw018HnzwPr6gNW6k8+mnB+D06Q5ukulBBuC+C2qlpUvnc38DF5VDchm1WonTHDOTJEwLghiRrOeee27QkV10ymQxlWPRIh5rbm6FkpJiPoPijxSNILo8TC2vpAYFHsOh0VY05EJs/DvcEQ8V+TEbYYbcQ1WjC3GkZxHxTN3kiYzJyRGhuM+Hlz+nlatWQsU55bh9BPT09HITyngPcyO4phaatE6nnUf3MAqGE0KkUPj0cMbUnOkkYVoQJLz9lkpSuSzLDNdpwpLs9evXRXWk8Rmj457hdEBWVoa+D/g0bh7x6tGkIbjxZHg0LRH1SQh/IAAaBifidH2maRDw66UkixeXwLLSJbjTLCcb+kVoXunFjsNcy6IWjB/wmSLZ9PC6EbmbqSRh2hBkbPst/apCCGttbYWcnCxuGkRyznVy6LVH+XnZQfWfnInHYbdB8qBvwJmQKzP9woZZp2qWhJIdtRCakbja48Dg8KjZOlNJwrQhiAHKtIO41RqaUxhxOf/88/gMFqkwEZ1dDK/Oy8/lf3FGStb23tzASpIRkIzvRII30fNQ8buuQWzDhMXGrJ6+AfD5MC+j3wiThLgrV7I7CdOKIEYkS9OgATfV6ejolPBHw5X8ooV28eGj5kANElzpPeI5UYHRnmmOV19bCGYlWJyIb5hPSA6f3w/9/UMwNIx7Jxo7657x6fhvR4iS7CRh2hDEaL9VQDnm9bjbWlvb55WUlMjRnHN8qPl5WZCV6eSaQ0IHMuyakzMT2MTCwpMMMd6f6A4TnJMsrZdsyBiWV1Xo6e3n5hT6bKHBEKPHx2q1Kp2dXSZVVY+5XHcO1NQkL0nIxwlpANyqAPfzKP7M0fpOZsM/uj3uPy1dukTCSFak81H43R4vuD2+yBfkWWM9xh8N+B6eE8sZN5tiPz4kJjq4MS4xCVUzMUmDZRhR358IEwX5SBxJakxMA0PD0D+ACVG9zMX4LQy/x2w2M6/Xq7777numo0ePg8VqflrfEz15ScK0IUgQdKNro3LLv/74ypKFJbbCBfOVQCDAd4uNBLc7CjmM9z3eCW8YNWwcFGt924Doq52bZFkPf0Z8mwGVKJgniAKhiciHEUWAZZMMdDTvEvk7RNKgo+/rJ8Ucgw52VpqUm1NYKOn1QW/fAH/+fGwhbb/GrlaUUvXYseNSQ0OT3NPT3WCW6Ob/ePzhXbjlczK1R/oQRH8wymOPPZtxrPXojYWF88FkNkux2monWrSMTOBkxJp5SUggIGqtFkbRfP4JZvBJTO+Yb4nxaa6lYmxJgORBEkW7AH50orWxzCi0OBlE6gEJalucDGKRFE3dvv5BGB5xcyIYxDijAQmaU6yvr0/79NMG6eTJE37G2JaNl573aHV1tZ9vxJpkcqQNQarq62k9gNrW3XJVhjNzwdIlS7ATyDTqwE0D08gdRkTM2wfrlmKcEPv9CYJhRnIy+gIKmPBUwB9crDsaRtwTRU9JTBMOzUgkapQzRqsCMH9imFMG1/QiSRMSSPnsswPykc+PSQN9fbvsDvvdW7fcf+DJX2A1RZ3kclUnbC/0tCdIve6kEwb0Q3/A39nUdGhexZpyxWG3oxYZXZB6rkaFYn11o7gw9udjn8Am4Z9EraTmLNYTmaGmnpHjMJvNGu5k1dR0WD556mSbWTY98NQTj2zHcy6rqZH3ulxqff3MkMMYfnoAHXJC2A/ueWiV1+fblp+ff+Wac8ox1ItbG+DK7dMiSboSK13BwpzwxsYmGVd4VBRle0FWxgMu171twQ1WeXBmpsebZtKBUSu9Yer2Ox+8g1B4eMWKlVlrzq1QMpxO3Fx+Sl9cUVU61YUFMHI2ncUIjJLzRCOVCa+Nd8IBnXCbxbz58X+r2YXn1NTUyMG9JFMCqfs0oyB0drnrx4+uHHGPPFFQUHAl7o3ndDgjrhQ4HmgT48IEtoiLJkT5iBEe1vS+99ByxBgfI8AolVisSFSke2maRqbCw1QmPDtjTo1zwi9bv4Y74VV1dVJdVZWWzEXhZiVBDATtUz7T3H7Xg3cAwHV8aVLGYreyGb+qxiSb3VYuybI0IamCfqbGGM3Nyc0yNp+ZEME+jvy8PN6bwTXcRIuu8aFpkJWZyfczT3fCM2NVEp8Pmg4eQiccQp1wPAed8Jn0M2YlQRA89HcWdmrV9+7NMg0PUpPJzAIB3dmPBea0SSaFlAP4J2x80DSJUKoyFcBkNlkuAmAmvXB/4nkXu4mtVstFlBCM1MXIMKQ+4SGoPdra2+H4seNtJln+6X887vptqBOetCrSuUYQAzgDlZfr5ShTQSo4gfFEKhKe8HOozWa3ZjkyMx7+eYo54XOCINMHO9PxNJmzAaC6upoCVE3pLuXlU++Aa2xsZOXl5VMifToIXE2KOeETYY4TZLYhdQlfUVHBqlLQCRcQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQgFTB/wcNrK9sn05aswAAAABJRU5ErkJggg=="},{kind:"Iron9",name:"9\uBC88 \uC544\uC774\uC5B8",speed:42.49,launch:22,rpm:8200,length:.91,plane:60,back:124,carry:117,total:128,ladies:102,icon:"data:image/png;base64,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"},{kind:"PitchingWedge",name:"\uD53C\uCE6D \uC6E8\uC9C0",speed:39.83,launch:25.5,rpm:9e3,length:.89,plane:61,back:120,carry:105,total:115,ladies:92,icon:"data:image/png;base64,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"},{kind:"SandWedge",name:"\uC0CC\uB4DC \uC6E8\uC9C0",speed:32.78,launch:31,rpm:9800,length:.88,plane:62,back:116,carry:78,total:85,ladies:67,icon:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAACMCAYAAAA5kebkAAAoGUlEQVR4nO19CXgc1ZXuuVXVe7d2WdbiTd4l2xiz2NgM2KxZHiGEtAYyyYQMBsI2LLZhbDJIDQM2cYyBPMIECGYNLxJfAiFhMARbngz7MoAtyfuCbe271HtV3fedW11Sq93d2nq16udrJLeqq25Vn3PP8p9zL4FRgFLKE0Kkp5555f6l5y1zCDyR9u0/yDc2NlGT2UxE0ddo1Ulz/vmff+KiFIAQQkdzfg0aUg3caA6uqqpiAr/vyJFnGhsb+3le4PLycinP80T0+SST0VLU59dfDUBoTU3NqM6tQUMqYlRC7HA45Orqav6xh3/R1NHW/ibhOJKdlSllZWWCKElA8T/Z/694bF2dXbMeGtIeY57lG1vbn25pbpF1go7Lz8sDAMJ7PR7ZaDCf+dQzr650OAhTptgOV4OGFFeQiooKiVLKrb/rhtrm5pYvOJ7ncnNzJKvFDJIkyjqdjpNBvjE+w9WgIT0sCMH/Nbe1PNnb1w9GgwFyc3NAkijv9rgpx3FXPPbM7wsCysSO1aBhIimIjIL/+fvv1Zw8caKJ43k+NzeH6nU6Ivr9stlsseqA3oQH1tSM3Y3ToCHZGJPwYvq2traWf/nll51dXV2vyjKFjAyblJObDbIsE7/fjybmp9u2bTPa7SCrFkeDhnTDmGf3lStXouDDkaMnnj1x4qSb53k+Py8X3SvO6/VIZou11C0af4DKtHPnTi1Y1zCxFIQQJUv1H/ff1dDa2roTCEeys7PljAwbyJjypRRkkFfjobW1ijJp0JBuiEV8QJpamh7taO+gOp1A8vJy0afiPR43/vsfnvpd9XyHg1DMfMXgWho0JBTjEtpAlgreuvPVXU1NzfU8L5Cc7GzZZDSiFZGMBpMgS767sEqlpkaLQzSkH8Y9q2Owvgt2id1dnds8Hh+xWiwyWhFRkniP10M5nv/+b37z4qSKCiXzFZtha9CQJgqycuVKxnXsr9/30jfHj7djyhfrs/Q6PaZ8JYvFmgcG4SdYn4XKFJtha9CQJgoSqNjltmxxtLa1tb0uSTLJysyQsrIyQJIkzufzUSrLP6usrBRQmWIzbA0aEoNYBc6oJOT48SNbm5qbRY7j+bx8Vp/F+fxeajCYyvKnzLuQEAJafZaGCacgmPJFN8tx37qGttbWv2Ownp2VJdlsFpBEiQqCQIgs3R1QJA0a0gYxS73W1tbiuWhbe9uzPT09YDQaAKt8ZVnm3G43FXT6VU8+8+p8tdgxVtfVoCGeiJmgrlq1igXrf/p41x+PnzhxmOcFDNZlk8lIZEmUTCaziQBdHaRMGjSkPGIpqCxY3/XCC5729rYXPB4fWMxmmpOdraR8PW6ghF67efOLllWrlMxXDK+tQUNcEOuZnJWUNHy157cnTp7sx14RtSXX7/dJZrOl0JStsystuVqVr4bUR0yFFFO+mKV64omNLZ2dHawlNyvQkisF6rOILN2Kx9bVaQG7htRH3Gbxxua2sC25BqNpidaSq2HCKojWkqvhdEK8LIjWkqvhtEC8FERrydVwWiAuwqm15Go4XRC32VtrydVwOiBuCqK15Go4HZAI/19rydWQtoirUGotuRrSHXGftbWWXA1RQCorKzl0xfEnpCDiLpCq0K9dW5V/wSUX1c2eVZrb3tEBdXsaiExl0WbLEPqdfWtvuf5HW3bu3CmsWrVKjPeYNCRNGUh9fTkpK6sj9fX1uEVGaIcpykpKlSAlZMZWN9559sXXnll67jmrKZXEuroGoa29AzkR4vW661tPHFhcVVUlaZvuTBhlALQcb+38qMhsMC8lgu7kk7+q/DDVlCRRCsKh4Fc+tHn+ihUXfFVUOJlvam4mDQ37QdDxsl5nIB6f79LbVl+7o7q6msPYJRHj0pA4ZbBXV/N5O78q8kre+TLQc/V63RKDwTDPbDZPs2VkmNta2zwAsDjLLB0AqAKs1YMUgJCIiwRaclFJGl6pfvPvU0pKVgVacvn+ficVTAJHPG5syX0vEePREFtlcDgcdFhl+Lh+njkvY1pWdrY5NzcXsMLbZrWC2WwCnaDzvbdjp/HkyRMbHJs3/rS6ujxleLGEBcVqfPHYb5770bKly16xWs3S0aPf8IcOH6F6vQE4jvOIonTWrTdc2xBQppSYQSYwyNgtg3Ge2WwKqwx6vV4WBIElZLCqQhRFotfr4MCBg/T9Dz/2myymFVseXP95ZSXlUsGKJMSCBLfkrrzuuj8WF5ccXlBeVootuY1NTZzf5xctlixTf18vEodrAi25SX84EwzEbrdzZWVlMbMM+hBlkCQJFYLD18BFCQGv1wczS0vlkyebDIcOH95CCFlZX1+REhnNhA5iYJfc371y/7Kl5wV2yT3An8Rdck1m4hd9Ta4uafa6ddouuYkCCi9uuBoa943XMkiSxH4GnxOVIcIYAK1IY2OTtLP2v3leEFZu3XjfLru9mq+pSW48mjALEtqSW1IydV3pjGkWbMltbmlVWnItlkIKbmzJfb6mhqIfqgXrcQLyDvXl5QQnLHzO6Nbece8DF3vdvhWyLC40flw/f7yWIZJChAKP8/n8UDh5MplSUgIHDx3a8vjjj6/o7KzzAyBNkLyJMqEKorbkVlRUtJx13tI3Z86ccW1WVqaYlZUpdHZ2BbfkPq+15MYFxG6v5qqr7bIa461/6LGCnva279185y9us9lsi+bOngv5k/LipgzRQAG4BQvKpPb2jrMOfdN1zRNbHC/Yq8v5morkTZSJtiChLbn/OCk/j7XkdnZ2D2nJvfkGUhtQJs2KxNCNQpcFZflf1z+0yO9039bT3vG9wsLigqlTpkBR0WSamZmJzzvuyhAKPKcoipCbm0uKiwvpnj3166urq1+tq6sTk2lFEq4gaksuIaT21dfe+mLy5IKzAy25vMvtQuJQ8Ho92JJbm+ixnW6w2+08gB1UN+rxt94y7P/bx5f7/f7biCheNHPWTH7GjKkwadIkyWg0EL9f5LxerxBvZYgEvBau5zx37hypqall7q6P9qx78tEHHsK0b0WSrEhSMgVqsL71qW3XLV923jaLySgdOnyEP3rsODUYDUBl2emV6aw7b/hRC85+WrA+KhB7dTVXY7fLEHhu91RuKunv6b+eAlyTk509b/r0aVBUVAS5udkSIRzn9/vRYmCqPdljBxyHyWSkX375NXz++RddBdNmzK66e3UXE9QkyEGynojWkhtjqEV/rDIa3VJC6O13Vy6/4bb1z7n63PVFRUVV55+/Yt7FF6+UzzzzDCknJ5v6/SLv8/mY7KWCcqjj8Pn8ZNbMUjk3Ny+n9cSxNSx2ralJygCTlmtWicPfvVizZenSpXfLsig27N0vtLS0ooJwPq/nsEnwlV933XXegJnXrEhk7oI6HA4WdD/yyLO2Y41H7TLA9WaTcfmM0lIoKS5kbpQOJyAlpki4+zQaYLLGoNfThr376CeffCqaLdZFv3zwnv1VVUASTR4mLUgPbsktLi65ecqUIiO25La1tbOWXIvFWupyurAl9/dalW+0oFtht+9e/9A8Z7/rmmPNx67Pyc0tKS2dDkVFhTQnJ0fGBcRFUeS9Xi9TilSxFlHTvn4/mTWrVP7mm+N6LEEhhPwU6/QgwUiagqgtuRUVFQ0vvvrGzilTS76TnZ0tZWTY+J7unuCW3Fe1ltzw3EU1pfz/3PvARX6P7zav13v57NkzDSUlJVBYWCBhilYUJVQKVteUyhYjMnmo50pLp8tNLS3/uObfNz5RUVGR8BKUpClImJbcb+fkZLGW3K7uniEtuTdfTyZyfVZE7mIHchdWK+Mupkwphvz8PAkXxUBr4fF4lQ+nkVIEI1CCQpJdgpL0p8fqs8hK/pY/rv9y0aIFZT09PfTr3XWc3+cTrdhM1df77K03/viG6mrKV1SwmXPCloCo3AXhyfcKCwuDuIsMWZYpy0als1KkYglK0i2I2pL7o66bsCX3V1aLRcrLy+WOHz8R3JJ7X0UFtE2ElO/YuAvfgBsVDyENh0QoYSqUoCRdQdRdcteurXppclHxv2FLLtZntTS3YsoXW3Lz+qEPd8ndUlu7E8crns7cRQ1TjJoB7mLvOx8EcReFkJOTw9wov9/Pu92eIYIaSZhHgkiBO8/zYZVBXa0/EUhmCUpK2OLTqSU33MITVVVVpLy8/JT36+rq2HsOh2NA6W++/b7lfklcbTQaflhQMNmG2ajJkwvkjIwMiiwzln+wmrWA0EbLSoV7Hz8bKth4Kiw5R5Ju6PsEnE4nsJUwCYFAhTUuQg42mw3MZlyQHCkXEv+0r8Egf/TRx2TPnvr9l1xw5iIsQXE4qnBE9LS2IKG75E6dOuU6bMnFXXLb2jtxl1w5aJfcHYmuz8LtqwFWhqt8OSVhgP0TERQ46peI3EVjZ6OdAHe90aBfPn36dCguLoSCgkmSICjcBQqpz+cLW7/U398/IMDq+3g87hWpvE8HFMblcoHT6QKOCz4eAK2RIuwokEE3KVN2bOg1zznnLLBarewzySpBSYQVSQkLEty3/kr1m+8tWbJkldPZL+3eU4ctuZLNlsE7+/veuvXGH3831QsYH3/8pYzOzk72O+7P6HZ7KOhJkc5gnOb1ODmBEJHT6yWBF6Cvr29Rd0/PNCpLPzQZzSUmswkKJk3CXYFlr9fLyTL2VNABIXe73UNmf3wfZ301hRv6N5PJNKAIKPh4Lr1ej+skDxyrnsNisYDFYmbHKO8rx+M5cEPWUKsTyfVKRAnKZ5990ZVdWDhn04bbOwAtdhy9ilSxIOrGnmJgl9xVVquZ7ZLb29sXuktu3FO+ajKgsrLSyOnzNhCOWESZsc+EUEKBQBbhuLMozp5DgwBrt6t7CuiVmccjeYAYCG4bz0t+r0vgBScA5MiSzLd3trOPTpsyFXQ6AWd3iec5nPl5juN47L8IFmL8PTMzE3Q63RBhRQVAdyd0MRD8jMFgOOXecLSEjMz1QlAqDyhNMBIVf4QpQZGOHTue09XWegcA3I8lKBVx7BtKGQVJxZZcr8FgMVL4DgDVESCUyEAClWE+Kkm7AIg4IJOB92Uq/R0IEYlMeJmjktlodPOCrq2vv1Ps6Oi5Upbl24wGw5SiomKYM2c2nTQpDwWWk2WZDxaGcLNzaIygIpKbg25WLEBSJG2M94+TwfRpU2lra/NlqCB1dXUTIgZB4I3yuEvuNRdchrvkOtRdck82NgXvknv/qlUrXfFM+arnNXi9XVWODWeP51y3rLlvmuyjd3A8X1FQUFA8deoUKCkpYtYAv3D05ykV4yLAqSLYsYSMlg7dB1mux3/johIwQRQk5VpylQJASiorq4Z8CfX19QQXN8DgvalpPzEYPBzMAvj1HXcw+vq3v/2zue7A/17u9Xpu0/OGi6bOnQrTpiF3kS8bDAa2kgfWRaVDCQhNIg8SDrjKeXd3N/56EP+HK65MGAVJzZZcQh2OsNci9upyrqbqRlZajm+o3MWXDZ8w7mLhwvLQvgvO4/FEdKHGiljEA6nMgwxBIK0ty2CFBCClFCQdWnKxYBA5DVZJG7g29l14fL7Vrj73DwuLimylM2bA5MmTGHehpGhFXuUuQrNN4xXiicCDqGDXDlhfQuQDMBEVJNVachUeRAGuF+VwOJhSrFv3iK3P12MHgOsFnbB80dw5UFxSBIWTCwa4C9WNwlk4knCHEy7MHIXTITxfaCo31jzIUEUCNpZgUjLASSSUBwm+X7fbQ3p7esBk0O/H9+rryydMkB5pl1xsyWW75PYdc4bukhv3ltxgllvtu6CyfI0IvusnFxSWlJbOYAWD2HchSSLndLpYJW2wUKFAIocxVCgJ9Pb2MqFHwQ1O6fb29jFSMJTDiBUPghXToTxIcbEFjEYjUwieF0AQFKVGK2EyGdkx+Hk1sYDAMSY6FsH7wQlHkqglEddLVQWR0ZX5YMenr00rmbJx/vx5k3Nyc2hjYxOR/H7Jasuwyv192JL7wNNPfy7QMGmg8SgNLpqGP8vq6ohgmXQ3RzhzV1cX7e3tWeL1eL5lsdr0SC4bjXoJA8aOjg5ekkReFCXwerE+alDgw7PRg8KKXMWgsCrvI2GXmZkx4PLElwehIEkyCIIQIASBWSS8r66ubjh5shH7SphQogJlZtrYONB64LXR8ijKHNu4KhwUyygSj8frAU44ju+VldnjakFSN30SwLMv1DyybNnSe6gsiQ179wlNzS2y2WLh/F7v4S8/7Z/39NM3+ePQd8EeeuXD/3eW6Pce8PlFRublZOcwoRAEXsrKyuICS+MMCAYKSXZ2VpC/rrgqKNTIVIf6/iiUoQIfzfUaLQ8S6fjgv+OYrVYLdHR0wqeffs5ehw8fgfb2DsCEgt+PaWhFwXGsqCR4jzNmTIclSxbDueeeA4WFk5nrhpYlXt2KgedIm5qayfZ33u2w6TNmbN58b1+8mXSSsr0Q27dn+0WRHj90cv7iBQt3FBUV6ltb28j+Awdx0JLJbOG9HvfPJ2UX/MHF9wnQxzEpMZst1KVzkv2fftqj9mmPte+C48kV2dnZuSgM06ZPIzarlVAqcxhvKzPmqY8wnFCy7sgI78ciEzSWmRvHgxYGleuNN96EN974C5w4cXJAoVF5uYBVUOuz1PtAi6KQkBTL7uFb37oMKiquZoqGioLWJl4K0tLSSrZvf6cvw2iesWnTholTaoJQ44mampoM0Gd/ZOCF/BlTp4s9vX06p8vNpACXwcTqX47jqNFkfNJHfJsE2QDEojwkH/XJmfosbuHiFT8GgLciZbpG0XfBZs1wxYLpSuYF6pqgtbUdNm36FbMa2KJrsymZU7W0hAYUOFiHUfgVd8swEEdt2/YifPDBh7B+/TqYPXsWc9HioSQoG8ghybJ8wuttU8hiiC9SSkHwAQR2u+2tfn17t8mYMdvtdjH2VA0Mg9wPwnMcKkpW8DlwRtTpDeByui5HBcnPzyej77sYumaUEmDH38eONcLXVimxD7pQ9957Hxw+fBRycrJYHIKvkZ6TBn6ipcnJyYYjR47CunUb4Je//A+mJC6X8sxiCZwUe3p6cX/L41uf2OrOyMjgYARewmmjIAGgFZH/8KfteyilZ8uyjJqhC58OpTijDP0wgORxu3gKdDkG+tiQNRx3UVRUZJtROgMKA9wFdukhdxEYTFz96vEiUrwSftysq4DN7ps3b2WxRlZW1sDkM9Z7EEWRuVcovA8++Ag88cSv4saRKPdEzJAgpJyC1NbWBp4o3cfzPJoUVJhIh5/yN3S//H4f4Xl+/uzZ50ypqKg4oS6NE7xmlE6vWz5n3txT1ozCmS9Y6OIpxJFY6pEG6SonMdI+EVVBduyoZW4VZqPGoxzBwLgEleTIkSPw0ku/hzvvvB3L+WNeMYCuLpVlVmYSrgnttFeQtrY29nVyVPhaFFmCalTTN1sTR5Ix02XRC/rpNTU1x9asf6isv99VMZY1ozBgHR9LrZB2oZW14VjqSPyIwlVQ6OnpHlJ6rioCZpuCeZBo/AiW1L/99jvsvqJluVSXkobhXSJNGoolscK77+6AK6+8AoqLi2LKlbA6LCQ/KT0Q3JE5oRTEblfy2gLhWiWJacjYxkgptLS13rL6lnt/7vP5r549e6ZutGtGoSC0tbWdIpThWGr1fRTuUIFHYQ8m/sbCj+DvGRkZYXiQoanlSPwIfgaTDfv27Qesa8PYIVohopq25Xlh4PporYxGE0t5R/osnhc5lA8++Ah+8pNrmfLGLGBX67AgMXVYKakgKtvV3d1zyJxtdgqCkCWKYlQ/Kww4v98HTU3NFSVTSuDss5YgEz+qNaNUgf/qq92n8AyhLPXARTkC2QGuZHDmV9KpKNyhhGCkbr148CMYgOPEgME0Cj92FYYLypWVRHywaNECOP/85YzjQIXFRAUG9O+88zdoa2tn70VKAqBCfP31bvD7fxgz65GMOqyUVJBAJos8/fTTTjOdfkQQdGeigoyGs8FZBpWgqalJXnH+clpUVMj19/fjwhAjLi9Xv+jly5exn6GuRjiWWr12LLr1xpNSDh5n8LUQSAgq1yRhx45xy6WXXgwPPVTFnqEaaOPrsssuhVWrLoS1a9czSxnOCuG/8f2mpmbo73eGVfR0qcNCpOQirUjc3XQTMuTkYCCQHfGDUAUb05g6nY4rnDyZd7vdAWJvdLMZfgbdEnVGV1/4bzWuCH3hDBf6QmEPdywGtoNcw+ALEazMY32FQ7RnoJKEx459A59//r9sjBizoKuFVqe5uRlmziyFiy9exVwnlUzEFx6nciRoXVCBsAYtdHJJpzqslLQgCJW7oAT2Bh4wulgj/jwe2tLSgg1KLGgcT6AYyX1JN04EgZYDM1fK2CNzJJj+veuue2Dx4jPg3HPPhgULyljAjSlhnDCWLj0HXnzxFRZrqCU1yueV39HyzJ8/l9WUxSrVm4w6rJRVEBVEJkdlWcKvcsSPGGczLKDr7u6BefPmpaUgxyO1rDQZyTBrVimLe8K5duq11QTBxx9/whhyTN8WFhbCzJkzoKxsPsybNxdWr74Ojh8/MVCugpYH2Xn8t06nZ/ELxlixyGIptWAcdTqdxOlyOm36jBP4vqMKKDhg4imImurVATSIoihjc8hIPhfs/6LlwZUI1b0wYo1kdPGNJrUcjh/BtDKWzhQUTIKWltaI8YH6nsViGTjXsWPH4eDBQ/D22++CxWKFOXNmweLFi2DFivOgvLyMKR26VDhsHL9a5RvLZ8/cOUL0PC/pIUFISQWx4/ZhSmB5yOfzujiOs0qSNKJMVizdK+V8I2Wp49nFp5wDy8+Dj4+WWg7HjyipXgOUl8+H48dPDsz+kSAHXctg0A/UX+Fndu/eg1ukwcsv/z/mTl111fdg5cp/YHEVPnOcqGKpHMmow0pZBVEzWc8//3yvJavoG51BV4YKMlwmKx7ulbLqCE36aoYqjxGaOQpNLQc/i9DSe4Vj0cGyZUtZ5e6ePfUs/TwSNp2GKDm6T2hhUInq6xtg9+46qK39O9x5522stit03eB0rMNKWQUJgPzsZz/z/OH17U08z5cNl8mKtXulCvz77384MJvHo4tvNKsZ4nnCZYUiWbNwCQZUSDzPPfesYena9vZ2ZmlHW3JCA8QhAuuu8J5qa/+bxSUbNzqgoKCABevBip5udVgprSDq4nCUEsxkXTySTFY83CsMSjGFGY2lTtRqhijw4+0BV1lyXJ9r06YHweF4GA4fPszuB5UvWilJJKiKiBYLiUg855Ytm1iME6ssVjLqsFJaQVRwFPaOZP/OWLtXKp+CTHIqrWYYC2HD+8I4Z8aMafDYY5vhhRdehu3b34Wuri5mvVDJVetIR9HUhVYIW4X37KljBYu33vrzmBUsJqMOK2WJwiFFixxXFzD/3EjIwVhnryIRguEIvuClfeJB8o0Xakeg6o5ikgDXAN6wYR0899xv4V/+5ae41QKzMMhxOJ1KPZaalBjJuPB4tEZvvbWdEY4Y3MeEKExCHVZKWxB1zVXZRw/5OF8/z/OWaJmsWLtXg+dNHR5lrIKmWgN0eTD+UNl93L0JS08w4YBK/93vfhv+6Z+uYcH7l19+xYJvzHax4JgVLnID7Hm0SmC1YPHDDz+Ga6+tYLHIeAoWk1WHldIKUlVVhWtQgb7X2eXVm106QWCp3lQnB+PJj6DgjfT4YNdIZcgxgMb2WGy1xbWOsVZKWZjBz54fzxPYsOFexp4jKXjFFd9h3Ed9/V44cOAg7hXIChXRsmDhY6TnHCD2oK6uPiYxSLLqsFJaQdT226qqKuf83OWHBEE3CUlDdKETSQ6GE/hIblAkfmQ0C8SF50eUZADuOzKW0ns1M/bnP/8F3nuvdqD3XK2jwmNQ4FFhXn/9z4CV0Ng4xvM8y7KdccYiOPPMM5jFwZ4UVBjMWOGKJ+HvS3F50aKr7crpWIeV0goSAMGVDKtffwe7C8+LlMmKl3sVrmEqEksdiR/BLxZnXAyKh1sgLhI/EhwwB59jpKX3eC5lgxwLKxtR22FDYxOcaPr6+hlPol5TEJRF5FRuBrNxV199FetDf+65l1hQHi5hwXGYCHCz+0P+ZjyWJFl1WCmvIGr7LaXy3mjMdTzcK1XgP/vsi1N4kJF28akCjjMf1ikFK0GkBeIi8SN4PlT+UKIwUmpZfTYIFE4sUty//yBs3/63sJkppQZLKVT86KNP4Mor/w9zxZTSe/8pXYNKTDGcjA5dESXd6rBSXkGGa79NhHuF7sips/PIuviCj1eyOSN1vcKnViNxFMOllvFzaNkwrYuuFBaARrpfjFX+8z+fxYpqwPV3g1dxx7FiN+Gnn34Gr7/+F2aJIgXryrZuZnbf6sSRbnVYKa8gI2m/jZd7pSrfggXlMVnlMHgWTjQ3gpMHKhEqSElJMRw9emxIS2/oPSN3sWHD/bBy5QVwxhkLWZk7KjzWgmHgjfEHxkmRih1VK1tcXMyUCJVzPHFIsuqwUl5Bhmu/TUT2arSdffEk+MYDhcTLZB2S+/YdYHFLOGVW08H4869//S/461/fZuldhNKiS5nQR+sUVF1MDOxDrW861WGxa0MKQy1a9PlanUAB22/xbRpvcjBkDEkn+IZDJNIylMDEjNJll13CAuzguCrc+RA2m425mKgQ+MLfsZc9NFEQDDwnTipYgbBs2blsAotFPVYy6rDYdSHFEa39NtS9SuReFbEW4JEKeegLBSe4HTj4hW6U+sJMEmL27Jlw7bV2piyqZYgEmW15MPSFViQa16OUsbjgqquuYAWLsWqYSkYdVjq4WBHbbxNFDo6G+ItkRVAQwxUrjoYficUGOgHCjZWT4BKrWAoy0nL3kUBh0HtYcP+DH3w/Zmv0JqsOKy0UJFz7LSSwcxCzOqHnHU0XH76PpRapsoEOWhbMUK1Zcwc89dQzrLAQg3CVCxkLCFFIPCwvmTVrJlvEWiH1YrT0aJLqsNJCQcK136ocQ7zIQRUoMHv37hviuo22iy/1NtAZrMvCcvetW38NO3bsYo1U6IYFk5I0SpwRrJQ4AaCir1ixDNauvRNycnLYc4gFg57MOqy0UJBw7beUyhRrc+LpXnEo8LLMkgDBAoy/4hePQhB8XZXlVvgRFAylAVIVRmSxgwVYfV+prwpulgze7HNwPETdIxwnh6A38RhFkUJTtkrmKhwU8s/HAu/KyvtYX/lrr/0JDhw4xD6DXAeOiw/0xqv3qVoZnDDwOCw1QZYd90/Blttvf/vygMLERjmSXYeVFgoS2n4r6IUyVJCmphYyUvdKEbTRPVMpIPCYiYlWX6Welc3fwUF1sMgPuC9Dx6gKWtgxh3kvQgI5ypIvUSaOQLYJX5jZQiX58suvGQmIaeDW1jYWbPt8uHicYslQadDSoMVCy43bHJx99hJYfOYiyLBlsJhjsBwGxohBVzPZdVhpoSCh7beCwJf5/TIdiXuFb+GXa7Na2N56zCcew8XDfteRJIAJnj/sYgzxgM/vBxkFeBznRw7WYjbBJRevhMsuvQhcbjcL8Lu7e5Q1ev2De7MYTSbWQ4IuIMY4eJ8YGykBOUvFjuNu8JliASUZyJYlsw4rbRRksP2W7hV0uot7e3vpcO6VohxKfVFebtYIa4diAxS2xGH89U4qVKW2WU1QXJg/sH21+oxxxRKcZAZfmCAAyM6yxWQvPxaIUwq9vf3Q09uf9DqstFEQFVQCLFqk2OQznHuFwS7OaJPycthP9ctMyDhRERM0x8XyntTniIri8+EMHpKRQzVg/fVKVolH13Mc1x+seFZcWCyx7+jqAa/XPySpkaw6rLRREDWTRQSow3ikqbmFG869woePlgMtSKR0Y9SZV5GFMYF9LnUaEUeN4MrlaBhDaDf42YD7hMLv9fmgu7sP+vqVhedU5QgkR6gkSViH9Y3Xa3BhDgMSiJRn0oPbb3MteYe6ujpb+3p7ybRpU6OWSuTlZkJmhlUpSRnYrXUoA60suBzhxZqJSNQXO9fAqiWnvkYCZffYyK/TFUJg+aKOzm442dgKff3YLzM0Y4ZegsFgkDBhIElS59ata9yVVZVx3dX2lHFCGgC3c7bbq/lLLjnrxD0bHt5ksVgfLSoskkTRz7Y0CAW+53J7wOVW9gE5BaysWxc1FYl/w2OiBeN6XfTHxxQzSrGeMvThNCm6LCiKpPBCkf4+HIazBCQOblxPXz909yAh6h/obGTDCAxYr9dTj8cjffjhR7pDh46A0WB8MRl2OS0UREENEFIhX3/rPReWl5WD1RadHHS5IiiH+ne3Z9grRrRQgW8qetaGgi6wwEGkLBjHc6CPsMWbCnQR2TAiCLCgE4Ab4F3C3wMqaiT5V3R0JHJHI/8F/8To+sh/Z1YbOQ2PFzq7etjzVxj4wZQwxj7IDXEcJx0+fISvq2sQOjra6/Q8t+bXjz64HfdEdxCSkCre9FIQSglu27yu8pGi/u6+iybl5w3rHg5XQaoGnJEvGe2zg4mAiLVamEXz+oaZwUcwvQfcuEifVt3HSEeg8qASRToBfhSVMBr0KLQ4GYRb5C5gbXEyiKakmCTp6u6FfqeLKYKqGIMWkCCTT7u6uuSvv67jjx076qOUbly14oyHKyoqfLhTcaKVI20UxF5Tw9UASO5e10WZmRm24uIiP6VUpz7YsWA8AWYwol6exTtRPx3978Mkw1RyMtJWBizVTUXwBXiMSHC63FH/DlHGyawDEnkR3VXlO1KZfdWdUnVN6WLEFRhlcffuPcKBg4f5nq6u7WaLee2WjffteXIrVlNU8w6Hsn13opEeuRZK2Td0112VMyWBvD9r5qxJCxaWixazmff5fAEvIT1uJRUx3KOjI4ljovlwgWrJYEdQZdx1Op3c2NgIDQ37uWPfHGvUC7pfPLGlahsec2FlpbDL4UDFSFq6In2kSlESese6B+Z6vN7H8/LyLl+4oAzrgCRJkvixVvNqipVY0JAgvL6+QWho2IvWZVt+pu0XDse9jehOqcmZZI83zaSDYuDAnvCtd95/O+Hgwdmz52QuXFQu2qxWzJWP6sZFSeJGu9Ab8jBjWRwueKuyeCKVFV4+NQgHDMJNBv2aR39ZuR2PqaysFBwOR2waVGKA1H2aERA8u9z9bw/PcbqcT+Tn51++cGE5WC3Ie4xESdAnllkt0Yh3YQ24Cnq9TsY1n4ZW4Eb5GAHKcbyyysBI9YqVvctkNHqYygpPA+4UWo3QIPzC8xayINxeXc1X2+3yaDZsTQTSTkFUBPxTNtPcevf9twPA99nSpJRGJz/Vb1WmvMlsKuMFgR9WqQJxpkwpl5Odkxlpj/Bw11JIy1zWm8Es3HBbOLChyZCZkQF6vSHtFZ6qfepeLzTs3YdBOAQH4XgMBuE1NckJwk9bBUGw1N84/FT7jfdm6vp7OZ1OT/1+JdiPBmo18TqRlAH4hu0jlWWecJxEJQCdXmc4B4DqlML94eddbJg0Gg3ncIRgpi4Kw5D6Cg8B69HY1ARHDh9p1AnCv//6UcdzqRKEn9YKogJnoLIypRxlNEiFIDCWSEWFJ+wYzmQyGzMtGbYHN6dYED4hFGTsoIMdTyM5GgAqKio4APuorlJWNvpFBurr62lZWdmolD4dBK4yxYLw4TDBFeR0Q+oqfHl5ObWnYBCuQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aIBUwf8HGS4G5IAQMAYAAAAASUVORK5CYII="},{kind:"Putter",name:"\uD37C\uD130",speed:9,launch:0,rpm:0,length:.86,plane:74,back:24,carry:0,total:0,ladies:0,icon:"data:image/png;base64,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"}];var X_=new L;var ib=new L(0,1,0);var Nv=Math.PI/180,uo=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Bd(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength),t=16;function i(){return t+=4,e.getFloat32(t-4,!0)}function s(){return t+=4,e.getInt32(t-4,!0)}function r(){let T=-i();return new L(i(),0,T)}let o=r(),a=r(),l=e.getInt32(4,!0),c=e.getFloat32(8,!0),h=Array.from({length:s()},r),u=Array.from({length:s()},()=>{let T=r();return T.y=i(),{pos:T,r:i(),stem:i(),width:i(),base:i(),height:i(),round:s()}}),p=s(),d=s(),g=s(),x=s(),m=new Float32Array(g*x),f=new Uint8Array(g*x);for(let T=0;T<m.length;T++)m[T]=s()/1e3,f[T]=n[t++];function A({x:T,z:y}){if(zc(T,y)<15)return 4;let v=Math.round(-y)-p,R=Math.round(T)-d,D=v<0||v>=g||R<0||R>=x?18:f[R*g+v];return D===4?3:D}function S({x:T,z:y}){if(zc(T,y)<15)return sr(T,y);let v=uo(-y-p,0,g-1.0001),R=uo(T-d,0,x-1.0001),D=(v|0)+(R|0)*g,N=m[D],z=m[D+1],B=m[D+g],k=m[D+g+1];return v%=1,R%=1,v+R<=1?N+(z-N)*v+(B-N)*R:k+(z-k)*(1-R)+(B-k)*(1-v)}function M({x:T,z:y}){return zc(T,y)<15?Fd(T,y):new L(S({x:T+.15,z:y})-S({x:T-.15,z:y}),0,S({x:T,z:y+.15})-S({x:T,z:y-.15})).divideScalar(.3)}let _=new Map,w=(T,y)=>Math.floor(T/12)*4096+Math.floor(y/12);for(let T of u){let{pos:y,width:v}=T;for(let R=Math.floor((y.x-v)/12);R<=Math.floor((y.x+v)/12);R++)for(let D=Math.floor((y.z-v)/12);D<=Math.floor((y.z+v)/12);D++){let N=R*4096+D;_.has(N)||_.set(N,[]),_.get(N).push(T)}}function C(T){let y=_.get(w(T.x,T.z));if(y)for(let{pos:v,r:R,stem:D,width:N,base:z,height:B,round:k}of y){let Y=T.x-v.x,H=T.z-v.z,j=Y*Y+H*H,Z=T.y-z;if(T.y<v.y+D&&j<(R+.03)**2)return j<1e-6?new L(0,0,1):new L(Y,0,H).normalize();if(k){if(j+Z*Z<N*N)return new L(Y,Z,H).normalize()}else if(Z>=0&&Z<B&&j<(N*(1-Z/B))**2)return new L(Y,.4*Math.sqrt(j),H).normalize()}}return o.y=S(o),{hilly:!0,sea:e.getFloat32(12,!0)>-900,par:l,length:c,ladies:a,greenSpeed:1,level:1,treeHit:C,pin:o,route:h,trees:u,x0:p,y0:d,w:g,h:x,z:m,flags:f,surface:A,ground:S,slope:M}}var sb=[.16,.15,.38,.13,.068/.95,.9,1];var Bv={Rough:[6392374],Fairway:[8764749],TeeBox:[9751385],Green:[7586386,7383109],Bunkers:[,,6393656],Terrain:[7836739,3891498],Mountains:[6062182,8033438,10400716],Trees:[,2184235,7052866,5079096,16234700,16571366,8435794],"Coastal heath":[4750896,6854965,9678406],"Tee fescue":[5535533,8563784,10735189],Eoksae:[7577165],Islands:[3499330],Sea:13302271,sky:11522032,fog:13425643,sun:16775147},Ov={Rough:[7698488],Fairway:[9085767],TeeBox:[9940305],Green:[7056717,8427842],Bunkers:[,,7700541],Terrain:[9796161,6505508],Mountains:[7689272,9074800,10593203],Trees:[,2184235,14392873,12075551,13711391,15564836,15910707],"Coastal heath":[8667937,12212259,14325554],"Tee fescue":[7558183,11438395,15120729],Eoksae:[11048038,15388064],Islands:[6899238],Sea:16772570,sky:11979230,fog:12766427,sun:16769203,ambient:10063738,intensity:1.25,elevation:36,azimuth:35},Ih={Rough:[10061145],Fairway:[12100459],TeeBox:[13088382],Green:[6066002,10062942],Bunkers:[,,10390108],Terrain:[10325352,5920587],Mountains:[11054520,13423840,15133682],Trees:[,4677972,8416087,10399149,7693140,8878185,6904143],"Maritime pine sprays":[2703165,4219228,12176846,7835268],"Coastal heath":[6839108,8681566,12102278],"Tee fescue":[8416073,11376229,14141599],Eoksae:[11048038,14800325],Islands:[5464665,12239821],Water:[10403281,8418657],Sea:12244991,sky:12899815,fog:14081768,sun:16775922,hemi:11780827,ground:6709586,intensity:1.1,elevation:30,azimuth:20},kv={spring:Bv,summer:{},autumn:Ov,winter:Ih};function Od(n,{course:e,sun:t,light:i}){let s=n.children.find(x=>x.isHemisphereLight),r=n.children.find(x=>x.isAmbientLight),o=n.fog,a=i.clone(),l=t.intensity,c=new Map,h=[];function u(x){c.has(x)||c.set(x,x.clone())}for(let x of[n.background,o.color,s.color,s.groundColor,r.color,t.color])u(x);let p=new Set,d=0;for(let x of e.children){let m=x.name==="SideGreen"?"Green":x.name,f=m==="Mountains",A=!!x.material.uniforms?.base;if(!f&&!A&&!Object.hasOwn(Ih,m))continue;let S=f?d++%3:0;for(let[M,_]of[x.material].flat().entries()){if(p.has(_))continue;p.add(_);let w=A?_.uniforms.base.value:_.color;u(w),h.push((C,T)=>{if(A){C.Sea&&w.multiply(new Fe(C.Sea)),T&&w.multiply(new Fe(4742007));return}let y=C[m]?.[f?S:M];y!==void 0&&w.setHex(y),T&&(f||m==="Islands")&&w.lerp(new Fe(527642),.82),T&&C===Ih&&m==="Water"&&M===0&&w.setHex(6716047)})}}let g=new Xi(527644,220,2400);return(x,m)=>{for(let[A,S]of c)A.copy(S);let f=kv[x];for(let A of h)A(f,m);n.fog=m?g:o,m?(n.background.setHex(330266),s.color.setHex(2699346),s.groundColor.setHex(986898),r.color.setHex(2040110),t.color.setHex(16772551)):f.sky&&(n.background.setHex(f.sky),o.color.setHex(f.fog),t.color.setHex(f.sun),f.hemi&&s.color.setHex(f.hemi),f.ground&&s.groundColor.setHex(f.ground),f.ambient&&r.color.setHex(f.ambient)),t.intensity=m?.85*Math.PI:f.intensity?f.intensity*Math.PI:l,i.copy(a),(m||f.elevation)&&i.set(0,0,1).applyEuler(new Qt(-St.degToRad(m?66:f.elevation),St.degToRad(m?20:-f.azimuth),0,"YXZ")),t.position.copy(t.target.position).addScaledVector(i,24)}}var kd=L;function zv(){let n=new Lt,e=[],t=23,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;for(let c=0;c<260;c++){let h=i()*2*Math.PI,u=.06+i()*.94,p=Math.sqrt(1-u*u);e.push(new kd(Math.sin(h)*p,u,Math.cos(h)*p).multiplyScalar(460))}n.add(new Gr(new at().setFromPoints(e),new Gs({color:14543103,size:1.1,fog:!1,depthWrite:!1})));let s=new ct(new pn(7,36,24),new Ot({color:16774870,fog:!1,depthWrite:!1}));s.position.copy(Ah).multiplyScalar(420),n.add(s);let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d"),a=o.createRadialGradient(128,128,0,128,128,128);for(let[c,h]of[[0,1],[.115,.65],[.16,.26],[.28,.12],[.53,.04],[1,0]])a.addColorStop(c,"rgba(176,209,255,"+h+")");o.fillStyle=a,o.fillRect(0,0,256,256);let l=new yi(new ni({map:new Mi(r),blending:wi,depthWrite:!1,fog:!1}));return l.position.copy(s.position),l.scale.set(116,116,1),n.add(l),n.traverse(c=>c.renderOrder=-10),n}function Vv(n){let e=new Lt,t=n.route,i=new Yi(.22,.22,17,6),s=new mn({color:5856353}),r=new Bn(2.6,1.2),o=new Ot({color:16775131,side:xt}),a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);for(let[d,g]of[[0,1],[.12,.56],[.35,.14],[1,0]])c.addColorStop(d,"rgba(255,243,208,"+g+")");l.fillStyle=c,l.fillRect(0,0,64,64);let h=new ni({map:new Mi(a),blending:wi,depthWrite:!1,fog:!1}),u=20,p=0;for(let d=1;d<t.length;d++){let g=t[d-1],x=t[d].clone().sub(g),m=x.length();x.normalize();let f=new kd(-x.z,0,x.x);for(;u<=p+m;u+=70){let A=g.clone().addScaledVector(x,u-p);for(let S of[-1,1]){let M=A.clone().addScaledVector(f,S*34);M.y=n.ground(M)-.2;let _=new ct(i,s),w=new ct(r,o);_.position.copy(M),_.position.y+=8.5;let C=f.clone().multiplyScalar(-S).setY(-.45).normalize();w.position.copy(M).addScaledVector(C,.25),w.position.y+=17.2,w.lookAt(w.position.clone().add(C));let T=new yi(h);T.position.copy(w.position),T.scale.set(8,8,1),e.add(_,w,T)}}p+=m}return e}function zd(n,e,t,{course:i,sun:s,light:r},o,a,l=!1){let c=i.children.map(m=>m.material.uniforms).filter(m=>m?.moonlit);e.hasTide=c.length>0;let h=Od(n,{course:i,sun:s,light:r}),u=zv(),p=Vv(e);if(e.hasTide){let m=new ct(new pn(3e3,32,20),new Jt({uniforms:{top:{value:n.background},moonlit:c[0].moonlit,source:c[0].source},depthWrite:!1,side:Dt,vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,fragmentShader:`varying vec3 ray;uniform vec3 top,source;uniform float moonlit;
    void main(){
     vec3 r=normalize(ray);
     float haze=exp(-max(0.,r.y)*5.);
     float glow=pow(max(dot(source,r),0.),20.);
     vec3 horizon=mix(vec3(.88,.93,1.),vec3(.027,.061,.135),moonlit);
     vec3 tint=mix(top*vec3(.52,.75,1.),horizon,haze);
     tint+=glow*mix(vec3(.36,.28,.17),vec3(.018,.032,.065),moonlit);
     gl_FragColor=vec4(tint,1.);
     #include <colorspace_fragment>
    }`}));m.frustumCulled=!1,m.renderOrder=-20,n.add(m)}n.add(u,p);let d,g;function x(){let m=Ni(),f=l?e.look:o,A=Ao(m,f),S=wo(m,f);if(A===d&&S===g)return;let M=A!==d;h(S,A);for(let w of c)w.source.value.copy(A?Ah:r).normalize(),w.moonlit.value=A?1:0;g=e.season=S,e.night=A,t.dataset.season=S,u.visible=p.visible=A,t.dataset.look=A?"night":"day";let _=d===void 0;d=A,_||(a(),M&&e.lookChanged?.(A),e.relit?.())}return x(),l?{sky:u,update:x}:(setInterval(x,1e4),document.addEventListener("visibilitychange",()=>{document.hidden||x()}),window.addEventListener("pageshow",x),u)}function Vd(n,e){let t=n.getObjectByName("Lighthouse");if(!t)return;let i=t.geometry,s=i.groups.find(g=>g.materialIndex===2);if(!s?.count)return;let r=new fn,o=new L;for(let g=s.start;g<s.start+s.count;g++)r.expandByPoint(o.fromBufferAttribute(i.attributes.position,i.index.getX(g)));let a=t.localToWorld(r.getCenter(new L)),l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d");c.translate(128,128);let h=c.createRadialGradient(0,0,0,0,0,128);for(let[g,x]of[[0,1],[.13,.95],[.25,.45],[.52,.12],[1,0]])h.addColorStop(g,"rgba(255,220,130,"+x+")");c.fillStyle=h,c.fillRect(-128,-128,256,256),c.fillStyle="#fff4c9";for(let[g,x]of[[126,15],[15,126],[38,38]])c.beginPath(),c.moveTo(g,0),c.lineTo(0,x),c.lineTo(-g,0),c.lineTo(0,-x),c.fill();let u=new yi(new ni({map:new Mi(l),fog:!1,blending:wi,depthWrite:!1}));e.add(u);let p=new L;function d(g,x,m){if(u.visible=!1,!m||(g.updateMatrixWorld(),o.copy(a).project(g),Math.abs(o.x)>1.2||Math.abs(o.y)>1.2||Math.abs(o.z)>1))return 0;p.subVectors(g.position,a);let f=p.length(),A=x*Math.PI/5-Math.atan2(p.x,-p.z),S=Math.asin(Math.abs(Math.sin(A)))*180/Math.PI,M=Math.max(0,1-S/14)**2,_=Math.max(.9,f*.006)*(1+9*M);return u.position.copy(a).addScaledVector(p.normalize(),Math.min(2,f*.1)),u.scale.setScalar(2*_),u.material.rotation=M*Math.PI/4,u.visible=!0,M}return{lamp:a,update:d}}var Hd=n=>n*n*(3-2*n);function Hv(n){let e=n%4;return e<1.1?[0,Hd(e/1.1)]:e<1.28?[1,1-(e-1.1)/.18]:e<1.8?[2,1-((1.8-e)/.52)**2]:e<2.8?[2,1]:[2,1-Hd((e-2.8)/1.2)]}function Gd(n){return new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=()=>{i.remove(),e()},i.onerror=()=>{i.remove(),t(Error(n))},document.head.append(i)})}function Gv(n){let e=new Set;n.traverse(t=>{t.shadow?.dispose(),t.isInstancedMesh&&t.dispose(),t.geometry?.dispose();for(let i of[t.material].flat())!i||e.has(i)||(e.add(i),i.map?.dispose(),i.uniforms?.depthMap?.value?.dispose(),i.dispose())})}function Wd(n,e){let t=new Cc({canvas:n,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Ra;let i=new Bt(38,1,.08,3200),s=new L,r=[];window.loungeDrivers=[];let o,a,l,c,h,u,p,d,g=-1,x,m=!1,f=!0,A=0,S=0,M;function _(){let y=n.clientWidth,v=n.clientHeight;!y||!v||(t.setPixelRatio(Math.min(1.5,devicePixelRatio)),t.setSize(y,v,!1),i.aspect=y/v,i.fov=36,i.updateProjectionMatrix())}new ResizeObserver(_).observe(n);function w(y){if(M=0,!f||document.hidden||!d||(M=requestAnimationFrame(w),y-S<32))return;A+=Math.min(.1,(y-S)/1e3),S=y,d.animate(0,...Hv(A)),Sd(d.player,c.season);let v=(150+A*9)*Math.PI/180,R=Math.max(5.9,2/Math.sin(Math.atan(i.aspect*Math.tan(i.fov*Math.PI/360))));i.position.set(Math.cos(v)*R,1,Math.sin(v)*R).add(s),i.position.y=Math.max(i.position.y,c.ground(i.position)+.65),i.lookAt(s),l.clock.value=A,h.sky.position.copy(i.position),u?.update(i,A,h.sky.visible),o(A,h.sky.visible),p.update(i,A,4.8,!1,h.sky.visible),t.render(a,i)}function C(){f&&!document.hidden&&!M&&d&&(S=performance.now()-34,M=requestAnimationFrame(w))}new IntersectionObserver(([y])=>{f=y.isIntersecting,C()}).observe(n),document.addEventListener("visibilitychange",C),window.addEventListener("pageshow",C);async function T(){if(!m){m=!0;try{for(;x;){let{id:y,sex:v}=x;if(g===y&&r[v]&&d===r[v]){c.look=x.look,h.update();break}e.textContent="\uCCAB \uD2F0 \uC900\uBE44 \uC911\u2026";let R=g!==y;await Promise.all([R&&Gd("holes/"+y+"_01.js"),!r[v]&&Gd("menu/driver_"+v+".js")]);let[D,N,z]=R?window.golfHole:[];delete window.golfHole;let[B,k,Y]=await Promise.all([R&&bo(N),R&&bo(z),!r[v]&&bo(window.loungeDrivers[v])]);if(delete window.loungeDrivers[v],Y&&(r[v]=ir(new ti,Y)),x.id!==y||x.sex!==v)continue;d?.player.removeFromParent(),R&&(a&&Gv(a),a=new ti,Nd(D),c=Bd(new Uint8Array(B)),c.look=x.look,l=ir(a,k),h=zd(a,c,n,l,null,C,!0),u=Vd(l.course,a),o=fd(a,c),p=bd(a,l.course,c),g=y),d=r[v],a.add(d.player);let H=v?c.ladies.clone():new L;H.y=c.ground(H),d.player.position.copy(H),s.copy(H).add(new L(-1.1,.94,0)),l.sun.target.position.copy(s),l.sun.position.copy(s).addScaledVector(l.light,24),A=0,_(),C(),n.dataset.golfer=String(v),n.dataset.course=String(y),e.textContent=""}}catch(y){console.error(y),e.textContent="\uBBF8\uB9AC\uBCF4\uAE30\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4"}finally{m=!1}}}return(y,v,R)=>{x={id:y,sex:v,look:R},T()}}var Xd=[[0,"~ \uACE8\uD504\uAC00 \uC88B\uC544 ~"],[16,"\uC8FC\uB9D0 \uC0C8\uBCBD \uB2E4\uC12F \uC2DC \uC54C\uB78C\uC774 \uC6B8\uB9AC\uBA74"],[23,"\uC878\uB9B0 \uB208 \uBE44\uBE44\uBA70 \uACE8\uD504\uBC31\uC744 \uBA54\uB124"],[30,"\uD2F0\uC0F7\uC740 \uD798\uCC28\uAC8C \uACF5\uC740 \uC0B0\uC73C\uB85C"],[37.5,"\uC624\uB298\uB3C4 \uC678\uCE58\uB124 \uBF40~\uC62C"],[42,"\uB098\uC774\uC2A4 \uC0F7~ \uAD7F \uC0F7\uC774\uC57C~"],[45,"\uBA40\uB9AC\uAC74 \uD55C \uBC88\uB9CC \uBD10\uC8FC\uC138\uC694~"],[50,"\uB4DC\uB77C\uC774\uBC84\uB294 \uC1FC \uD37C\uD305\uC740 \uB3C8"],[54.5,"\uADF8\uB798\uB3C4 \uC88B\uC544 \uACE8\uD504\uAC00 \uC88B\uC544~"],[61,"\uADF8\uB9B0 \uC704\uC5D0 \uC11C\uBA74 \uC190\uC774 \uB5A8\uB824\uC640"],[68,"1\uBBF8\uD130 \uD37C\uD305\uC774 \uC65C \uC774\uB9AC \uBA3C\uAC00"],[75,"\uC624\uCF00\uC774 \uD55C\uB9C8\uB514\uC5D0 \uC6C3\uC74C\uAF43 \uD53C\uACE0"],[83,"\uBC84\uB514 \uD558\uB098\uBA74 \uC624\uB298\uC740 \uB0B4\uAC00 \uC655\uC774\uB2E4"],[91,"\uC778\uC0DD\uB3C4 \uACE8\uD504\uCC98\uB7FC OB\uB3C4 \uB098\uACE0"],[95,"\uBC99\uCEE4\uC5D0 \uBE60\uC838\uC11C \uD5E4\uB9E4\uB358 \uB0A0\uB3C4"],[98,"\uD568\uAED8 \uAC77\uB358 \uCE5C\uAD6C\uAC00 \uC788\uC5B4 \uC6C3\uC5C8\uC9C0"],[102,"\uB2E4\uC2DC \uCE58\uBA74 \uB3FC \uAD1C\uCC2E\uC544 \uAD1C\uCC2E\uC544"],[106,"\uB098\uC774\uC2A4 \uC0F7~ \uAD7F \uC0F7\uC774\uC57C~"],[109,"\uC624\uB298\uC758 \uBC31\uB3CC\uC774\uB3C4 \uB0B4\uC77C\uC740 \uC2F1\uAE00"],[113,"\uB4DC\uB77C\uC774\uBC84\uB294 \uC1FC \uD37C\uD305\uC740 \uB3C8"],[117,"\uADF8\uB798\uB3C4 \uC88B\uC544 \uACE8\uD504\uAC00 \uC88B\uC544~"],[127,"\uB2E4\uC74C \uC8FC\uC5D0 \uB610 \uB9CC\uB098\uC694"],[133,"\uB098\uC774\uC2A4 \uC0F7!"],[138,"\uB2E4\uC74C \uC8FC\uC5D0 \uB610 \uB9CC\uB098\uC694"],[141,"\uB098\uC774\uC2A4 \uC0F7!"]];var rr=n=>[Math.floor(n.ladies/10)*5,Math.ceil(n.total*1.3/5)*5],Vc=(n,e)=>e?n.ladies:n.total;function Yd(n,e,t,i){if(!(Number(n)>0))return i;let s=uo(Math.round(+n),...rr(e));return s===Vc(e,t)?0:s}function qd(){try{let n=JSON.parse(localStorage.getItem("golf.metres.v1"));if(Array.isArray(n)&&n.length===10&&n.every((e,t)=>!e||Number.isInteger(e)&&e>=rr(ci[t])[0]&&e<=rr(ci[t])[1]))return n}catch{}return Array(10).fill(0)}var Ii=[{id:"charm_bunny",price:2e4,name:"\uD1A0\uB07C \uD0A4\uB9C1",kind:"Charm",Control:.08,Main:[.97,.97,.97],Accent:[1,.62,.7],Face:"bunny",RcLong:!1},{id:"charm_bear",price:3e4,name:"\uACF0\uB3CC\uC774 \uD0A4\uB9C1",kind:"Charm",Putt:.12,Main:[.45,.3,.2],Accent:[1,.62,.7],Face:"bear",RcLong:!1},{id:"charm_cat",price:4e4,name:"\uACE0\uC591\uC774 \uD0A4\uB9C1",kind:"Charm",Distance:.008,Control:.04,Main:[.98,.62,.25],Accent:[1,1,1],Face:"cat",RcLong:!1},{id:"towel_smile",price:2e4,name:"\uC2A4\uB9C8\uC77C \uACE8\uD504 \uD0C0\uC6D4",kind:"Towel",Spin:.06,Main:[.33,.33,.36],Accent:[1,.85,.15],Face:"smile",RcLong:!1},{id:"towel_pink",price:3e4,name:"\uD551\uD06C \uACE8\uD504 \uD0C0\uC6D4",kind:"Towel",Spin:.04,Control:.04,Main:[.96,.55,.68],Accent:[1,.85,.15],Face:"smile",RcLong:!1},{id:"tee_wood",price:1e4,name:"\uC6D0\uBAA9 \uD2F0",kind:"Tee",TeeDistance:.04,Main:[.8,.62,.4],Accent:[1,1,1],Face:"",RcLong:!1},{id:"tee_pink",price:3e4,name:"\uD615\uAD11 \uD551\uD06C \uB871\uD2F0",kind:"Tee",TeeDistance:.025,Main:[1,.25,.65],Accent:[1,1,1],Face:"",RcLong:!1},{id:"tee_sky",price:2e4,name:"\uD558\uB298\uC0C9 \uD2F0",kind:"Tee",TeeDistance:.016,Control:.04,Main:[.45,.78,1],Accent:[1,1,1],Face:"",RcLong:!1},{id:"marker_bunny",price:1e4,name:"\uD1A0\uB07C \uBCFC\uB9C8\uCEE4",kind:"Marker",Putt:.08,Main:[.97,.97,.97],Accent:[1,.62,.7],Face:"bunny",RcLong:!1},{id:"marker_bear",price:2e4,name:"\uACF0\uB3CC\uC774 \uBCFC\uB9C8\uCEE4",kind:"Marker",Putt:.1,Main:[.45,.3,.2],Accent:[1,.62,.7],Face:"bear",RcLong:!1},{id:"marker_cat",price:3e4,name:"\uACE0\uC591\uC774 \uBCFC\uB9C8\uCEE4",kind:"Marker",Putt:.12,Main:[.98,.62,.25],Accent:[1,1,1],Face:"cat",RcLong:!1},{id:"ball_distance",price:4e4,name:"\uB514\uC2A4\uD134\uC2A4 \uBCFC",kind:"Ball",Distance:.02,Spin:-.1,Main:[1,1,1],Accent:[.15,.35,.85],Face:"ball",RcLong:!1},{id:"ball_tour",price:5e4,name:"\uD22C\uC5B4 \uBCFC",kind:"Ball",Spin:.1,Control:.05,Main:[1,1,1],Accent:[.1,.1,.12],Face:"ball",RcLong:!1},{id:"ball_premium",price:8e4,name:"\uD504\uB9AC\uBBF8\uC5C4 \uD22C\uC5B4 \uBCFC",kind:"Ball",Distance:.02,Spin:.06,Control:.03,Main:[1,1,1],Accent:[.85,.15,.15],Face:"ball",RcLong:!1},{id:"ball_yellow",price:2e4,name:"\uD615\uAD11 \uC610\uB85C \uBCFC",kind:"Ball",Distance:.012,Main:[.95,1,.25],Accent:[.2,.2,.2],Face:"ball",RcLong:!1},{id:"boost_ginseng",price:3e4,name:"\uD64D\uC0BC \uC2A4\uD2F1",kind:"Boost",Power:.03,Main:[.55,.1,.12],Accent:[.95,.78,.3],Face:"ginseng",RcLong:!1},{id:"boost_banana",price:5e3,name:"\uBC14\uB098\uB098",kind:"Boost",Power:.19,Gain:.2,Main:[1,.86,.22],Accent:[.45,.32,.12],Face:"banana",RcLong:!1},{id:"rc_ball",price:4e4,name:"RC \uBCFC",kind:"Rc",Main:[1,1,1],Accent:[.95,.25,.2],Face:"rc",RcLong:!1},{id:"rc_ball_long",price:8e4,name:"\uB871\uBC30\uD130\uB9AC RC \uBCFC",kind:"Rc",Main:[1,1,1],Accent:[.2,.5,.95],Face:"rc",RcLong:!0},{id:"makgeolli",price:1e4,name:"\uB9C9\uAC78\uB9AC \uD55C \uC794",kind:"Drink",Main:[.96,.95,.88],Accent:[.15,.55,.3],Face:"makgeolli",RcLong:!1},{id:"drv_basic",price:0,name:"\uAE30\uBCF8 \uB4DC\uB77C\uC774\uBC84",kind:"Driver",Main:[.5,.52,.56],Accent:[.9,.9,.9],Face:"",RcLong:!1,soundText:"\uBB34\uB09C\uD558\uACE0 \uBB35\uC9C1\uD55C '\uAE61'",sound:"drv_basic"},{id:"drv_lime",price:12e4,name:"\uB77C\uC784 \uB4DC\uB77C\uC774\uBC84",kind:"Driver",Distance:.006,Control:.12,Main:[.12,.12,.13],Accent:[.72,.95,.18],Face:"",RcLong:!1,soundText:"\uB0AE\uACE0 \uC6B8\uB9BC \uC788\uB294 '\uD241~'",sound:"drv_lime"},{id:"drv_aero",price:14e4,name:"\uC5D0\uC5B4\uB85C \uB4DC\uB77C\uC774\uBC84",kind:"Driver",Distance:.01,Control:.08,Main:[.14,.16,.22],Accent:[.25,.58,.98],Face:"",RcLong:!1,soundText:"\uB0AE\uACE0 \uB2E8\uB2E8\uD558\uAC8C \uB04A\uC5B4\uC9C0\uB294 '\uD0C1'",sound:"drv_aero"},{id:"drv_crown",price:16e4,name:"\uD06C\uB77C\uC6B4 \uB4DC\uB77C\uC774\uBC84",kind:"Driver",Distance:.014,Control:.03,Spin:-.06,Main:[.09,.09,.1],Accent:[.86,.86,.9],Face:"",RcLong:!1,soundText:"\uB610\uB837\uD55C \uC911\uC74C\uC5D0 \uC801\uB2F9\uD55C \uC6B8\uB9BC",sound:"drv_crown"},{id:"drv_carbon",price:18e4,name:"\uCE74\uBCF8 \uB4DC\uB77C\uC774\uBC84",kind:"Driver",Distance:.012,Control:.1,Main:[.93,.94,.96],Accent:[.2,.36,.78],Face:"",RcLong:!1,soundText:"\uB192\uACE0 \uAE38\uAC8C \uC6B8\uB9AC\uB294 '\uD305~'",sound:"drv_carbon"},{id:"iron_basic",price:0,name:"\uAE30\uBCF8 \uC544\uC774\uC5B8",kind:"Irons",Main:[.62,.64,.68],Accent:[.45,.47,.5],Face:"",RcLong:!1,soundText:"\uAE54\uB054\uD558\uAC8C \uB9DE\uB294 '\uB531'",sound:"iron_basic"},{id:"iron_lime",price:11e4,name:"\uB77C\uC784 \uC544\uC774\uC5B8",kind:"Irons",Distance:.008,Control:.1,Main:[.8,.82,.86],Accent:[.62,.88,.15],Face:"",RcLong:!1,soundText:"\uBD80\uB4DC\uB7FD\uACE0 \uBB35\uC9C1\uD55C \uC190\uB9DB",sound:"iron_lime"},{id:"iron_aero",price:13e4,name:"\uC5D0\uC5B4\uB85C \uC544\uC774\uC5B8",kind:"Irons",Distance:.014,Control:.05,Spin:-.03,Main:[.78,.8,.85],Accent:[.25,.58,.98],Face:"",RcLong:!1,soundText:"\uBC1D\uACE0 \uB610\uB837\uD55C '\uB531'",sound:"iron_aero"},{id:"iron_crown",price:14e4,name:"\uD06C\uB77C\uC6B4 \uC544\uC774\uC5B8",kind:"Irons",Distance:.008,Control:.06,Spin:.06,Main:[.84,.85,.88],Accent:[.12,.12,.14],Face:"",RcLong:!1,soundText:"\uB2E8\uB2E8\uD558\uACE0 \uC9E7\uAC8C \uB04A\uAE30\uB294 '\uD1A1'",sound:"iron_crown"},{id:"iron_carbon",price:15e4,name:"\uCE74\uBCF8 \uC544\uC774\uC5B8",kind:"Irons",Distance:.012,Control:.06,Spin:.03,Main:[.86,.87,.9],Accent:[.2,.36,.78],Face:"",RcLong:!1,soundText:"\uACBD\uCF8C\uD558\uACE0 \uC9E7\uC740 '\uCC29'",sound:"iron_carbon"},{id:"putt_basic",price:0,name:"\uAE30\uBCF8 \uD37C\uD130",kind:"Putter",Main:[.55,.57,.6],Accent:[.9,.9,.9],Face:"",RcLong:!1,soundText:"\uBD80\uB4DC\uB7EC\uC6B4 '\uD1A1'",sound:"putt_basic"},{id:"putt_lime",price:9e4,name:"\uB77C\uC784 \uD37C\uD130",kind:"Putter",Putt:.1,Main:[.7,.55,.3],Accent:[.72,.95,.18],Face:"",RcLong:!1,soundText:"\uB9D1\uAC8C \uC6B8\uB9AC\uB294 '\uD551~'",sound:"putt_lime"},{id:"putt_aero",price:1e5,name:"\uC5D0\uC5B4\uB85C \uD37C\uD130",kind:"Putter",Putt:.12,Main:[.15,.15,.17],Accent:[.95,.95,.95],Face:"",RcLong:!1,soundText:"\uC778\uC11C\uD2B8\uC758 \uBD80\uB4DC\uB7EC\uC6B4 '\uD1A1'",sound:"putt_aero"},{id:"putt_carbon",price:12e4,name:"\uCE74\uBCF8 \uD37C\uD130",kind:"Putter",Putt:.15,Main:[.92,.92,.94],Accent:[.85,.15,.15],Face:"",RcLong:!1,soundText:"\uBB35\uC9C1\uD55C \uB9D0\uB81B\uC758 '\uD241'",sound:"putt_carbon"},{id:"putt_melody",price:13e4,name:"\uB77C\uC784 \uBA5C\uB85C\uB514 \uD37C\uD130",kind:"Putter",Putt:.12,Main:[.8,.7,.4],Accent:[.72,.95,.18],Face:"",RcLong:!1,soundText:"\uC885\uCC98\uB7FC \uC6B8\uB9AC\uB294 '\uB561~'",sound:"putt_melody"},{id:"putt_balance",price:15e4,name:"\uBC38\uB7F0\uC2A4 \uD37C\uD130",kind:"Putter",Putt:.2,Main:[.12,.12,.13],Accent:[.95,.55,.15],Face:"",RcLong:!1,soundText:"\uB2E8\uB2E8\uD558\uACE0 \uC9E7\uC740 '\uD0C1'",sound:"putt_balance"},{id:"putt_crown",price:16e4,name:"\uD06C\uB77C\uC6B4 \uD37C\uD130",kind:"Putter",Putt:.16,Main:[.82,.83,.86],Accent:[.12,.12,.14],Face:"",RcLong:!1,soundText:"\uBC00\uB9C1 \uD398\uC774\uC2A4\uC758 \uB610\uB837\uD55C '\uB531' \xB7 \uAD6C\uB974\uB294 \uC18C\uB9AC",sound:"putt_crown"},{id:"iron_forge",price:17e4,name:"\uBE14\uB8E8 \uD3EC\uC9C0 \uC544\uC774\uC5B8",kind:"Irons",Distance:.004,Control:.04,Spin:.1,Main:[.88,.89,.92],Accent:[.14,.3,.82],Face:"",RcLong:!1,soundText:"\uB9D1\uACE0 \uAE38\uAC8C \uC6B8\uB9AC\uB294 \uB2E8\uC870 \uC190\uB9DB",sound:"iron_forge"}];var ce=(n,e,t,i=1)=>"rgba("+[n*255,e*255,t*255,i].join(",")+")",Ph=(n,e)=>ce(...n.map(t=>t*e)),Kd=n=>Array.isArray(n)?ce(...n):n;function le(n,e,t,i,s){n.fillStyle=Kd(s),n.beginPath(),n.arc(e,t,i/2,0,Math.PI*2),n.fill()}function Ue(n,e,t,i,s,r){n.fillStyle=Kd(r),n.fillRect(e,t,i,s)}function Dh(n,e=!1){let t=document.createElement("canvas");t.width=t.height=192,t.dataset.art=n.id,t.setAttribute("aria-hidden","true");let i=t.getContext("2d");return e?Wv(i,n):Qd(i,n),t}function Jd(n,e,t,i,s,r,o){let a=o*.62;e=="bunny"?(le(n,s-a*.25,r-a*.62,a*.36,t),le(n,s+a*.25,r-a*.62,a*.36,t),le(n,s-a*.25,r-a*.66,a*.18,i),le(n,s+a*.25,r-a*.66,a*.18,i)):(e=="bear"||e=="cat")&&(le(n,s-a*.36,r-a*.38,a*.38,t),le(n,s+a*.36,r-a*.38,a*.38,t),le(n,s-a*.36,r-a*.38,a*.18,e=="cat"?ce(1,.75,.8):ce(.3,.2,.12)),le(n,s+a*.36,r-a*.38,a*.18,e=="cat"?ce(1,.75,.8):ce(.3,.2,.12))),le(n,s,r,a,t),e=="bear"&&le(n,s,r+a*.14,a*.36,ce(.95,.88,.78)),le(n,s-a*.2,r-a*.04,a*.1,ce(.12,.1,.1)),le(n,s+a*.2,r-a*.04,a*.1,ce(.12,.1,.1)),le(n,s-a*.3,r+a*.14,a*.16,ce(1,.6,.65,.9)),le(n,s+a*.3,r+a*.14,a*.16,ce(1,.6,.65,.9)),le(n,s,r+a*.1,a*.07,ce(.8,.25,.3))}function Qd(n,e){switch(e.kind){case"Charm":Ue(n,96-192*.02,192*.04,192*.04,192*.22,ce(1,.6,.2)),Jd(n,e.Face,e.Main,e.Accent,96,96+192*.1,192*.8);break;case"Marker":le(n,96,96,192*.78,ce(.78,.78,.82)),Jd(n,e.Face,e.Main,e.Accent,96,96+192*.05,192*.62);break;case"Towel":Ue(n,96-192*.3,96-192*.18,192*.6,192*.6,e.Main),Ue(n,96-192*.26,96-192*.14,192*.52,192*.52,Ph(e.Main,1.15)),le(n,96,96-192*.3,192*.2,e.Accent),le(n,96-192*.035,96-192*.32,192*.03,"black"),le(n,96+192*.035,96-192*.32,192*.03,"black");break;case"Ball":le(n,96,96,192*.62,ce(.55,.55,.58)),le(n,96,96,192*.58,e.Main);for(let r=0;r<7;r++){let o=r*.9;le(n,96+Math.cos(o)*192*.16,96+Math.sin(o)*192*.16,192*.05,Ph(e.Main,.82))}Ue(n,96-192*.17,96-192*.02,192*.34,192*.05,e.Accent);break;case"Boost":if(e.Face=="banana"){for(let r=0;r<=10;r++){let o=r/10,a=-1.05+2.1*o;le(n,96+Math.sin(a)*192*.3,96+192*.12-Math.cos(a)*192*.3+192*.18,192*(.1+.1*Math.sin(o*Math.PI)),e.Main)}le(n,96-192*.27,96-192*.02,192*.07,e.Accent),le(n,96+192*.27,96-192*.02,192*.07,e.Accent)}else Ue(n,96-192*.12,96-192*.34,192*.24,192*.72,e.Main),Ue(n,96-192*.12,96-192*.4,192*.24,192*.05,Ph(e.Main,.75)),Ue(n,96-192*.12,96-192*.08,192*.24,192*.09,e.Accent),le(n,96,96+192*.18,192*.12,e.Accent);break;case"Rc":Ue(n,96-192*.36,96-192*.3,192*.72,192*.05,ce(.2,.2,.22)),Ue(n,96-192*.025,96-192*.3,192*.05,192*.16,ce(.35,.35,.38)),le(n,96,96-192*.28,192*.08,e.Accent),le(n,96,96+192*.1,192*.52,ce(.55,.55,.58)),le(n,96,96+192*.1,192*.48,e.Main),Ue(n,96+192*.16,96-192*.12,192*.025,192*.2,ce(.25,.25,.28)),le(n,96+192*.172,96-192*.13,192*.06,e.Accent),Ue(n,96-192*.14,96+192*.08,192*.28,192*.04,e.Accent),e.RcLong&&Ue(n,96-192*.14,96+192*.16,192*.28,192*.04,e.Accent);break;case"Drink":Ue(n,96-192*.2,96-192*.16,192*.22,192*.5,e.Main),le(n,96-192*.09,96-192*.16,192*.22,e.Main),Ue(n,96-192*.14,96-192*.36,192*.1,192*.14,e.Main),Ue(n,96-192*.145,96-192*.4,192*.11,192*.07,e.Accent),Ue(n,96-192*.2,96+192*.02,192*.22,192*.12,e.Accent),Ue(n,96+192*.06,96+192*.16,192*.26,192*.14,ce(.82,.68,.32)),le(n,96+192*.19,96+192*.17,192*.24,ce(.9,.76,.38)),le(n,96+192*.19,96+192*.17,192*.17,e.Main);break;case"Driver":Ue(n,96+192*.12,192*.06,192*.035,192*.5,ce(.25,.25,.28)),Ue(n,96+192*.11,192*.04,192*.055,192*.16,ce(.1,.1,.1)),le(n,96-192*.02,96+192*.18,192*.5,ce(.2,.2,.22)),le(n,96-192*.02,96+192*.17,192*.46,e.Main),Ue(n,96-192*.2,96+192*.15,192*.36,192*.05,e.Accent),le(n,96+192*.1,96+192*.04,192*.08,e.Accent);break;case"Putter":Ue(n,96+192*.02,192*.06,192*.035,192*.56,ce(.25,.25,.28)),Ue(n,96+192*.005,192*.04,192*.065,192*.18,ce(.1,.1,.1)),Ue(n,96-192*.24,96+192*.2,192*.36,192*.12,ce(.2,.2,.22)),Ue(n,96-192*.23,96+192*.21,192*.34,192*.1,e.Main),Ue(n,96-192*.12,96+192*.24,192*.12,192*.03,e.Accent);break;case"Irons":for(let r=-1;r<=1;r++){let o=r*192*.17;Ue(n,96+o+192*.05,192*.06,192*.03,192*.52,ce(.25,.25,.28)),Ue(n,96+o+192*.045,192*.04,192*.045,192*.14,ce(.1,.1,.1)),Ue(n,96+o-192*.07,96+192*.16,192*.16,192*.15,e.Main),Ue(n,96+o-192*.06,96+192*.2,192*.09,192*.05,e.Accent)}break;default:Ue(n,96-192*.04,96-192*.2,192*.08,192*.5,e.Main),Ue(n,96-192*.13,96-192*.26,192*.26,192*.08,e.Main),le(n,96,96-192*.36,192*.2,"white");break}}function Hc(n,e,t,i){le(n,e,t,i*.92,ce(.62,.62,.66)),le(n,e,t,i*.86,ce(.97,.97,.95)),le(n,e,t,i*.7,ce(.92,.92,.9))}var Lh=ce(.35,.7,.25),Zd=ce(.85,.15,.1);function Wv(n,e){switch(e.id){case"makgeolli":Qd(n,Ii.find(r=>r.id==="makgeolli"));return;case"beer":{let r=ce(.85,.88,.9);Ue(n,96+192*.14,96-192*.12,192*.14,192*.05,r),Ue(n,96+192*.23,96-192*.12,192*.05,192*.3,r),Ue(n,96+192*.14,96+192*.13,192*.14,192*.05,r),Ue(n,96-192*.22,96-192*.2,192*.4,192*.52,r),Ue(n,96-192*.19,96-192*.14,192*.34,192*.43,ce(.96,.66,.12)),Ue(n,96-192*.19,96-192*.14,192*.07,192*.43,ce(1,.8,.35));for(let o=0;o<5;o++)le(n,96-192*.17+o*192*.085,96-192*.2-o%2*192*.03,192*.15,"white");for(let o=0;o<4;o++)le(n,96-192*.06+o%2*192*.1,96+192*.2-o*192*.08,192*.035,ce(1,.95,.75));break}case"pajeon":{Hc(n,96,96,192),le(n,96,96,192*.66,ce(.9,.68,.28)),le(n,96,96,192*.58,ce(.96,.78,.36));for(let r=0;r<5;r++)le(n,96+Math.cos(r*1.3)*192*.17,96+Math.sin(r*1.3)*192*.15,192*.09,ce(.8,.52,.18));for(let r=0;r<4;r++)Ue(n,96-192*.2+r%2*192*.06,96-192*.16+r*192*.1,192*.32,192*.035,Lh);le(n,96-192*.08,96-192*.04,192*.05,Zd),le(n,96+192*.12,96+192*.12,192*.05,Zd);break}case"dubukimchi":{Hc(n,96,96,192);let r=ce(.99,.97,.9),o=ce(.85,.82,.74);for(let a=0;a<6;a++){let l=Math.PI*(.55+a*.2),c=96+Math.cos(l)*192*.25,h=96+Math.sin(l)*192*.25;Ue(n,c-192*.075,h-192*.065,192*.15,192*.13,o),Ue(n,c-192*.07,h-192*.07,192*.14,192*.12,r)}for(let a=0;a<9;a++)le(n,96+192*.08+Math.cos(a*2.1)*192*.1,96-192*.05+Math.sin(a*2.1)*192*.08,192*.13,a%3==0?ce(.95,.45,.2):ce(.82,.2,.1));for(let a=0;a<5;a++)le(n,96+192*.03+a*192*.04,96-192*.08+a%2*192*.06,192*.025,"white");Ue(n,96+192*.02,96+192*.02,192*.1,192*.025,Lh);break}case"chicken":{Ue(n,96-192*.36,96-192*.1,192*.72,192*.42,ce(.55,.36,.18)),Ue(n,96-192*.33,96-192*.07,192*.66,192*.36,ce(.97,.95,.88));for(let r=0;r<7;r++)le(n,96-192*.22+r*192*.075,96-192*.04-r%2*192*.07,192*.2,r%2==0?ce(.82,.5,.16):ce(.9,.62,.22));le(n,96-192*.12,96+192*.08,192*.22,ce(.78,.45,.14)),Ue(n,96-192*.02,96+192*.06,192*.16,192*.04,ce(.98,.96,.9)),le(n,96+192*.15,96+192*.06,192*.06,ce(.98,.96,.9)),le(n,96+192*.15,96+192*.1,192*.06,ce(.98,.96,.9));for(let r=0;r<6;r++)le(n,96-192*.16+r%3*192*.04,96+192*.04+Math.floor(r/3)*192*.05,192*.03,ce(.95,.75,.35));break}case"pizza":{let r=24,o=96-192*.28,a=192*.62;for(let l=0;l<r;l++){let c=l/r,h=192*.3*(1-c);Ue(n,96-h,o+c*a,h*2,a/r+.5,ce(1,.82,.32))}Ue(n,96-192*.32,o-192*.07,192*.64,192*.09,ce(.82,.52,.2)),le(n,96-192*.32,o-192*.025,192*.09,ce(.82,.52,.2)),le(n,96+192*.32,o-192*.025,192*.09,ce(.82,.52,.2)),le(n,96-192*.12,96-192*.12,192*.13,ce(.78,.16,.12)),le(n,96+192*.1,96-192*.1,192*.13,ce(.78,.16,.12)),le(n,96,96+192*.08,192*.11,ce(.78,.16,.12)),Ue(n,96-192*.04,96-192*.02,192*.08,192*.025,ce(.2,.55,.2)),Ue(n,96+192*.02,96-192*.2,192*.07,192*.025,ce(.2,.55,.2));break}case"jjajang":{le(n,96,96,192*.9,ce(.6,.6,.64)),le(n,96,96,192*.84,ce(.98,.98,.97)),le(n,96,96,192*.66,ce(.95,.86,.5));for(let r=0;r<10;r++)le(n,96+Math.cos(r*.63)*192*.27,96+Math.sin(r*.63)*192*.27,192*.08,ce(.98,.9,.58));le(n,96,96,192*.5,ce(.2,.12,.07)),le(n,96-192*.06,96-192*.06,192*.18,ce(.32,.2,.11)),le(n,96+192*.08,96+192*.06,192*.08,ce(.45,.3,.15));for(let r=0;r<4;r++)Ue(n,96-192*.08+r*192*.035,96-192*.12,192*.025,192*.16,ce(.45,.75,.3));break}case"tteokbokki":{let o=function(a,l,c){let h=38.400000000000006,u=192*.07;c?(Ue(n,a-h*.5,l-u*.5,h,u,r),le(n,a-h*.5,l,u,r),le(n,a+h*.5,l,u,r)):(Ue(n,a-u*.5,l-h*.5,u,h,r),le(n,a,l-h*.5,u,r),le(n,a,l+h*.5,u,r))};Hc(n,96,96,192),le(n,96,96,192*.64,ce(.82,.18,.1)),le(n,96-192*.05,96-192*.05,192*.4,ce(.9,.28,.15));let r=ce(.98,.9,.86);o(96-192*.12,96-192*.1,!0),o(96+192*.1,96-192*.04,!1),o(96-192*.06,96+192*.12,!0),o(96+192*.2,96+192*.12,!0),Ue(n,96-192*.24,96,192*.12,192*.08,ce(.9,.62,.32)),le(n,96+192*.04,96+192*.22,192*.13,"white"),le(n,96+192*.04,96+192*.22,192*.06,ce(1,.8,.2)),Ue(n,96-192*.02,96-192*.2,192*.12,192*.025,Lh);break}case"sundae":{Hc(n,96,96,192);for(let r=0;r<7;r++){let o=57.599999999999994+r%4*192*.13+Math.floor(r/4)*192*.06,a=96-192*.08+Math.floor(r/4)*192*.16;le(n,o,a,192*.16,ce(.2,.1,.12)),le(n,o,a,192*.12,ce(.32,.18,.2)),le(n,o-192*.02,a,192*.03,ce(.62,.5,.5)),le(n,o+192*.02,a+192*.02,192*.025,ce(.62,.5,.5))}le(n,96+192*.24,96-192*.24,192*.16,ce(.7,.7,.74)),le(n,96+192*.24,96-192*.24,192*.11,ce(.9,.85,.8));break}}}var Xv=()=>({cash:2e5,tees:1,hints:3,bag:Object.fromEntries(Ii.filter(n=>!n.price).map(n=>[n.id,1])),worn:{Driver:"drv_basic",Irons:"iron_basic",Putter:"putt_basic"},boost:0,banana:0,drunk:0,used:!1}),Gc=n=>["Drink","Boost","Rc"].includes(n.kind);function jd(n,e,t,i=!1){return!e||!i&&(e.price>n.cash||!Gc(e)&&n.bag[e.id])||!i&&(e.kind==="Tee"||e.kind==="Drink"||e.id==="boost_banana"&&n.banana===t||e.id==="boost_ginseng"&&n.boost>=.06)?!1:(e.kind==="Tee"&&n.tees++,i||(n.cash-=e.price),e.kind==="Boost"?e.id==="boost_banana"?n.banana=t+(i?1:0):n.boost=Math.min(.06,n.boost+e.Power):e.kind==="Drink"?n.drunk=Math.min(3,n.drunk+1):(n.bag[e.id]=e.kind==="Rc"?(n.bag[e.id]||0)+1:1,e.kind!=="Rc"&&(n.worn[e.kind]=e.id)),!0)}function Uh(){let n=Xv();try{let e=JSON.parse(localStorage.getItem("golf.bag.v1"));if(e){for(let t of Ii)Number.isSafeInteger(e.bag[t.id])&&e.bag[t.id]>0&&(n.bag[t.id]=e.bag[t.id]);for(let t of Ii)n.bag[t.id]&&e.worn[t.kind]===t.id&&(n.worn[t.kind]=t.id);n.used=!!e.used}}catch{}return n}function $d({bag:n,worn:e,used:t}){try{localStorage.setItem("golf.bag.v1",JSON.stringify({bag:n,worn:e,used:t}))}catch{}}var cs=n=>document.getElementById(n),Nh=n=>n.toLocaleString("ko-KR")+"\uC6D0",Yv=["\uB4DC\uB77C\uC774\uBC84\xB7\uC544\uC774\uC5B8","\uD37C\uD130","\uC6A9\uD488","\uB0B4 \uAC00\uBC29"],qv=n=>["Driver","Irons"].includes(n.kind)?0:n.kind==="Putter"?1:2,ep=n=>Number(n.toFixed(1))+"%";function tp(n){return n.kind==="Rc"?"\uC9C1\uC811 \uC870\uC885 \xB7 "+(n.RcLong?"200 m \xB7 13\uCD08":"100 m \xB7 6.5\uCD08"):n.kind==="Boost"?(n.Gain?"\uC774\uBC88 \uD640":"\uC774\uBC88 \uB77C\uC6B4\uB4DC")+" \uBE44\uAC70\uB9AC +"+ep((n.Gain||n.Power*1.25)*100):n.kind==="Drink"?"4\uC778 \uB0B4\uAE30 \uC804\uC6A9 \xB7 \uC0C1\uB300\uC758 \uBBF8\uC2A4\uC0F7 \uC99D\uAC00":n.price?[["Distance","\uBE44\uAC70\uB9AC +",125],["TeeDistance","\uD2F0\uC0F7 +",125],["Spin","\uC2A4\uD540 "+(n.Spin>0?"+":""),100],["Control","\uBC29\uD5A5 \uC624\uCC28 \u2212",100],["Putt","\uD37C\uD305 \uC624\uCC28 \u2212",100]].filter(([e])=>n[e]).map(([e,t,i])=>t+ep(n[e]*i)).join(" \xB7 "):"\uAE30\uBCF8 \uD074\uB7FD \xB7 \uBCF4\uC815 \uC5C6\uC74C"}function np(n,{hole:e,update:t,rc:i,canFly:s,voice:r,wallet:o}){let a=cs("popup"),l=cs("choices"),c;function h(d){c?.pause(),!(!d.sound||ms())&&(c=new Audio("audio/sfx_"+d.sound+"_1.mp3"),c.volume=.65,c.play().catch(()=>{}))}function u(){c?.pause(),a.classList.remove("store"),l.replaceChildren()}a.addEventListener("close",()=>{!a.open&&a.classList.contains("store")&&u()}),cs("dismiss").onclick=()=>a.close();function p(d=2,g,x=""){a.classList.add("store"),cs("panelTitle").textContent=d===3?"\uB0B4 \uAC00\uBC29":"\uAC00\uAC8C",cs("cash").textContent=(o||"\uB77C\uC6B4\uB4DC \uC9C0\uAC11")+"  "+Nh(n.cash),l.replaceChildren();let m=(S,M,_=l)=>{let w=document.createElement(S);return w.textContent=M,_.append(w),w};function f(S,M,_){let w=m("button",S,_);return w.onclick=M,w}let A=m("div","");if(Yv.forEach((S,M)=>f(S,()=>{c?.pause(),p(M)},A).setAttribute("aria-pressed",M===d)),g){let S=g,M=n.bag[S.id]||0,_=M&&!Gc(S),w=m("p","");w.append(Dh(S));let C=m("span","",w);m("strong",S.name,C),m("span",tp(S),C),S.sound&&(m("small",S.soundText,C),f(ms()?"\uD0C0\uAD6C\uC74C \uAEBC\uC9D0":"\u25B6 \uD0C0\uAD6C\uC74C \uB2E4\uC2DC \uB4E3\uAE30",()=>h(S),C).disabled=ms());let T=m("footer","");f("\uBAA9\uB85D",()=>p(d),T);let y=d===3&&S.kind==="Rc",v=y?s?.()?"":"\uACBD\uAE30 \uC911 \uB0B4 \uCC28\uB840\uC5D0 \uC774\uB959 \uAC00\uB2A5":_?n.worn[S.kind]===S.id?"\uC0AC\uC6A9 \uC911":"":S.kind==="Drink"?"4\uC778 \uB0B4\uAE30 \uC804\uC6A9":S.kind==="Boost"&&!e?"\uCF54\uC2A4\uC5D0\uC11C \uAD6C\uB9E4 \uD6C4 \uBC14\uB85C \uC0AC\uC6A9":S.id==="boost_banana"&&n.banana===e?"\uC774\uBC88 \uD640 \uC0AC\uC6A9 \uC644\uB8CC":S.id==="boost_ginseng"&&n.boost>=.06?"\uB77C\uC6B4\uB4DC 2\uD68C \uC0AC\uC6A9 \uC644\uB8CC":n.cash<S.price?"\uC794\uC561 \uBD80\uC871":"",R=y?"\uBE44\uD589 \uC120\uD0DD \xD7"+M:_?"\uC7A5\uCC29\uD558\uAE30":Nh(S.price)+" \xB7 "+(S.kind==="Boost"?"\uBC14\uB85C \uBA39\uAE30":S.kind==="Rc"?"\uAC00\uBC29\uC5D0 \uB2F4\uAE30":"\uAD6C\uB9E4 \uBC0F \uC7A5\uCC29"),D=f(v||R,()=>{if(y){s()&&(u(),i(S.id));return}if(_)n.worn[S.kind]=S.id;else if(!jd(n,S,e))return;t(),_||r?.(S.kind==="Boost"?S.id:"shop_thanks"),p(d,void 0,S.name+(S.kind==="Rc"?" \xB7 \uBCF4\uC720 "+n.bag[S.id]+"\uAC1C":S.kind==="Boost"?" \xB7 "+tp(S):" \uC7A5\uCC29 \uC644\uB8CC"))},T);D.id="buy",D.disabled=!!v}else{m("output",x||["\uB4DC\uB77C\uC774\uBC84\uB294 \uC6B0\uB4DC\xB7\uC720\uD2F8\uAE4C\uC9C0, \uC544\uC774\uC5B8\uC740 \uC6E8\uC9C0\uAE4C\uC9C0 \uC801\uC6A9\uB429\uB2C8\uB2E4.","\uD37C\uD130\uB97C \uB20C\uB7EC \uD0C0\uAD6C\uC74C\uACFC \uD37C\uD305 \uC624\uCC28\uB97C \uD655\uC778\uD558\uC138\uC694.",e?"\uD2F0\uB294 \uBC84\uB514\uB97C \uD558\uBA74 \uCE90\uB514\uAC00 \uC120\uBB3C\uD574\uC694.":"\uC7A5\uBE44\uB294 \uAD6C\uB9E4 \uC989\uC2DC \uC7A5\uCC29\uB429\uB2C8\uB2E4. \uC74C\uC2DD\uC740 \uCF54\uC2A4\uC5D0\uC11C \uAD6C\uB9E4\uD558\uC138\uC694.","\uBCF4\uC720\uD55C \uC7A5\uBE44\uB97C \uB20C\uB7EC \uBC14\uAFD4 \uB07C\uC6B0\uC138\uC694."][d]).setAttribute("role","status");let M=m("section",""),_=Ii.filter(w=>d===3?n.bag[w.id]:w.kind!=="Tee"&&qv(w)===d);for(let w of _.sort((C,T)=>+(T.kind==="Rc")-+(C.kind==="Rc"))){let C=f("",()=>{h(w),p(d,w)},M);C.dataset.item=w.id,C.append(Dh(w)),m("span",w.name,C);let T=n.worn[w.kind]===w.id,y=n.bag[w.id];C.classList.toggle("worn",T),m("small",T?"\u2713 \uC0AC\uC6A9 \uC911":w.kind==="Rc"&&d===3?"\uBCF4\uC720 \xD7"+y:y&&!Gc(w)?"\uBCF4\uC720":w.kind==="Drink"?"4\uC778 \uB0B4\uAE30 \uC804\uC6A9":Nh(w.price),C)}}e&&m("small","\uD2F0 "+n.tees+"\uAC1C \xB7 \uD78C\uD2B8 "+n.hints+"\uD68C"+(n.boost?" \xB7 \uD64D\uC0BC "+Math.round(n.boost/.03)+"/2":"")+(n.banana===e?" \xB7 \uBC14\uB098\uB098 \uC0AC\uC6A9 \uC911":"")),a.open||a.showModal(),a.scrollTop=0}cs("shop").onclick=()=>p(),cs("gear").onclick=()=>p(3)}var we=n=>document.getElementById(n),cn=new Audio("audio/theme.mp3");cn.loop=!0;cn.volume=.6;var or=ms(),Wc;function Xc(){let n=!cn.paused&&!or;we("music").textContent=n?"\u2161":"\u25B6",we("music").setAttribute("aria-label",n?"\uD14C\uB9C8\uACE1 \uB044\uAE30":"\uD14C\uB9C8\uACE1 \uC7AC\uC0DD"),we("lyric").textContent=n?Xd.findLast(([e])=>cn.currentTime>=e)?.[1]||"\uACE8\uD504\uAC00 \uC88B\uC544":or?"\uACE8\uD504\uAC00 \uC88B\uC544 \xB7 \uC18C\uB9AC \uAEBC\uC9D0":"\uACE8\uD504\uAC00 \uC88B\uC544 \xB7 \uB20C\uB7EC\uC11C \uB4E3\uAE30"}function lr(){!or&&!document.hidden&&cn.paused&&cn.play().catch(Xc)}for(let n of["playing","pause","timeupdate"])cn.addEventListener(n,Xc);cn.addEventListener("timeupdate",()=>{cn.currentTime>=3&&lu("golf_song")});Xc();document.addEventListener("click",n=>{n.target!==we("music")&&lr()});document.addEventListener("keydown",n=>{n.target!==we("music")&&lr()});window.addEventListener("pagehide",()=>cn.pause());window.addEventListener("pageshow",lr);document.addEventListener("visibilitychange",()=>document.hidden?cn.pause():lr());we("music").onclick=()=>{or=!cn.paused;try{localStorage.setItem("golf.sound",or?"off":"on")}catch{}or?cn.pause():lr(),Xc()};lr();var yt=Ui();we("player").value=li();we("player").onchange=()=>{we("player").value=us(we("player").value)||us(tl())};var ip="golf.foe.v1";function Jv(){try{let n=localStorage.getItem(ip);if(n!==null)return["0","1","2"].includes(n)?+n:1}catch{}return yt&&!(yt.foe===0&&yt.look?.held)?yt.foe:1}var ar=yt?.course??0,po=Jv(),yn=yt?.sex??0;yt&&(yt.name=we("player").value=Wn(yt.name)||we("player").value,we("resume").hidden=!1,we("resume").textContent=Di[yt.course]+" \xB7 "+gr(yt).hole+"\uBC88 \uD640\uBD80\uD130 \uACC4\uC18D",we("resume").onclick=()=>go(yt));function sp(n,e,t){let i=e.map((s,r)=>{let o=document.createElement("button");return o.innerHTML=s,we(n).append(o),o.onclick=()=>{t(r),mo()},o});return s=>i.forEach((r,o)=>r.setAttribute("aria-pressed",o===s))}var Zv=sp("courses",Di.map((n,e)=>'<img alt="" src="menu/course_'+tu[e]+'.jpg">'+n),n=>ar=n),Kv=sp("foes",[...jc.map((n,e)=>'<img alt="" src="menu/foe_'+e+'.jpg"><span>'+n+"<em>"+["\uCD08\uAE09","\uC911\uAE09","\uACE0\uC218"][e]+"</em></span>")],n=>po=n);{let n=document.createElement("button");n.id="friendsBtn",n.innerHTML="<i>2~4\uC778</i><span>\uCE5C\uAD6C \uB300\uC804<em>\uCE74\uD1A1 \uCD08\uB300</em></span>",we("foes").append(n)}function hr(n,e,t,i){let s=document.createElement("label"),r=document.createElement("select");return s.textContent=e,r.id=n,s.append(r),we("settings").append(s),t.forEach(([o,a])=>r.add(new Option(a,o))),r.value=yt?.[n]??i,r}hr("holes","\uB77C\uC6B4\uB4DC",[[18,"18\uD640"],[9,"9\uD640"],[1,"1\uD640"]],18);hr("first","\uC2DC\uC791 \uD640",Array.from({length:18},(n,e)=>[e+1,e+1+"\uBC88 \uD640"]),1);hr("unit","\uD0C0\uB2F9 \uAC8C\uC784 \uBA38\uB2C8",[1e3,2e3,5e3,1e4].map(n=>[n,n.toLocaleString("ko-KR")+"\uC6D0"]),1e3);hr("ok","\uCEE8\uC2DC\uB4DC",[0,1,1.5,2].map(n=>[n,n?n+" m":"\uC5C6\uC74C"]),1.5);hr("green","\uADF8\uB9B0 \uC18D\uB3C4",["\uB290\uB9BC","\uBCF4\uD1B5","\uBE60\uB984","\uB9E4\uC6B0 \uBE60\uB984"].map((n,e)=>[e,n]),1);hr("level","\uB09C\uC774\uB3C4",["\uB8E8\uD0A4","\uC544\uB9C8\uCD94\uC5B4","\uD504\uB85C","PGA \uD504\uB85C"].map((n,e)=>[e,n]),1);function mo(){we("venue").textContent=Di[ar],Wc&&Wc(ar,yn,vn()?ps(Ut):Ut),Zv(ar),Kv(po),we("male").setAttribute("aria-pressed",!yn),we("female").setAttribute("aria-pressed",!!yn);let n=+we("holes").value;for(let e of we("first").options)e.disabled=n===18&&+e.value!=1||n===9&&![1,10].includes(+e.value);we("first").selectedOptions[0].disabled&&(we("first").value=1),we("start").textContent=jc[po]+" \uB300\uC804\u3000\u2192"}we("male").onclick=()=>{yn=0,mo()};we("female").onclick=()=>{yn=1,mo()};we("holes").onchange=mo;mo();function Yc(n,e){let t={mode:n,course:ar,sex:yn,foe:Math.min(po,2),name:Wn(we("player").value)||li(),rows:[],lie:e};for(let i of["holes","first","unit","ok","green","level"])t[i]=+we(i).value;return n!=="cpu"&&(t.holes=1),t}function ur(n,e){go(Yc(n,e))}function rp(n){let e={...Yc("range"),lesson:!0,level:0,first:1,course:0};n&&(e.returnRoom=n,new URLSearchParams(location.search).get("room")!==n&&mr("?room="+encodeURIComponent(n))),go(Wh(e,vo()))}we("start").onclick=()=>{ur("cpu");try{localStorage.setItem(ip,po)}catch{}};we("alone").onclick=()=>ur("solo");we("range").onclick=()=>ur("range");we("putt").onclick=()=>ur("putt");we("sandbox").onclick=()=>ur("range",5);we("rough").onclick=()=>ur("range",2);we("metres").onclick=()=>{let n=qd(),e=n.map((t,i)=>{let s=ci[i],r=document.createElement("label"),o=document.createElement("input");r.textContent=s.name+" (m)",o.type="number",o.inputMode="numeric",o.value=t||Vc(s,yn);let[a,l]=rr(s);return o.min=a,o.max=l,o.title=a+"\u2013"+l+" m",o.onchange=()=>{+o.value>0&&(o.value=Math.max(a,Math.min(l,Math.round(+o.value))))},r.append(o),r});we("clubRows").replaceChildren(...e),we("reachNote").textContent="\uACF5\uC774 \uAD74\uB7EC\uAC04 \uAC70\uB9AC\uAE4C\uC9C0 \uD3EC\uD568\uD55C "+(yn?"\uC5EC\uC790":"\uB0A8\uC790")+" \uAE30\uC900\uC785\uB2C8\uB2E4. \uB4DC\uB77C\uC774\uBC84\uB294 "+rr(ci[0])[1]+" m\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC5B4\uC694.",we("defaults").onclick=()=>e.forEach((t,i)=>t.lastChild.value=Vc(ci[i],yn)),we("storeDistances").onclick=()=>{let t=e.map((i,s)=>Yd(i.lastChild.value,ci[s],yn,n[s]));try{localStorage.setItem("golf.metres.v1",JSON.stringify(t)),we("distances").close()}catch{we("storeDistances").textContent="\uBE0C\uB77C\uC6B0\uC800 \uC800\uC7A5 \uBD88\uAC00"}},we("distances").showModal()};var op="golf.lighting.v1",cr=we("look"),fo=we("season"),Ut;try{Ut=JSON.parse(localStorage.getItem(op))}catch{}function fr(){let n=Ni();Ut?.day!==Fi(n)&&(Ut=null),fo.value=Object.hasOwn(fs,Ut?.season)?Ut.season:"auto",fo.options[0].textContent="\uC790\uB3D9 \xB7 "+fs[vn()?"spring":wo(n)],cr.value=typeof Ut?.night=="boolean"?Ut.night?"night":"day":"auto",cr.options[0].textContent="\uC790\uB3D9 \xB7 "+(Ao(n)?"\uC57C\uAC04":"\uC8FC\uAC04"),Wc?.(ar,yn,vn()?ps(Ut):Ut);let e=document.querySelector("#quick small");e&&(e.textContent=du());let[t,i]=nl(n).map(s=>[Math.floor(s/60),Math.floor(s%60)].map(r=>String(r).padStart(2,"0")).join(":"));cr.title="\uC77C\uCD9C "+t+" \xB7 \uC77C\uBAB0 "+i}cr.onchange=fo.onchange=()=>{Ut={day:Fi(Ni())},cr.value!=="auto"&&(Ut.night=cr.value==="night"),fo.value!=="auto"&&(Ut.season=fo.value);try{localStorage.setItem(op,JSON.stringify(Ut))}catch{}fr()};var Fh="golf.shop.next",Hn=Uh();if(yt?.gear){let{bag:n,worn:e,used:t}=Hn;Object.assign(Hn,yt.gear,{bag:n,worn:e,used:t})}else try{let n=JSON.parse(localStorage.getItem(Fh));Number.isInteger(n)&&n>=0&&n<=Hn.cash&&(Hn.cash=n)}catch{}np(Hn,{wallet:yt?"\uC774\uC5B4\uD558\uAE30 \uC9C0\uAC11":"\uB2E4\uC74C \uB77C\uC6B4\uB4DC \uC9C0\uAC11",update(){if($d(Hn),yt)yt.gear=Hn,$c(yt);else try{localStorage.setItem(Fh,String(Hn.cash))}catch{}}});function go(n){fr();let e=!yt&&["solo","cpu"].includes(n.mode),t=n===yt||e?Hn:Uh();if(el({...n,gear:t,look:Eo(n,Ut,n===yt)}),e)try{localStorage.removeItem(Fh)}catch{}}vn()&&(window.golfQuick=()=>sl()?we("resumeAd").click():go(pu(Wn(we("player").value)||li(),yn)));{let n=Ui("ad");if(n){let e=document.createElement("button"),{bag:t,worn:i,used:s}=Hn;e.id="resumeAd",e.textContent=Di[n.course]+" \xB7 "+gr(n).hole+"\uBC88 \uD640\uBD80\uD130 \uACC4\uC18D",e.onclick=()=>{fr(),el({...n,gear:{...n.gear,bag:t,worn:i,used:s},look:Eo(n,Ut,!0)})},we("resume").after(e)}}window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});location.hash==="#shop"&&we("shop").click();try{Wc=Wd(we("preview"),we("loading"))}catch(n){we("loading").textContent="3D \uBBF8\uB9AC\uBCF4\uAE30 \uC0AC\uC6A9 \uBD88\uAC00",console.error(n)}fr();setInterval(fr,1e4);window.addEventListener("pageshow",fr);we("basics").onclick=()=>go({...Yc("range"),lesson:!0,level:0,first:1,course:0});vo()&&(we("againLearn").textContent="\uB808\uC2A8 \uC774\uC5B4\uC11C \xB7 "+(vo()+1)+"/5");we("learn").onclick=we("againLearn").onclick=()=>rp();we("later").onclick=()=>{we("welcome").hidden=!0};try{let n=Number(localStorage.getItem("golf.lesson.offers"))||0;we("welcome").hidden=!!localStorage.getItem("golf.lesson.done")||!!localStorage.getItem("golf.coached")||!!yt||n>=3||new URLSearchParams(location.search).has("room"),we("welcome").hidden||localStorage.setItem("golf.lesson.offers",n+1)}catch{we("welcome").hidden=!1}ou(()=>Yc("cpu"),rp);xu();eu();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
