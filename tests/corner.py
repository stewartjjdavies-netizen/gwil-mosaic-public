"""Synthetic two-view camera regression. Same server as camera-trial.py."""
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=browser.new_page(viewport={'width':360,'height':760})
    page.set_default_timeout(7000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto('http://127.0.0.1:8732/camera-trial.html')
    page.evaluate("""()=>{
      const board=document.createElement('canvas');board.width=board.height=720;
      const ctx=board.getContext('2d');
      navigator.mediaDevices.getUserMedia=async()=>board.captureStream(24);
      window.wall=()=>{ctx.fillStyle='#fff';ctx.fillRect(0,0,720,720)};
      window.matches=[];addEventListener('cube-confirmed',e=>matches.push(e.detail.facelets));
      const P=[[.50,.08],[.91,.25],[.89,.73],[.5,.93],[.11,.73],[.09,.25],[.5,.46]];
      window.choose=multiple=>{
        let c=CubeCheck.solved;
        for(let i=0;i<100;i++){
          c=CubeCheck.replay(c,"B2 L D R' U F2 L2 D'");
          let n=CubeComplete.fits(c.slice(0,27)+'?????????'+c.slice(36)).count;
          if((n>1)===multiple){window.cube=c;return}
        }
        throw Error('no fixture')
      };
      window.draw=(second,wrong=false,doubt=-1,tint=[1,1,1],shift=0,shadow=1,tilt=0,wrongCentre=-1)=>{
        ctx.fillStyle='#14171b';ctx.fillRect(0,0,720,720);
        [[0,1,6,5],[5,6,3,4],[6,1,2,3]].forEach((ids,f)=>{
          const off=9*faces.indexOf((second?'URB':'ULF')[f]);
          for(let j=0;j<9;j++){
            const A=ids.map(i=>[P[i][0],P[i][1]+tilt*(P[i][0]-.5)]);
            // Bilinear fixture approximates a photographed cube independently of the sampler.
            function pos(u,v){
              const x=(j%3+u)/3,y=(Math.floor(j/3)+v)/3;
              const weights=[(1-x)*(1-y),x*(1-y),x*y,(1-x)*y];
              return [0,1].map(k=>720*((k?0:shift)+A.reduce((t,p,i)=>t+weights[i]*p[k],0)))
            }
            const v=j===4&&f===wrongCentre?3:faces.indexOf(cube[off+(f?j:(second?[6,3,0,7,4,1,8,5,2]:[2,5,8,1,4,7,0,3,6])[j])]);
            const hex=window.hiddenCells?.includes(f*9+j)?'#050505':window.changed?.includes(f*9+j)?colours[(v+1)%6]:doubt===f*9+j?'#f05028':colours[(v+(wrong&&!f&&!j?1:0))%6];
            const rgb=hex.slice(1).match(/../g).map((c,i)=>Math.round(parseInt(c,16)*tint[i]*(f===2?shadow:1)));
            ctx.fillStyle='rgb('+rgb.join(',')+')';
            ctx.beginPath();ctx.moveTo(...pos(.01,.01));ctx.lineTo(...pos(.99,.01));ctx.lineTo(...pos(.99,.99));ctx.lineTo(...pos(.01,.99));ctx.fill()
          }
        })
      };
      setInterval(()=>ctx.fillRect(0,0,1,1),40);
    }""")
    def capture():
        # Enter manual mode before the synthetic stream auto-accepts the frame.
        page.wait_for_function("""()=>{
          const b=[...document.querySelectorAll('#corner button')].find(b=>b.textContent==='Adjust by hand');
          if(!b||b.disabled)return false;
          b.click();return true;
        }""")
    def accept():
        page.locator('#corner').get_by_text('Read colours',exact=True).click()
        if errors:raise AssertionError(errors)
        page.wait_for_selector('#accept-view')
        assert page.evaluate('video.srcObject===null')
        page.click('#accept-view')
    for multi in [False, True]:
        page.evaluate("v=>{choose(v);draw(false)}",multi)
        page.click('#two');page.click('#ready-cube')
        capture()
        box=page.locator('#corner canvas').bounding_box()
        x=box['x']+.5*box['width']
        y=box['y']+.46*box['height']
        page.mouse.move(x,y);page.mouse.down()
        page.mouse.move(x+12,y+3);page.mouse.move(x,y);page.mouse.up()
        page.evaluate("draw(true,true)")
        accept()
        assert '2/2' in page.inner_text('#title')
        page.click('#turn-cube')
        capture();accept()
        # One conflicting top sticker is now resolved as an unknown.
        assert page.is_visible('#corner .bottom'), page.inner_text('body')
        assert page.evaluate("matches.length") == int(multi)
        while page.is_visible('.ask'):
            page.evaluate("""()=>{const i=+document.querySelector('.ask').dataset.index;
            document.querySelectorAll('.choices button')[faces.indexOf(cube[i])].click()}""")
        assert page.evaluate("matches.length") == int(multi)
        page.click('#confirm-base')
        assert page.evaluate('matches.at(-1)===cube')
    # No shutter tap. An unchanged first view must never count as view two.
    def guides(expected):
        page.wait_for_function("s=>document.querySelector('#corner canvas')?.ariaLabel===s",arg=expected)
    page.evaluate("choose(false);draw(false,false,-1,[1,1,1],0,1,0,1)")
    page.click('#two');page.click('#ready-cube')
    page.wait_for_selector('#accept-view')
    assert page.get_attribute('[data-square=L5]','aria-label').endswith("Green")
    assert not page.locator('[data-square^=U]').count()
    assert page.evaluate('video.srcObject===null && document.documentElement.scrollWidth<=innerWidth')
    page.locator('#corner').get_by_text('Start again',exact=True).click()
    # A mismatched top centre must not let the scanner bind a new top.
    page.evaluate("draw(false,false,-1,[1,1,1],0,1,0,0)")
    page.click('#two');page.click('#ready-cube')
    page.wait_for_selector('#accept-view')
    assert page.locator('#view-cube [role=button]').count()==16
    page.evaluate('draw(false)')
    page.click('#accept-view');page.wait_for_selector('#turn-cube')
    page.click('#turn-cube')
    page.wait_for_timeout(1200)
    guides('White ✓, Blue, Orange')
    assert page.evaluate("video.srcObject!==null && document.querySelector('#corner progress').value>0 && document.querySelector('#corner progress').value<27")
    page.evaluate('draw(true)')
    page.click('#accept-view')
    page.locator('#corner .bottom').wait_for()
    assert page.evaluate('matches.length===2 && video.srcObject===null')
    page.click('#confirm-base')
    assert page.evaluate('matches.length===3 && matches.at(-1)===cube')
    def restart():
        page.locator('#corner').get_by_text('Start again',exact=True).click()
    def accurate():
        page.click('#accept-view');page.wait_for_selector('#turn-cube')
        assert page.evaluate('video.srcObject===null')
        page.click('#turn-cube')
        assert page.evaluate("matches.length===3")
    # Never expose all centres together. Lose the cube completely between
    # readings. The 750 ms deadline should preserve the partial scan in review.
    def mask(indices):
        page.evaluate('a=>{window.hiddenCells=a;draw(false)}',indices)
    def kept(n):
        page.wait_for_function("n=>document.querySelector('#corner progress')?.value===n",arg=n)
    page.evaluate('wall()')
    page.click('#two');page.click('#ready-cube')
    page.wait_for_selector('#tracking-status')
    kept(0)
    mask([4,13,0,11])
    kept(9)
    mask([22,0,11])
    kept(25)
    before=page.locator('#live-readings span').evaluate_all('a=>a.map(b=>b.style.backgroundColor)')
    mask(list(range(27)))
    page.wait_for_selector('#view-cube')
    after=page.locator('#view-cube polygon').evaluate_all("a=>a.map(b=>getComputedStyle(b).fill)")
    assert len(after)==27
    assert all(before[i]==after[i] for i in range(9,27) if i!=11)
    assert page.locator('[data-ring][data-square=L3]').count()==1
    accurate()
    restart()
    # Withheld side stickers keep the live grid open while the votes change.
    mask([0,9,17,26])
    page.click('#two');page.click('#ready-cube')
    kept(23)
    assert page.locator('#live-readings span').count()==27
    assert page.inner_text('#live-readings').count('?')==4
    assert page.get_attribute('#seen-count','aria-label')=='White 8/9, Green 7/9, Red 8/9'
    assert page.locator('#live-readings .needed').count()==1
    page.evaluate("window.changed=[10,11,12,14,15];draw(false)")
    kept(18)
    assert page.is_enabled('#review-live')
    page.click('#review-live')
    accurate()
    restart()
    page.evaluate("window.changed=[];window.hiddenCells=[]")
    print('PASS retained stickers, hidden centres, total occlusion and disagreement')
    for index,arrow in [(9,'←'),(18,'→')]:
        page.evaluate('i=>{window.hiddenCells=[0,1,2,i];draw(false)}',index)
        page.click('#two');page.click('#ready-cube')
        page.wait_for_function("a=>document.querySelector('#guidance')?.textContent.includes(a)",arg=arrow)
        message=page.inner_text('#guidance').lower()
        assert page.locator('#live-readings span').nth(index).evaluate("b=>b.classList.contains('needed')"),message
        assert page.evaluate('video.srcObject!==null')
        page.evaluate('window.hiddenCells=[];draw(false)')
        accurate()
        restart()
    page.evaluate('draw(false,false,9)')
    page.click('#two');page.click('#ready-cube')
    accurate()
    restart()
    for scenario in ['[1,.8,.5]', '[1,1,1],.012', '[1,1,1],0,.85', '[1,1,1],0,1,.045']:
        page.evaluate('draw(false,false,-1,'+scenario+')')
        page.click('#two');page.click('#ready-cube')
        accurate()
        restart()
    page.evaluate('window.hiddenCells=[0,1,2,18];draw(false)')
    page.click('#two');page.click('#ready-cube')
    page.wait_for_function("()=>document.querySelector('#guidance')?.textContent.includes('→')")
    page.evaluate("dispatchEvent(new Event('pagehide'))")
    assert page.evaluate('video.srcObject===null')
    page.evaluate('window.hiddenCells=[];draw(false)')
    page.locator('#corner').get_by_text('Resume camera',exact=True).click()
    accurate()
    restart()
    assert page.evaluate('matches.length===3')
    print('PASS live arrows, recovery, persistent doubt, warm light, offset, side shadow, tilt and interruption')
    assert not errors,errors
    print('PASS both corner views, inconsistent tops, retake, unique and ambiguous bottom, confirmation')
    browser.close()
