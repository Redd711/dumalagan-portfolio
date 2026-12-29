const pgLink=(host,text)=>`<a href="https://${host}.vercel.app" target="_blank" rel="noopener">${text} ↗</a>`
const pgPhoto=(U,file,alt)=>`<img src="${U('images/'+file+'.jpg')}" alt="${alt}">`
const pgToggle=handler=>root=>{
  const click=e=>{
    const b=e.target.closest('button')
    if(!b)return
    const pressed=b.getAttribute('aria-pressed')!=='true'
    b.setAttribute('aria-pressed',pressed)
    handler(root,b,pressed)
  }
  root.addEventListener('click',click)
  return ()=>root.removeEventListener('click',click)
}
const pgLahi=pgLink('habing-lahi','Explore Habing Lahi')
const pgHive=pgLink('tup-eventhive','Visit EventHive')
const pgNotes=pgLink('peer-notes','Open PeerNotes')
const pgChat=pgLink('shs-chatbot-eta','Open the chatbot')
const pgWeave=`<svg class="weave" aria-hidden="true" width="100%" height="72"><defs>
<pattern id="pgThread" width="144" height="72" patternUnits="userSpaceOnUse">
<path fill="#a8452c" d="M0 0h144v72H0z"/><path stroke="#e8b04a" stroke-width="12" fill="none" d="M-36 36 0 0l72 72 72-72 36 36M-36 36 0 72 72 0l72 72 36-36"/>
<path fill="#f6e7c8" d="M0 16l20 20L0 56l-20-20zm72 0 20 20-20 20-20-20zm72 0 20 20-20 20-20-20z"/>
<path fill="#3f7f73" d="M36 16l20 20-20 20-20-20zm72 0 20 20-20 20-20-20z"/>
<path stroke="#0d2b45" stroke-width="7" d="M0 36h8m56 0h16m56 0h8"/></pattern></defs>
<rect width="100%" height="72" fill="url(#pgThread)"/></svg>`
export const pages=[
{
 html:U=>`${pgWeave}
 <section class="isles">
 <div><h2>Habing<br><i>Lahi</i></h2>
 <p>A journey through Filipino traditions, one voxel island at a time.</p>${pgLahi}</div>
 <figure>${pgPhoto(U,'habing-2','Voxel dancers at the shore in Kalibo')}<figcaption>Ati-Atihan &nbsp; / &nbsp; Kalibo, Aklan</figcaption></figure>
 </section>
 <section class="atlas">
 ${pgPhoto(U,'habing-3','The Philippines in three colors with region filters and a guide')}
 <div><h3>Where would you start?</h3><p>Drag the 3D map to turn the islands. Choose Luzon, Visayas or Mindanao to narrow it down, then pick a marker to fly in.</p></div>
 </section>
 <section class="cloth"><div><h3>From a festival<br>to a clay pot</h3><p>The stories go from the Pahiyas festival to the making of burnay jars. You can also browse the collection by tradition or art form.</p></div>
 ${pgPhoto(U,'habing-4','A festival mask and rows of clay jars in the collection')}</section>
 <section class="loom">${pgPhoto(U,'habing','Opening scene overlooking the voxel islands')}
 <div><h3>Moving with<br>the scroll</h3><p>Five of us worked on this school project. I was the only developer.</p><p>The camera follows your scroll, so you set the pace. I used Three.js, JavaScript, HTML and CSS, and added ambient sound.</p>${pgLahi}</div></section>${pgWeave}`
},
{
 html:U=>`<section class="poster">
 <div class="ticket"><div><h2>EventHive</h2><p>Find campus events at TUP and see what other students had to say.</p>${pgHive}</div>
 <figure>${pgPhoto(U,'eventhive-2','Battle of the Bands on stage at TUP')}<figcaption>Battle of the Bands 2025</figcaption></figure>
 <aside>CONCLUDED <span></span> TUP</aside></div>
 <div class="ribbon">✳ &nbsp; Campus archive &nbsp; ✳ &nbsp; All events shown have ended &nbsp; ✳ &nbsp; Campus archive &nbsp; ✳</div></section>
 <section class="browse"><div><h3>Pick a college.</h3><p>Search by name or filter by college. Open an event to see the details, likes and comments.</p></div>${pgPhoto(U,'eventhive-3','Search page with filters and a grid of completed campus events')}</section>
 <section class="gig">${pgPhoto(U,'eventhive-2','Concluded event with its venue, date and stage photo')}<div><h3>After the show</h3><p>The event page keeps the venue, date and time together. The “Concluded” label tells you the show is over.</p></div></section>
 <section class="admin"><div><h3>Behind the listings</h3><p>I built EventHive with classmates. I designed and built the admin dashboard on my own.</p><p>I had to keep students out of admin pages unless they had admin access. We also hashed passwords.</p><p>We used HTML, CSS, JavaScript and PostgreSQL through Supabase.</p>${pgHive}</div>
 ${pgPhoto(U,'eventhive-4','Admin dashboard with controls for editing and deleting published events')}</section>`
},
{
 html:U=>`<section class="pad"><div><h2>PeerNotes</h2><p>Share class notes without putting your name on them.</p>${pgNotes}<small>The backend is having trouble right now.</small></div>
 <div class="paper"><b>Markdown demo</b><div aria-live="polite">## Quick rule<br><br>**Mutex** = one thread at a time<br><br>**Semaphore** = up to ‘n’ threads</div><button aria-pressed="false">Preview note ↗</button></div>
 </section>
 <section class="write"><div><h3>Check the formatting as you write.</h3><p>Type Markdown on one side. The live preview shows your headings and lists on the other.</p></div><figure>${pgPhoto(U,'peernotes-2','Mutex vs semaphore note with its Markdown preview')}</figure></section>
 <section class="subjects"><h3>What class is this for?</h3><p>Choose a course code to browse notes for that subject. You can also search inside a note.</p>${pgPhoto(U,'peernotes-3','Explore Notes with course codes, tags and sorting options')}</section>
 <section class="post">${pgPhoto(U,'peernotes','Anonymous sharing form and subject browser')}<div><h3>Before a note goes up</h3><p>Anonymous posts still need moderation. I put the check on the server, where Gemini reviews each submission before it’s published.</p><p>I used React and TypeScript for the editor, with Node.js, Express and PostgreSQL behind it.</p>${pgNotes}</div></section>`,
 mount:pgToggle((root,b,on)=>{
   b.previousElementSibling.innerHTML=on?'<strong>Quick rule</strong><br><br><b>Mutex</b> = one thread at a time<br><br><b>Semaphore</b> = up to ‘n’ threads':'## Quick rule<br><br>**Mutex** = one thread at a time<br><br>**Semaphore** = up to ‘n’ threads'
   b.textContent=on?'← Show Markdown':'Preview note ↗'
 })
},
{
 html:U=>`<section class="hello"><div><h2>UPHSL<br>SHS chatbot</h2><p>Ask about senior high school at the University of Perpetual Help System Laguna.</p>${pgChat}</div>
 <figure>${pgPhoto(U,'chatbot','Welcome screen on a phone with a list of school topics')}</figure></section>
 <section class="reply">${pgPhoto(U,'chatbot-2','Chatbot listing the academic, technical and other tracks')}<div><h3>“What strands do you offer?”</h3><p>Here’s the actual answer on a laptop. It groups the strands by track so a student looking to enroll can see the options together.</p></div></section>
 <section class="themes"><div><h3>Reading after class</h3><p>I made the chat work on phones and laptops. Students can switch between light and dark themes.</p><button aria-pressed="false">Try dark mode</button></div>
 <div class="sample"><b>Theme demo</b><p>What strands do you offer?</p><p>Academic Track<br><br>STEM · Science, Technology, Engineering and Mathematics<br><br>ABM · Accountancy and Business Management</p></div></section>
 <section class="key"><div><h3>Where the key lives</h3><p>The browser needs an answer from Gemini, but giving it the API key would expose the key to visitors.</p><p>I kept it in a serverless function on Vercel. The chat itself uses JavaScript, HTML and CSS.</p>${pgChat}</div>${pgPhoto(U,'chatbot-3','Full laptop chat layout with a reply above the message field')}</section>`,
 mount:pgToggle((root,b,on)=>{
   root.querySelector('.themes').classList.toggle('night',on)
   b.textContent=on?'Try light mode':'Try dark mode'
 })
},
{
 html:U=>`<section class="lot"><h2>Time<span>&amp;</span>Space</h2><div><p>We used a camera to tell which parking spaces were free.</p><small>Offline research project · No public site</small></div>
 <figure>${pgPhoto(U,'timespace','Overhead view with green boxes around free spaces and red boxes around cars')}</figure></section>
 <section class="parking"><div><h3>Parking demo</h3><p>Select a bay to park a car or take it out. This is a simulation.</p><output aria-live="polite">5 of 10 free</output></div>
 <div class="bays">${Array.from({length:10},(_,i)=>`<button aria-label="Bay ${i+1} occupied" aria-pressed="${[0,2,3,6,9].includes(i)}">${i+1}</button>`).join('')}</div></section>
 <section class="train">${pgPhoto(U,'timespace-2','Angled camera detecting a white car at the edge of a parking lot')}<div><h3>From another angle</h3><p>There were three of us. We used Python, Roboflow and RF-DETR Small, with 1,315 images for training and 289 for validation.</p><p>Validation accuracy was 84.63%. On a separate set of 174 test images, accuracy was 95.3%.</p></div></section>
 <section class="limits"><div><h3>When it gets dark</h3><p>Dark areas, harsh light, shadows and debris can all confuse the detector.</p><p>We ran it offline in Docker on a laptop. It checks about one frame per second.</p><small>Time&amp;Space · No public site</small></div>${pgPhoto(U,'timespace-3','Night view with predicted spaces under bright lights and deep shadows')}</section>`,
 mount:pgToggle(root=>{
   root.querySelector('output').textContent=root.querySelectorAll('button[aria-pressed=false]').length+' of 10 free'
 })
}
]
