
function showPopup(e){
  e.preventDefault();
  document.getElementById("showName").innerText = document.getElementById("name").value;
  document.getElementById("popupBg").style.display = "flex";
}

function closeBtn(){
    document.getElementById("popupBg").style.display = "none"; 
}

function closePopup(e){
     if(e.target.id=="popupBg") closeBtn(); 
    }
