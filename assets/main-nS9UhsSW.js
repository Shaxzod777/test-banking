import"./style-Bs521Bt5.js";import{t as e}from"./header-Cv3DZGmB.js";function t(e){let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),i=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime(),a=Math.round((r-i)/(1e3*60*60*24));return a===0?`Сегодня`:a===1?`Вчера`:a>1&&a<=7?new Intl.RelativeTimeFormat(`ru`,{numeric:`always`}).format(-a,`day`):t.toLocaleDateString(`ru`,{day:`numeric`,month:`short`,year:`numeric`})}function n(e){let n=document.querySelector(`.transactions table tbody`);if(!(!n||!e)){if(n.innerHTML=``,e.length===0){n.innerHTML=`<tr><td colspan='5'>У вас пока нет транзакций.</td></tr>`;return}e.forEach(e=>{let r=document.createElement(`tr`);r.innerHTML=`
            <td>${e.transactionId||e.id}</td>
            <td>${e.walletName||e.walletId}</td>
            <td>${e.category}</td>
            <td>${e.amount}</td>
            <td>${t(e.date)}</td>
        `,n.appendChild(r)})}}function r(e){let t=document.querySelector(`.wallets__grid`);if(!(!t||!e)){if(t.innerHTML=``,e.length===0){t.innerHTML=`<p>У вас пока нет кошельков.</p>`;return}for(let n of e)t.innerHTML+=`
            <div class="wallets__card">
                <h3>${n.name}</h3>
                <p>${n.currency}</p>
            </div>
        `}}var i=`http://localhost:3000/`,a=localStorage.getItem(`userId`);async function o(){if(!a){location.href=`/sign-in/`;return}let t=await(await fetch(`${i}users/${a}`)).json();e(t),document.querySelector(`h1`).textContent=`Привет, ${t.firstName}!`,document.querySelector(`.user-email`).textContent=t.email,r((await(await fetch(`${i}wallets?userId=${a}`)).json()).slice(0,3)),n((await(await fetch(`${i}transactions?userId=${a}`)).json()).slice(0,10))}o();