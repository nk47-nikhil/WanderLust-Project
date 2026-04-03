let newBtn=document.querySelector("#new");
if(newBtn){
newBtn.addEventListener("click",()=>{
    window.location.href="/listings/new";
});
}

let editBtn=document.querySelector(".edit");
if(editBtn){
editBtn.addEventListener("click",()=>{
    // console.log(editBtn.dataset.x);
    window.location.href=`/listings/${editBtn.dataset.id}/edit`
});
}

let dltBtns=document.querySelectorAll(".dlt");
if(dltBtns){
    dltBtns.forEach(btn=>btn.addEventListener("click",async()=>{
      let msg=await fetch(`/listings/${btn.dataset.id}`,{
        method:"DELETE"
       
      });
      window.location.href="/listings";
    }));
}

// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})();

let taxInfo=document.querySelectorAll(".tax-info");


let taxSwitch=document.getElementById("switchCheckDefault");
taxSwitch.addEventListener("click",()=>{
  if(taxSwitch.checked)
  taxInfo.forEach(el=>{el.setAttribute("class","")});
else
taxInfo.forEach(el=>{el.setAttribute("class","tax-info")});
});