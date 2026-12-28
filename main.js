(function(){
  var menuBtn=document.getElementById('menuBtn'), nav=document.getElementById('nav');
  menuBtn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded',open?'true':'false');
    menuBtn.innerHTML='<svg class="ic"><use href="'+(open?'#i-close':'#i-menu')+'"/></svg>';
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');});});

  var toast=document.getElementById('toast'), tt;
  function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show');},2200);}
  document.getElementById('copyBtn').addEventListener('click',function(){
    var text='CA: TBA';
    function done(){showToast('Copied "CA: TBA". The official contract is coming soon.');}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,done);}else{done();}
  });

  var bars=document.getElementById('meterBars');
  for(var i=0;i<20;i++){bars.appendChild(document.createElement('i'));}
  var levels=[
    {label:'CALM',pct:12,msg:'The timeline is quiet. For now.'},
    {label:'MURMURS',pct:34,msg:'Someone posted "is this it?" under a news clip.'},
    {label:'TRENDING',pct:58,msg:'WW3 is climbing the trending list. Popcorn sales rising.'},
    {label:'WORLDWIDE',pct:82,msg:'#WW3 is all over the timeline. Draft-letter memes everywhere.'},
    {label:'MEME OVERLOAD',pct:100,msg:'Peak panic meme. The Earth mascot has not put its phone down.'}
  ];
  var idx=0;
  function render(){
    var L=levels[idx];
    document.getElementById('meterLabel').textContent=L.label;
    document.getElementById('meterPct').textContent=L.pct+'%';
    document.getElementById('meterMsg').textContent=L.msg;
    var on=Math.round(L.pct/100*20);
    Array.prototype.forEach.call(bars.children,function(b,i){b.className=i<on?(i>=15?'on hot':'on'):'';});
  }
  document.getElementById('refreshBtn').addEventListener('click',function(){idx=(idx+1)%levels.length;render();});
  render();
})();
