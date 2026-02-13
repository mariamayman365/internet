let text = document.querySelector('.text');
let ul = document.querySelector('ul');
let reload = document.querySelector('.reload');

window.onload = function(){
    if (window.navigator.onLine){
        online()
    }else{
        offline()
    }
}

window.addEventListener('online',function(){
     online()
});
window.addEventListener('offline',function(){
     offline()
});
  
reload.onclick = function(){
    Window.location.reload();
}
function offline(){
   text.innerHTML ='offline now';
   text.style.color=('#666');
   ul.classList.remove('hide');
   reload.classList.remove('hide');
}
function online(){
    text.innerHTML = 'online now';
    text.style.color=('green');
    ul.classList.add('hide');
    reload.classList.add('hide');
}