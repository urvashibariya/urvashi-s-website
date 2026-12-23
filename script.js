// Data you can edit
const courses=[
['Computer Applications (BCA)','Science','3 years',45000,'https://thumbs.dreamstime.com/b/composite-image-colourful-computer-applications-against-holographic-cityscape-clouds-37830051.jpg'],
['Commerce (B.Com)','Commerce','3 years',30000,'https://etimg.etb2bimg.com/photo/134103913.cms?mod=72726'],
['Business (BBA)','Commerce','3 years',40000,'https://www.spjain.org/hubfs/Preview-Image-for-Blog-Top-BBA-Specialisations-SP-Jain-Global.jpg'],
['Science (B.Sc)','Science','3 years',35000,'https://davajmer.org/storage/uploads/course_thumbnail/bachelor_of_science_(b.sc)_143.png'],
['Arts (BA)','Arts','3 years',22000,'https://era21st.org/assets/backend/images/course/1758608905.png'],
['Web Design','Skill','6 months',12000,'https://worlduniversityofdesign.ac.in/assets/images/bgs/graphic-and%20web-design-banner2.jpg'],
['Spoken English','Skill','3 months',6000,'https://play-lh.googleusercontent.com/PbmvCnNWNzY_NoJDe5PReQJ-LkcM6cvSPfRmF4M6Izqy1-h_nNcD9FGo9eKgFMTLkQBn-C3LvzwYzgsGXFbrxA']];
const books=["Let Us C","Financial Accounting","Concepts of Physics","Web Technologies","Indian Economy","Organic Chemistry","Business Communication","Data Structures"];
const results={"101":["Aarav Patel",82,76,91],"102":["Diya Shah",94,88,90],"103":["Kabir Mehta",67,72,70]};

const $=s=>document.querySelector(s);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const users=Object.assign({student:'1234'},store.get('users'));
const me=store.get('me'),page=document.body.dataset.page;
const cards=a=>'<div class="grid">'+a.map(([t,d])=>`<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join('')+'</div>';
const table=(h,r)=>`<div class="scroll"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(a=>`<tr>${a.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;

// Pages other than login, home and about need a login
if(!me&&!['login','home','about'].includes(page))location.replace('index.html');

if(page!=='login'){
  document.querySelectorAll('nav a').forEach(a=>{const h=a.getAttribute('href');a.hidden=me?h==='index.html':!['home.html','about.html','index.html'].includes(h)});
  $('#menu').onclick=()=>$('#nav').classList.toggle('open');
}

if(page==='login'){
  let signup=false;
  $('#swap').onclick=()=>{signup=!signup;$('#ftitle').textContent=signup?'Create account':'Student login';$('#go').textContent=signup?'Create account':'Log in';$('#swap').textContent=signup?'I already have an account':'Create a new account';$('#lmsg').textContent=''};
  $('#lform').onsubmit=e=>{
    e.preventDefault();
    const u=$('#user').value.trim().toLowerCase(),p=$('#pass').value,has=Object.hasOwn(users,u);
    if(!u)return $('#lmsg').textContent='Enter a username.';
    if(signup){if(has)return $('#lmsg').textContent='That username is taken. Choose another.';users[u]=p;store.set('users',users)}
    else if(!has||users[u]!==p)return $('#lmsg').textContent='Wrong username or password. Try again.';
    store.set('me',u);location.href='home.html';
  };
}
if(page==='home'){
  if(me)$('#who').textContent='Welcome, '+me+'. ';
  else{$('#apply').href='index.html';$('#apply').textContent='Log in to apply'}
}
if(page==='profile'&&me){
  $('#name').textContent=me;$('#initial').textContent=me[0].toUpperCase();
  $('#out').onclick=()=>{store.set('me',null);location.href='index.html'};
}
if(page==='courses'){(()=>{const f=()=>$('#list').innerHTML=cards(courses.filter(c=>['All',c[1]].includes($('#filter').value)).map(c=>[`<img src="${c[4]}" alt="" style="width:100%;height:150px;object-fit:cover;border-radius:8px">${c[0]}`,`${c[2]}, ₹${c[3].toLocaleString('en-IN')} per year or course`]));$('#filter').onchange=f;f()})()}
if(page==='results'){(()=>$('#rf').onsubmit=e=>{e.preventDefault();const r=results[$('#roll').value.trim()];if(!r){$('#out').textContent='No result for that roll number. Try 101.';return}const [n,...m]=r,t=m[0]+m[1]+m[2];$('#out').innerHTML=`<h3>${n}</h3>`+table(['Maths','English','Computer','Total','Percent'],[[...m,t+'/300',(t/3).toFixed(1)+'%']])})()}
if(page==='library'){(()=>{const f=()=>{const a=books.filter(b=>b.toLowerCase().includes($('#q').value.toLowerCase()));$('#list').innerHTML=a.length?cards(a.map(b=>[b,'Available in the reading room'])):'No book matches. Try a shorter word.'};$('#q').oninput=f;f()})()}
if(page==='fees'){(()=>{const f=()=>$('#total').textContent='₹'+($('#c').value*($('#s').checked?.8:1)).toLocaleString('en-IN');$('#c').onchange=$('#s').onchange=f;f()})()}
document.addEventListener('submit',e=>{if(e.target.matches('[data-send]')){e.preventDefault();e.target.reset();e.target.querySelector('.msg').textContent='Form checked. This demo does not send it to anyone yet.'}});
