// Header / footer dùng chung cho 5 trang demo
(function(){
  const pages=[['index.html','TOP'],['training.html','トレーニング・料金'],['cafe.html','カフェ'],['about.html','店舗紹介・アクセス'],['contact.html','お問い合わせ']];
  const here=(location.pathname.split('/').pop()||'index.html');
  const li=pages.map(([h,t])=>`<li><a href="${h}"${h===here?' aria-current="page"':''}>${t}</a></li>`).join('');
  const logo=`<a class="logo" href="index.html"><b>LUMIÈRE</b><small>WOMEN'S GYM &amp; CAFÉ</small></a>`;
  document.body.insertAdjacentHTML('afterbegin',
    `<div class="demo-bar">提案用デモサイトです（架空の店舗・掲載内容はすべてサンプル）</div>
     <header><div class="wrap nav">${logo}
       <ul class="menu" id="menu">${li}</ul>
       <a class="btn" href="contact.html">体験予約</a>
       <button class="burger" aria-label="メニュー" aria-controls="menu" aria-expanded="false">☰</button>
     </div></header>`);
  document.body.insertAdjacentHTML('beforeend',
    `<footer><div class="wrap"><div class="cols">
       <div>${logo}<p style="margin-top:14px">〒000-0000 ○○県○○市○○町1-2-3<br>平日 7:00–22:00 / 土日祝 9:00–19:00</p></div>
       <nav>${pages.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav>
     </div>
     <p class="demo-note">※ 本サイトは制作提案用のデモです。店舗名・住所・料金・写真はすべて架空のサンプルで、実在の店舗とは関係ありません。写真はフリー素材（Pexels）のイメージで、撮影後に差し替える想定です。</p>
     <p class="demo-note" style="border:0;margin-top:6px;padding:0">© LUMIÈRE (demo)</p></div></footer>
     <div class="spcta"><a class="btn ghost" href="training.html#price">料金を見る</a><a class="btn" href="contact.html">無料体験を予約</a></div>`);
  const b=document.querySelector('.burger'),m=document.getElementById('menu');
  b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
  document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));
})();
