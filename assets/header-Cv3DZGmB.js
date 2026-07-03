function e(e){let t=document.createElement(`header`);t.classList.add(`header`),console.log(e),t.innerHTML=`
       <div class="container">
            <nav class="header__nav">
                <ul class="menu">
                    <li><a href="/">Главная</a></li>
                    <li><a href="/wallets/">Мои кошельки</a></li>
                    <li><a href="/transactions/">Мои транзакции</a></li>
                </ul>

                <div class="header__right">
                    <a href="" class="btn btn--email">${e.email}</a>
                    <a href="" class="btn btn--exit" onclick="logout(event)">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M6.75 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V3.75C2.25 3.35218 2.40804 2.97064 2.68934 2.68934C2.97064 2.40804 3.35218 2.25 3.75 2.25H6.75"
                                stroke="#FF0000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M12 12.75L15.75 9L12 5.25" stroke="#FF0000" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M15.75 9H6.75" stroke="#FF0000" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </a>
                </div>
            </nav>
        </div>
    `,document.body.prepend(t);let n=window.location.pathname;n.includes(`wallets`)?document.getElementById(`nav-wallets`)?.classList.add(`active`):n.includes(`transactions`)?document.getElementById(`nav-transactions`)?.classList.add(`active`):document.getElementById(`nav-home`)?.classList.add(`active`),window.logout=function(e){e.preventDefault(),localStorage.removeItem(`userId`),window.location.href=`/sign-in/`}}export{e as t};