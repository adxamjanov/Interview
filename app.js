const centerNav = document.getElementById('center-nav')
const menu = document.getElementById('menu')



menu.addEventListener('click', function (){
    if (centerNav.style.marginLeft === '0px') {
        centerNav.style.marginLeft = '50px'
    }else {
        centerNav.style.marginLeft = '-45px'
    }
})