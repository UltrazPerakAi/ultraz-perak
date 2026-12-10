'use strict';
// Tukar nombor kepada nombor WhatsApp rasmi (format antarabangsa, tanpa +).
const WHATSAPP = '601149665580';
const catalog = [
  {id:'jersey',title:'Jersey & Apparel',short:'Apparel',desc:'Pakaian custom untuk pasukan, sekolah dan organisasi.',items:['Jersey','Corporate','Long Sleeve Shirt','Lanyard']},
  {id:'merchandise',title:'Merchandise',short:'Merchandise',desc:'Cenderahati untuk pertandingan, penghargaan dan acara.',items:['Medal','Trophy','Plaque','Keychain']},
  {id:'accessories',title:'Custom Accessories',short:'Accessories',desc:'Aksesori dengan identiti dan konsep jenama anda.',items:['Bag','Cap','Shoes','Paper Bag']},
  {id:'printing',title:'Printing',short:'Printing',desc:'Keperluan percetakan bagi promosi dan penjenamaan.',items:['Banner','Bunting','Business Card','Sticker','Signage']},
  {id:'equipment',title:'Sport Equipment',short:'Equipment',desc:'Kelengkapan pelbagai jenis sukan untuk latihan dan pertandingan.',items:['Softball','Soccer','Takraw','Volleyball','Track & Field']}
];
const grid = document.getElementById('product-grid');
const filters = document.getElementById('filters');
const cat = document.getElementById('category');
const item = document.getElementById('item');
const form = document.getElementById('order-form');
const status = document.getElementById('form-status');
function selectCategory(id){cat.value=id; populateItems();}
function populateItems(){item.replaceChildren(new Option('Pilih jenis produk',''));const c=catalog.find(x=>x.id===cat.value);if(c)c.items.forEach(x=>item.add(new Option(x,x)));}
catalog.forEach(c=>cat.add(new Option(c.title,c.id)));
cat.addEventListener('change',populateItems);
for(const [i,c] of catalog.entries()){
  const article=document.createElement('article');article.className='product-card';article.dataset.category=c.id;
  // Semua kandungan ialah data katalog yang dikawal oleh pemilik laman.
  article.innerHTML=`<img src="assets/${c.id}.webp" alt="Contoh visual ${c.title} Ultraz Perak" width="330" height="235" loading="lazy"><div class="product-body"><div class="num">0${i+1} / CATEGORY</div><h3>${c.title}</h3><p>${c.desc}</p><ul>${c.items.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="#order">Tempah produk ↗</a></div>`;
  article.querySelector('a').addEventListener('click',()=>selectCategory(c.id));grid.append(article);
}
for(const c of [{id:'all',short:'Semua produk'},...catalog]){
  const b=document.createElement('button');b.type='button';b.className='filter';b.textContent=c.short;b.setAttribute('aria-pressed',String(c.id==='all'));
  b.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));grid.querySelectorAll('article').forEach(x=>x.hidden=c.id!=='all'&&x.dataset.category!==c.id);});filters.append(b);
}
const menu=document.getElementById('menu');const nav=document.getElementById('navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const date=document.getElementById('date');const now=new Date();date.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const d=new FormData(form);const name=String(d.get('name')).trim();if(!name){status.textContent='Sila masukkan nama atau organisasi.';return;}
  const category=catalog.find(c=>c.id===d.get('category'));if(!category||!category.items.includes(String(d.get('item')))){status.textContent='Sila pilih produk yang sah.';return;}
  const msg=['Salam Ultraz Perak! Saya ingin mendapatkan sebut harga.','',`Nama / Organisasi: ${name}`,`Kategori: ${category.title}`,`Produk: ${d.get('item')}`,`Kuantiti: ${d.get('quantity')}`,`Tarikh diperlukan: ${d.get('date')||'Belum ditetapkan'}`,`Butiran: ${String(d.get('details')).trim()||'-'}`,'','Boleh berikan maklumat harga dan tempoh siap? Terima kasih.'].join('\n');
  const url=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  status.textContent='Mesej disediakan. Sila semak dan hantar dalam WhatsApp.';window.location.href=url;
});
document.querySelectorAll('[data-wa]').forEach(a=>a.href=`https://wa.me/${WHATSAPP}`);
document.getElementById('year').textContent=String(new Date().getFullYear());
