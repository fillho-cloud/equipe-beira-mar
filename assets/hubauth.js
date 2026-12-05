(function(){var K='bm-hub-pw';
window.HUBPW=function(){try{return localStorage.getItem(K)||sessionStorage.getItem(K)}catch(e){return null}};
window.HUBSET=function(p,rem){try{localStorage.removeItem(K);sessionStorage.removeItem(K);(rem?localStorage:sessionStorage).setItem(K,p)}catch(e){}};
window.HUBOUT=function(){try{localStorage.removeItem(K);sessionStorage.removeItem(K)}catch(e){}};
})();
