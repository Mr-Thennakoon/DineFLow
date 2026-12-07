
function showPopup(event){
  event.preventDefault();
  document.getElementById("showName").innerText = document.getElementById("name").value;
  document.getElementById("popupBg").style.display = "flex";
}

function closeBtn(){
    document.getElementById("popupBg").style.display = "none"; 
    window.location.href="index.html";
}

function closePopup(event){
     if(event.target.id=="popupBg") closeBtn();
    }
