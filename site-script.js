
// Add your exact personal letter here when ready. It will appear with its paragraph breaks preserved.
const LOVE_LETTER = `My Ammu, My Love ❤️

Ammu...

Naa unna first meet pannumbodhu, namma love pannuvom, nee ennoda life partner aava nu naan nenachukooda paarkala.

Aana andha kovil-la namma rendu peroda eyes meet aanadhu yen, adhu yen nadandhuchu nu innikku varaikkum enakku theriyala. Andha puriyaadha vayasu-la nee kovil-la irundhu pona piragu, yen unna thedunen nu enakke theriyala. Aana andha time-la naan veetukku ponadhum unna marandhutten.

Aana nee appadi illa... Again vandhu, ennai remember panni, "Naan irukken, unna theduren" nu pala idathula sollirukka.

Riya, nee, naan — call pesunom.

Kadaisiya nee dhaan vandhu "Hello" sonna. Naan bayathula unna thittitten. "Yen ippadi solli vachitten?" nu enakke thonuchu. Appuram nee kooda love vilaiyaattukku dhaan pannina. Aana en manasula adhu deep-ah save aayiduchu.

Oru time-la enakku yaarume illaama poittaanga. Neraya struggles face pannen. Solla mudiyadha alavukku kashtangalum bayamum irundhuchu. Andha time-la namma love pannala. Aana ennoda chinna chinna santhoshangalukku nee dhaan reason-ah irundha.

"Indha paiyan namma theduraan, enna nu puriyalaya?" nu appo Riya kitta solluven. Keelaseval vara varaikkum wait pannittu iruppen, because un pathi yedhaavadhu therinjikkanum nu. Appappo ava un pathi solluva.

Then, rendu time namma meet pannom.

Un birthday vandhuchu. Appo naan wish pannuven nu nee expect panna nu ava sonna. Enakkum wish pannanum pola dhaan irundhuchu. Aana nee adha advantage-ah eduthuppiyo nu bayam. Un character-um enakku full-ah theriyadhu. Adhanaala bayandhen.

Appuram chithappa mobile-la night 10 clock unakku wish panna Riya ta sonna. "Naanum wish panna sollidu" nu sonnen. Appo dhaan ava, "Avan ketaan, nee wish panniya?" nu sonna.

Appo enakku thonuchu, "Yen namma wish-ah expect panna?" nu. Oru chinna happiness vandhuchu.

Then, 2019 last day, ennoda birthday.

Andha naal nee enga appa mobile-ku call panna. Naan bayathula cut pannitten. "Enna ivan ivlo thairiyama appa mobile-ku call panraan?" nu yosichen. Aana unnodaya andha thairiyam enakku oru nalla feel kuduthuchu.

Birthday evening-la un kitta call-la pesunen. Andha feeling romba good-ah irundhuchu.

Pongal time-la manjal eduthanga. Enga appa, thambi ellarum vayal-la irundhaanga. Appo naan unakku message panni, "Call pannunga" nu sonnen. Nee call panna.

Naan already unna annan nu dhaan sollittu irundhen. Andha naal pesumbodhum enakku rendu manasu irundhuchu. Adhanaala "Annan" nu sonnen. Aana nee romba feel panna. "Namma sonnadhukku yen ivlo feel panra?" nu enakku thonuchu.

Appuram appappo call panni pesinom.

January 26, Keelaseval-la kodai nadandha appo Riya kitta pesi, en friends kittayum solli, naan unna love pannalama nu mudivu pannen.

Then kandippa un kooda irukkanum nu thonuchu.

"Naa irukken unakku, naa irukken unakku" nu nee sollumbodhu enakku romba nimmadhiya irundhuchu. Yaarume en kitta ippadi sonnadhilla.

Kadaisiya oru vaati Riya kitta kepom nu ketten.

"Naan love panna poren. Prasa-va mudivu pannitten" nu sonnen. Appo ava, "Avan nalla paiyan dhaan. Avanga family-um nalla family dhaan" nu positive-ah pesuna. Adhanaala naanum romba happy-ah aagitten.

Then Siva Lakshmi birthday-ku solla sonna. Ava sari, okay nu sonna. Naanum appo sollalaam nu irundhen.

Aana adhukkulla Kavi, January 30 enakku sollu, Friday muhurtham naal, kandippa marriage pannuveenga nu sonna.

Appo naanum idhu nalla naal dhaan nu mudivu pannen.

**January 30, 2020 – Night 8:25.**

Andha naal night 8:25-ku un kitta ennoda love-ah sollitten.

Appuram enakku heartbeat fast-ah irukku nu solli, "Naan appuram pesuren" nu message pannittu poitten.

Nee "Enakkum dhaan" nu sonna.

Adhukku appuram next day naan pesala. Aana nee enakkaaga wait panna. Adhutha naal dhaan pesa aarambichom. Bayathoda 2020-la start aana namma love, innikku varaikkum adhe love-oda dhaan irukku.

Unna thavira vera yaarum en life-la kedaiyathu nu ore mindset-oda irukken.

Nammakulla neraya sandaigal, prachanai, misunderstandings evlo vandhaalum, nee ennai unmaiya love panra. Naanum unnai unmaiya love panren.

Ennoda moththa azhagum neethaan. Ennoda ulagam neethaan. Ammu, ellame neethaan.

Unna vittu ennaala enga poga mudiyum?

Nee evlo dhaan kashtapaduthinaalum, naan un kaalai suthi suthi varuven. Avlo periya love irukku un mela.

Last varaikkum nee enna pannalum, naan unna nalla paathuppen. Unna vittuttu poga maatten. Nee illaama vera oru paiyan kooda ennaala vaazha mudiyadhu.

But one thing, Ammu...

Ennodaya loyalty-ah nee eppovum misuse pannidaadha. Enakku romba valikkum, okay-va?

Again, unna naan namburen.

Oru chinna ponnu... edhuvume kidaikkadha oru ponnu, un kitta vandhu ethirpaarkkura. Avala kai vitturaadha. Naanum unna eppovum adhe love-oda paathuppen.

**Happy Birthday, Ammu! ❤️**

Ippadikku,

**Unnodaya uyir Ammu, Manju. ❤️**`;
const pages=[...document.querySelectorAll('.page')], musicToggle=document.getElementById('musicToggle'), birthdayAudio=document.getElementById('birthdayAudio'), letterAudio=document.getElementById('letterAudio'),photoAudio=document.getElementById('photoAudio'),memoryAudio=document.getElementById('memoryAudio');let current=0,activeAudio=null,audioFade=null,catchCount=0,catchLock=false;
function showPage(id){const index=Number(id.slice(-1))-1;if(index<0||index>=pages.length)return;if(current===0&&index===1){const fx=document.getElementById('sceneTransition');fx.classList.add('play');setTimeout(()=>fx.classList.remove('play'),950)}if(!(index===2&&activeAudio===photoAudio))stopMusic();pages.forEach((p,i)=>{p.classList.toggle('active',i===index);p.setAttribute('aria-hidden',i===index?'false':'true')});current=index;window.scrollTo({top:0,behavior:'smooth'});if(index===3)startMusic(memoryAudio)}
function fadeAudio(audio,to,stopAfter=false){clearInterval(audio._fade);const start=audio.volume,steps=12;let n=0;audio._fade=setInterval(()=>{const progress=++n/steps;audio.volume=Math.max(0,Math.min(1,start+(to-start)*progress));if(progress>=1){clearInterval(audio._fade);if(stopAfter){audio.pause();audio.currentTime=0}}},35)}
function stopMusic(){if(activeAudio){const a=activeAudio;activeAudio=null;fadeAudio(a,0,true)}else{birthdayAudio.pause();letterAudio.pause();photoAudio.pause()}musicToggle.hidden=true}
function startMusic(audio){stopMusic();activeAudio=audio;audio.volume=0;audio.currentTime=0;audio.play().then(()=>{musicToggle.hidden=false;musicToggle.textContent='♫ Music on';fadeAudio(audio,.55)}).catch(()=>{activeAudio=null;musicToggle.hidden=true})}
musicToggle.addEventListener('click',()=>{if(!activeAudio)return;if(activeAudio.paused){activeAudio.play().then(()=>{musicToggle.textContent='♫ Music on';fadeAudio(activeAudio,.55)})}else{fadeAudio(activeAudio,0);setTimeout(()=>{if(activeAudio)activeAudio.pause();musicToggle.textContent='♫ Music off'},440)}});
document.getElementById('startBtn').addEventListener('click',()=>{startMusic(birthdayAudio);document.getElementById('startBtn').classList.add('hidden');document.getElementById('continueBirthday').classList.remove('hidden')});document.getElementById('continueBirthday').addEventListener('click',()=>showPage('page2'));document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
const butterfly=document.getElementById('butterfly'),garden=document.getElementById('garden'),note=document.getElementById('gardenNote');function sparkle(x,y){garden.classList.remove('catch-moment');void garden.offsetWidth;garden.classList.add('catch-moment');setTimeout(()=>garden.classList.remove('catch-moment'),650);for(let i=0;i<15;i++){const s=document.createElement('span');s.className='burst';s.textContent=['✦','♥','✧','✨'][i%4];s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--x',(Math.random()*90-45)+'px');s.style.setProperty('--y',(Math.random()*-85-10)+'px');garden.append(s);setTimeout(()=>s.remove(),850)}}
butterfly.addEventListener('click',e=>{if(catchLock||catchCount>=3)return;catchLock=true;catchCount++;document.getElementById('step'+catchCount).classList.add('done');const r=garden.getBoundingClientRect(),pad=48,x=pad+Math.random()*(r.width-pad*2),y=pad+Math.random()*(r.height-pad*2);sparkle(butterfly.offsetLeft+30,butterfly.offsetTop+25);if(catchCount<3){note.textContent=['','Lovely catch! The butterfly is fluttering away…','Two catches! One more to go!'][catchCount];butterfly.style.left=x+'px';butterfly.style.top=y+'px';setTimeout(()=>catchLock=false,600)}else{note.textContent='You caught it! A little heart, just for you. 💜';startMusic(photoAudio);butterfly.textContent='💜';butterfly.style.left='50%';butterfly.style.top='-50px';setTimeout(()=>{catchLock=false;document.getElementById('photoStage').classList.add('photo-arrive');showPage('page3')},1000)}});
const surpriseDialog=document.getElementById('surpriseDialog');document.querySelectorAll('[data-reveal]').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.surprise');document.getElementById('dialogEmoji').textContent=card.querySelector('.emoji').textContent;document.getElementById('dialogTitle').textContent=card.querySelector('h3').textContent;document.getElementById('dialogCaption').textContent=b.dataset.message;surpriseDialog.showModal()}));document.getElementById('closeSurprise').addEventListener('click',()=>surpriseDialog.close());surpriseDialog.addEventListener('click',e=>{if(e.target===surpriseDialog)surpriseDialog.close()});
const envelope=document.getElementById('envelope'),letter=document.getElementById('letter'),closeLetter=document.getElementById('closeLetter');envelope.addEventListener('click',()=>{if(envelope.classList.contains('open'))return;envelope.classList.add('open');letter.classList.add('show');letter.innerHTML=LOVE_LETTER.trim()?escapeHtml(LOVE_LETTER.trim()).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>'):'<div class="letter-empty">Your personal letter wasn\'t included with the photos. To keep every word exactly yours, add it in the <code>LOVE_LETTER</code> section near the end of <code>index.html</code>.</div>';closeLetter.classList.remove('hidden');startMusic(letterAudio)});closeLetter.addEventListener('click',()=>{stopMusic();letter.classList.remove('show');envelope.classList.remove('open');closeLetter.classList.add('hidden')});function escapeHtml(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML}
const slides=[...document.querySelectorAll('.photo-slide')],dots=[...document.querySelectorAll('#photoDots button')];let photoIndex=0;function showPhoto(i){photoIndex=(i+slides.length)%slides.length;slides.forEach((slide,n)=>slide.classList.toggle('active',n===photoIndex));dots.forEach((dot,n)=>dot.classList.toggle('current',n===photoIndex))}document.getElementById('photoPrev').addEventListener('click',()=>showPhoto(photoIndex-1));document.getElementById('photoNext').addEventListener('click',()=>showPhoto(photoIndex+1));dots.forEach((dot,n)=>dot.addEventListener('click',()=>showPhoto(n)));document.addEventListener('keydown',e=>{if(current===2&&e.key==='ArrowRight')showPhoto(photoIndex+1);if(current===2&&e.key==='ArrowLeft')showPhoto(photoIndex-1);if(e.key==='Escape'&&current===5&&envelope.classList.contains('open'))closeLetter.click()});

