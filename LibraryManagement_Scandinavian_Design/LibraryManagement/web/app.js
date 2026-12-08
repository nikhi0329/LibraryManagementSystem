const storageKey = "scandinavian-library-books";
const starterBooks = [
  {id:"BK-101",title:"Atomic Habits",author:"James Clear",status:"available"},
  {id:"BK-102",title:"The Alchemist",author:"Paulo Coelho",status:"borrowed"},
  {id:"BK-103",title:"Clean Code",author:"Robert C. Martin",status:"available"},
  {id:"BK-104",title:"Ikigai",author:"Héctor García",status:"available"},
  {id:"BK-105",title:"The Psychology of Money",author:"Morgan Housel",status:"borrowed"},
  {id:"BK-106",title:"Deep Work",author:"Cal Newport",status:"available"}
];
let books = JSON.parse(localStorage.getItem(storageKey) || "null") || starterBooks;
const $ = id => document.getElementById(id);
const dialog = $("book-dialog");
function save(){localStorage.setItem(storageKey,JSON.stringify(books));render();}
function render(){
  const query=$("search").value.toLowerCase().trim(), filter=$("filter").value;
  const filtered=books.filter(b=>(filter==="all"||b.status===filter)&&[b.title,b.author,b.id].some(v=>v.toLowerCase().includes(query)));
  $("total-stat").textContent=books.length;
  $("available-stat").textContent=books.filter(b=>b.status==="available").length;
  $("borrowed-stat").textContent=books.filter(b=>b.status==="borrowed").length;
  $("authors-stat").textContent=new Set(books.map(b=>b.author.toLowerCase())).size;
  $("count-label").textContent=`Showing ${filtered.length} of ${books.length} books`;
  $("empty-state").hidden=filtered.length!==0;
  $("book-rows").innerHTML=filtered.map((b,i)=>`<tr>
    <td><div class="book-cell"><div class="book-cover" style="--cover:${["#e8e2d6","#e3e9e1","#ece2dc","#e3e7ed","#e9e4d7"][i%5]}">${b.title.slice(0,1).toUpperCase()}</div><div><div class="book-title">${escapeHtml(b.title)}</div><div class="book-subtitle">In your collection</div></div></td>
    <td>${escapeHtml(b.author)}</td><td>${escapeHtml(b.id)}</td>
    <td><span class="status-pill ${b.status}">${b.status==="available"?"Available":"Borrowed"}</span></td>
    <td><div class="action-group"><button class="action-button" data-edit="${escapeAttr(b.id)}">Edit</button><button class="action-button delete-button" data-delete="${escapeAttr(b.id)}">Delete</button></div></td></tr>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
function openAdd(){ $("dialog-title").textContent="Add a book";$("edit-id").value="";$("book-title").value="";$("book-author").value="";$("book-id").value="";$("book-status").value="available";dialog.showModal();}
function openEdit(id){const b=books.find(x=>x.id===id);if(!b)return;$("dialog-title").textContent="Edit book";$("edit-id").value=b.id;$("book-title").value=b.title;$("book-author").value=b.author;$("book-id").value=b.id;$("book-id").disabled=true;$("book-status").value=b.status;dialog.showModal();}
function closeDialog(){dialog.close();$("book-id").disabled=false;}
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
$("book-form").addEventListener("submit",e=>{e.preventDefault();const oldId=$("edit-id").value;const id=$("book-id").value.trim();const title=$("book-title").value.trim();const author=$("book-author").value.trim();const status=$("book-status").value;
  if(oldId){books=books.map(b=>b.id===oldId?{...b,title,author,status}:b);toast("Book updated successfully.");}
  else{if(books.some(b=>b.id.toLowerCase()===id.toLowerCase())){toast("That Book ID already exists.");return;}books.unshift({id,title,author,status});toast("Book added to your collection.");}
  closeDialog();save();});
$("book-rows").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit)openEdit(edit.dataset.edit);if(del){const id=del.dataset.delete;if(confirm(`Delete ${id} from your collection?`)){books=books.filter(b=>b.id!==id);save();toast("Book deleted.");}}});
$("add-main").onclick=openAdd;$("empty-add").onclick=openAdd;$("close-dialog").onclick=closeDialog;$("cancel-dialog").onclick=closeDialog;$("search").addEventListener("input",render);$("filter").addEventListener("change",render);
$("view-all").onclick=()=>{$("search").value="";$("filter").value="all";render();toast("Showing your complete collection.");};
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));btn.classList.add("active");if(btn.dataset.action==="add"){openAdd();return;}if(btn.dataset.view==="books"){$("search").value="";$("filter").value="all";render();$("page-name").textContent="All books";$("heading").innerHTML="Every book, <em>in its place.</em>";}else{$("page-name").textContent="Dashboard";$("heading").innerHTML="A calm space for <em>curious minds.</em>";}}));
$("today").textContent=new Intl.DateTimeFormat("en",{weekday:"short",month:"short",day:"numeric",year:"numeric"}).format(new Date());
render();
