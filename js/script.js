const buttons=document.querySelectorAll(".add-cart");
const message=document.getElementById("productMessage");

buttons.forEach(button=>{
button.addEventListener("click",()=>{
message.innerHTML="<strong>"+button.dataset.name+"</strong> has been added to your cart!";
});
});

// ----------------
function updateClock() {
    const now = new Date()
    
    const timeString = now.toLocaleTimeString(); 
    

    document.getElementById('clock-display').textContent = timeString; 
}
updateClock(); 
setInterval(updateClock, 1000); 