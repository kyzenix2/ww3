(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  // detonation meter
  var bars=document.getElementById('meterBars');
  for(var i=0;i<20;i++){bars.appendChild(document.createElement('i'));}
  var levels=[
    {label:'SPARK',pct:10,msg:'A single spark on the timeline. Nothing to see yet.'},
    {label:'FUSE LIT',pct:32,msg:'The fuse is burning. Someone typed "WW3?" in the group chat.'},
    {label:'FIREBALL',pct:56,msg:'Fireball on the feed. WW3 starts climbing the trending list.'},
    {label:'BOMBS AWAY',pct:80,msg:'Bombs away. Draft-letter memes and explosion jokes everywhere.'},
    {label:'MUSHROOM CLOUD',pct:100,msg:'Full detonation. #WW3 is trending worldwide and the Earth mascot is shook.'}
  ];
  var idx=0;
  function render(){
    var L=levels[idx];
    document.getElementById('meterLabel').textContent=L.label;
    document.getElementById('meterPct').textContent=L.pct+'%';
    document.getElementById('meterMsg').textContent=L.msg;
    var on=Math.round(L.pct/100*20);
    Array.prototype.forEach.call(bars.children,function(b,i){b.className=i<on?(L.pct===100?'on max':(i>=14?'on hot':'on')):'';});
  }
  render();

  // explosion effect: flash, shake, ember burst
  var flash=document.getElementById('flash'), page=document.getElementById('page');
  var bursts=[];
  function detonate(x,y,big){
    if(reduce) return;
    flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
    page.classList.remove('shake'); void page.offsetWidth; page.classList.add('shake');
    var n=big?90:50;
    for(var i=0;i<n;i++){
      var a=Math.random()*Math.PI*2, s=(big?4:2.5)+Math.random()*(big?9:6);
      bursts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,life:1,size:2+Math.random()*4,burst:true});
    }
  }
  function centerOf(el){var r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];}
  document.getElementById('boomBtn').addEventListener('click',function(e){
    var c=centerOf(e.currentTarget); detonate(c[0],c[1],true);
    idx=Math.min(idx+1,levels.length-1); render();
  });
  document.getElementById('chargeBtn').addEventListener('click',function(e){
    idx=(idx+1)%levels.length; render();
    var c=centerOf(e.currentTarget); detonate(c[0],c[1],idx===levels.length-1);
  });
  document.querySelectorAll('[data-boom]').forEach(function(card){
    card.addEventListener('click',function(){
      card.classList.remove('boom'); void card.offsetWidth; card.classList.add('boom');
      var c=centerOf(card); detonate(c[0],c[1],false);
    });
  });

  // rising embers
  var cv=document.getElementById('embers');
  if(cv && !reduce){
    var ctx=cv.getContext('2d'), W,H, parts=[];
    function resize(){W=cv.width=window.innerWidth;H=cv.height=window.innerHeight;}
    resize(); window.addEventListener('resize',resize);
    var count=Math.min(70,Math.round(window.innerWidth/18));
    for(var k=0;k<count;k++){parts.push(spawn(true));}
    function spawn(any){return {x:Math.random()*W,y:any?Math.random()*H:H+10,vx:(Math.random()-.5)*.6,vy:-(.4+Math.random()*1.3),size:1+Math.random()*2.6,life:.3+Math.random()*.7,ph:Math.random()*6.28};}
    var t=0;
    function frame(){
      t+=.03;
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<parts.length;i++){
        var p=parts[i];
        p.x+=p.vx+Math.sin(t+p.ph)*.3; p.y+=p.vy;
        if(p.y<-10||p.x<-10||p.x>W+10){parts[i]=spawn(false);continue;}
        var fl=.55+.45*Math.sin(t*3+p.ph);
        ctx.beginPath(); ctx.fillStyle='rgba(255,'+Math.round(120+80*fl)+',40,'+(p.life*fl).toFixed(2)+')';
        ctx.arc(p.x,p.y,p.size,0,6.2832); ctx.fill();
      }
      for(var j=bursts.length-1;j>=0;j--){
        var b=bursts[j];
        b.x+=b.vx; b.y+=b.vy; b.vy+=.18; b.vx*=.985; b.life-=.022;
        if(b.life<=0){bursts.splice(j,1);continue;}
        ctx.beginPath(); ctx.fillStyle='rgba(255,'+Math.round(90+140*b.life)+',60,'+b.life.toFixed(2)+')';
        ctx.arc(b.x,b.y,b.size*(.5+b.life),0,6.2832); ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
