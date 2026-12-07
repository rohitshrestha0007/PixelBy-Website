/* Runs first: marks JavaScript as available and plays the logo intro once per visit */
document.documentElement.classList.add('js');try{if(!sessionStorage.getItem('pxb-intro')){document.documentElement.classList.add('intro');sessionStorage.setItem('pxb-intro','1')}}catch(e){}
