function lockScreen(b) {
    var lockDiv = document.getElementById('lockDiv');
    if(b) {
        if(lockDiv) {
            return;
        }
        lockDiv = document.createElement("DIV");
        lockDiv.style.width = '100%';
        lockDiv.style.height = '100%';
        lockDiv.style.backgroundImage = 'url(./resource/rotate.png)';
        lockDiv.style.position = 'absolute';
        lockDiv.style.zIndex = 99999;
        lockDiv.style.top = '0';
        lockDiv.style.left = '0';
        lockDiv.style.backgroundSize='cover'
        lockDiv.id="lockDiv"
        document.body.appendChild(lockDiv);
        console.log(lockDiv.style.width)
    } else {
        if(!lockDiv) {
            return;
        }
        lockDiv.parentElement.removeChild(lockDiv);
    }
}
window.addEventListener("load", function(){
    if(window.innerWidth < window.innerHeight) {
        lockScreen(true)
    } else {
        lockScreen(false)
    }
    window.addEventListener("resize",function(){
        /*if(window.orientation == 0 || window.orientation == 180) {
            // lock
            console.log("lock screen")
        } else {
            console.log("unlock screen")
        }*/
        if(window.innerWidth < window.innerHeight) {
            lockScreen(true)
        } else {
            lockScreen(false)
        }
    })
})