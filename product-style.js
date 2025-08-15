let cart=document.querySelector('.fa-cart-shopping')
let Totop=document.querySelector('.to-top')
let bar=document.querySelector('.fa-bars')
let menu=document.querySelector('.menue')
let li=document.querySelectorAll('li')
let exit=document.querySelector('.fa-circle-xmark')
let shadow=document.querySelector('.shadow')
let CartMenu=document.querySelector('.CartMenu')
let AddProduct=document.querySelectorAll('.Add-Product')
let list=document.querySelector('.CartMenuBody')
let productname=document.querySelectorAll('.name')
let Productprice=document.querySelectorAll('.price')
let TotalPrice=document.querySelector('.total')
// let Productcard=document.querySelectorAll('.Product-card')
let productimg=document.querySelectorAll('.product-img')
let activeLiIndex=3;
let empty=document.querySelector('.Empty')
// console.log(productimg,productname,Productcard,Productprice)
// console.log(Totop)
let data
let fndAlert=document.querySelector('.foundAlert')
let sucssAdd= document.querySelector('.sucssfulAdd')
let cartquantity=document.querySelector('.quantity-in-cart')
if(localStorage.getItem('data')){
    data=JSON.parse(localStorage.getItem('data'))
}
else{
    data=[]
}

show()
cart.addEventListener('mouseenter',function(){
    cart.style.transform='rotate(360deg)'
})
cart.addEventListener('mouseleave',function(){
    cart.style.transform='rotate(-360deg)'
})
Totop.addEventListener('mouseenter',function(){
    Totop.style.transform='rotate(360deg)'
})
Totop.addEventListener('mouseleave',function(){
    // console.log(1)
    Totop.style.transform='rotate(-360deg)'
})
document.addEventListener('scroll',function(){
    if(scrollY<350){
        Totop.classList.add('to-top-remove')
    }
    else{
        Totop.classList.remove('to-top-remove')
    }
})
Totop.addEventListener('click',function(){
    window.scrollTo({
        top: 0
    })

})
bar.addEventListener('click',function(){
    menu.classList.toggle('active-menue');
    menu.classList.toggle('menue');
    bar.classList.toggle('bar-active')
    console.log(menu.offsetHeight)
})
for(let i=0; i<6; i++){
    li[i].addEventListener('click',function(){
        li[i].classList.add('li-active');
        li[activeLiIndex].classList.remove('li-active')
            activeLiIndex=i
    })
}
cart.addEventListener('click',function(){
    CartMenu.style.right=0
    shadow.style.visibility='visible'
})
exit.addEventListener('click',function(){
    CartMenu.style.right= '-110%'
    shadow.style.visibility='hidden'
})
shadow.addEventListener('click',function(){
    CartMenu.style.right= '-110%'
    shadow.style.visibility='hidden'
})

for(let i=0; i<AddProduct.length; i++){
AddProduct[i].addEventListener('click',function(){
    let product={
        name: productname[i].innerText,
        price:parseFloat(Productprice[i].innerText.slice(2)),
        srcimg: productimg[i].getAttribute('src'),
        quantity: 1
    }
    // console.log(data.find(pr => pr.name==product.name))
    if(data.find(pr => pr.name==product.name) != undefined){
        // console.log(1)
        fndAlert.style.visibility='visible'
        fndAlert.style.opacity=1
        setTimeout(function(){
        fndAlert.style.visibility='hidden'
        fndAlert.style.opacity=0
        },1500)
    }
    else{
    data.push(product)
    sucssAdd.style.visibility='visible'
    sucssAdd.style.opacity=1
    setTimeout(function(){
        sucssAdd.style.visibility='hidden'
        sucssAdd.style.opacity=0
        },1500)
    show()
    }
    // console.log(data)
    
})
}
function show(){
    let num=0
    let total=0;
    list.innerHTML=''
    if(data.length==0) empty.style.display='block';
    else empty.style.display='none';

    for(let i=0; i<data.length; i++){
        list.innerHTML+= ` <div>
                <div class="cartimg">
                    <img src="${data[i].srcimg}" alt="">
                </div>
                <div class="cart-detail">
                    <p>${data[i].name}</p>
                    <span> $ ${(data[i].price*data[i].quantity).toFixed(2)}</span>
                </div>
                <div class="cartButtons">
                    <div class="plus" onclick='plus(${i})'>
                        <i class="fa-solid fa-plus"></i>
                    </div>
                    <div class="quantity">${data[i].quantity}</div>
                    <div class="minus" onclick='minus(${i})'>
                        <i class="fa-solid fa-minus" ></i>
                    </div>
                </div>
                <i class="fa-solid fa-trash" onclick='del(${i})'></i>
            </div>
        </div>
        `
        total += parseFloat(data[i].price) * parseInt(data[i].quantity);
        num += data[i].quantity
    }
    TotalPrice.innerHTML='$ '+total.toFixed(2)
    localStorage.setItem('data',JSON.stringify(data))
    cartquantity.innerText=num
}
let delalert=document.querySelector('.deleteALert')
let delyes=document.querySelector('.Yes')
let delno=document.querySelector('.No')
function del(i){
    delalert.style.visibility='visible'
    delalert.style.opacity='1'
    delyes.onclick=function(){
        data.splice(i,1);
        delalert.style.visibility= 'hidden'
        delalert.style.opacity= 0;
        show()
    }
    delno.onclick=function(){
        delalert.style.visibility= 'hidden'
        delalert.style.opacity= 0;
    }
    
}
function plus(i) {
    data[i].quantity++
    show()
}
function minus(i) {
    if(--data[i].quantity == 0){ del(i)
        data[i].quantity=1
    }
    show()
}
