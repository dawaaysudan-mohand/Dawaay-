const drugs=[
{name:"Panadol 500mg",active:"Paracetamol",pharmacy:"صيدلية الأمل — الأبيض",ok:true},
{name:"Paracetamol 500mg",active:"Paracetamol",pharmacy:"صيدلية الشفاء — الأبيض",ok:true},
{name:"Amoxicillin 500mg",active:"Amoxicillin",pharmacy:"صيدلية الشفاء — الأبيض",ok:true},
{name:"Vitamin C 500mg",active:"Ascorbic Acid",pharmacy:"صيدلية السلام — الأبيض",ok:true},
{name:"Ibuprofen 400mg",active:"Ibuprofen",pharmacy:"صيدلية النيل — الأبيض",ok:false},
{name:"ORS",active:"Oral Rehydration Salts",pharmacy:"صيدلية الأمل — الأبيض",ok:true}];
function render(list){document.getElementById("results").innerHTML=list.length?list.map(d=>`<article class="card"><i>💊</i><h3>${d.name}</h3><p>المادة الفعالة: ${d.active}</p><p>${d.pharmacy}</p><span class="tag" style="margin:8px 0;background:${d.ok?'#e9f8ee':'#fff0ef'};color:${d.ok?'#18753d':'#a52720'}">${d.ok?'● متوفر':'● غير متوفر'}</span><br><button class="btn ${d.ok?'primary':'ghost'}" ${d.ok?'':'disabled'} onclick="demoOrder('${d.name}')">${d.ok?'طلب تجريبي':'غير متاح'}</button></article>`).join(""):`<div style="grid-column:1/-1;text-align:center;color:#62788a;padding:20px">لم نجد نتيجة مطابقة.</div>`}
function searchDrugs(){const q=document.getElementById("q").value.trim().toLowerCase();render(q?drugs.filter(d=>(d.name+" "+d.active+" "+d.pharmacy).toLowerCase().includes(q)):drugs)}
function demoOrder(n){alert("طلب تجريبي لـ "+n+"\nهذه النسخة لا ترسل طلباً حقيقياً.")}
function openModal(){document.getElementById("modal").classList.add("show");document.body.style.overflow="hidden"}
function closeModal(){document.getElementById("modal").classList.remove("show");document.body.style.overflow=""}
function submitForm(e){e.preventDefault();document.getElementById("notice").style.display="block";e.target.reset()}
render(drugs);
