"""Synthetic two-view camera regression. Same server as camera-trial.py."""
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=browser.new_page(viewport={'width':360,'height':760})
    page.set_default_timeout(4000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto('http://127.0.0.1:8732/camera-trial.html')
    page.evaluate("""()=>{
      const board=document.createElement('canvas');board.width=board.height=720;
      const ctx=board.getContext('2d');
      navigator.mediaDevices.getUserMedia=async()=>board.captureStream(24);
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
          const off=9*faces.indexOf((second?'UBL':'UFR')[f]);
          for(let j=0;j<9;j++){
            const A=ids.map(i=>[P[i][0],P[i][1]+tilt*(P[i][0]-.5)]);
            // Bilinear fixture approximates a photographed cube independently of the sampler.
            function pos(u,v){
              const x=(j%3+u)/3,y=(Math.floor(j/3)+v)/3;
              const weights=[(1-x)*(1-y),x*(1-y),x*y,(1-x)*y];
              return [0,1].map(k=>720*((k?0:shift)+A.reduce((t,p,i)=>t+weights[i]*p[k],0)))
            }
            const v=j===4&&f===wrongCentre?3:faces.indexOf(cube[off+(second&&!f?8-j:j)]);
            const hex=doubt===f*9+j?'#f05028':colours[(v+(wrong&&!f&&!j?1:0))%6];
            const rgb=hex.slice(1).match(/../g).map((c,i)=>Math.round(parseInt(c,16)*tint[i]*(f===2?shadow:1)));
            ctx.fillStyle='rgb('+rgb.join(',')+')';
            ctx.beginPath();ctx.moveTo(...pos(.01,.01));ctx.lineTo(...pos(.99,.01));ctx.lineTo(...pos(.99,.99));ctx.lineTo(...pos(.01,.99));ctx.fill()
          }
        })
      };
      setInterval(()=>ctx.fillRect(0,0,1,1),40);
    }""")
    def capture():
        page.wait_for_timeout(350)
        page.locator('#corner').get_by_text('Adjust by hand',exact=True).click()
    def accept():
        page.locator('#corner').get_by_text('Read colours',exact=True).click()
        if errors:raise AssertionError(errors)
    for multi in [False, True]:
        page.evaluate("v=>{choose(v);draw(false)}",multi)
        page.click('#two')
        capture()
        box=page.locator('#corner canvas').bounding_box()
        x=box['x']+.5*box['width']
        y=box['y']+.46*box['height']
        page.mouse.move(x,y);page.mouse.down()
        page.mouse.move(x+12,y+3);page.mouse.move(x,y);page.mouse.up()
        page.evaluate("draw(true,true)")
        accept();page.click('#confirm-view')
        capture();accept()
        assert page.is_disabled('#confirm-view') and '8/9' in page.inner_text('#top-check')
        assert 'disagree' in page.inner_text('#notice'), page.inner_text('body')
        page.evaluate("draw(true)")
        page.locator('#corner').get_by_text('Rescan face',exact=True).click()
        capture();accept();page.click('#confirm-view')
        assert page.is_visible('#corner .bottom'), page.inner_text('body')
        assert page.evaluate("matches.length") == int(multi)
        assert page.is_visible('.ask')==multi
        while page.is_visible('.ask'):
            page.evaluate("""()=>{const i=[...document.querySelectorAll('.bottom b')].findIndex(b=>b.className==='ask');
            document.querySelectorAll('.choices button')[faces.indexOf(cube[27+i])].click()}""")
        page.locator('#corner').get_by_text('All match',exact=True).click()
        assert page.evaluate('matches.at(-1)===cube')
    # No shutter tap. An unchanged first view must never count as view two.
    def guides(expected):
        page.wait_for_function("s=>document.querySelector('#corner canvas')?.ariaLabel===s",arg=expected)
    page.evaluate("choose(false);draw(false,false,-1,[1,1,1],0,1,0,1)")
    page.click('#two')
    guides('White ✓, Red, Blue ✓')
    page.wait_for_timeout(1000)
    assert page.evaluate("video.srcObject!==null && document.querySelector('#corner progress').value===0")
    page.evaluate("draw(false,false,-1,[1,1,1],0,1,0,0)")
    guides('White, Red ✓, Blue ✓')
    page.evaluate("draw(false)")
    guides('White ✓, Red ✓, Blue ✓')
    page.wait_for_selector('#confirm-view')
    assert page.evaluate("video.srcObject===null")
    box=page.locator('#corner canvas').bounding_box()
    page.mouse.click(box['x']+.16*box['width'],box['y']+.38*box['height'])
    page.wait_for_selector('#corner .choices')
    page.evaluate("document.querySelectorAll('#corner .choices button')[faces.indexOf(cube[18])].click()")
    page.click('#confirm-view')
    page.locator('#corner').get_by_text('Turn the whole cube',exact=False).wait_for()
    page.wait_for_timeout(1200)
    guides('White ✓, Orange, Green')
    assert page.evaluate("video.srcObject!==null && document.querySelector('#corner progress').value===0")
    page.evaluate("draw(true)")
    guides('White ✓, Orange ✓, Green ✓')
    page.wait_for_selector('#confirm-view')
    assert page.evaluate('video.srcObject===null && matches.length===2')
    assert 'All nine' in page.inner_text('#top-check')
    page.click('#confirm-view')
    page.locator('#corner .bottom').wait_for()
    assert page.evaluate('matches.length===2 && video.srcObject===null')
    page.locator('#corner').get_by_text('All match',exact=True).click()
    assert page.evaluate('matches.length===3 && matches.at(-1)===cube')
    def restart():
        page.locator('#corner').get_by_text('Start again',exact=True).click()
    def accurate():
        page.wait_for_selector('#confirm-view')
        assert page.evaluate('''()=>document.querySelector('#corner canvas').ariaLabel===
          [...'UFR'].map(f=>cube.slice(faces.indexOf(f)*9,faces.indexOf(f)*9+9)).join('').split('').map(nameOf).join(', ')''')
        assert page.is_enabled('#confirm-view')
    for index,arrow in [(0,'↑'),(9,'←'),(18,'→')]:
        page.evaluate('i=>draw(false,false,i)',index)
        page.click('#two')
        page.wait_for_function("a=>document.querySelector('#guidance')?.textContent.includes(a)",arg=arrow)
        message=page.inner_text('#guidance').lower()
        assert 'red' in message and 'orange' in message,message
        assert page.evaluate('video.srcObject!==null')
        page.evaluate('draw(false)')
        accurate()
        restart()
    page.evaluate('draw(false,false,9)')
    page.click('#two')
    page.wait_for_selector('#confirm-view',timeout=8500)
    assert page.is_disabled('#confirm-view') and page.evaluate('video.srcObject===null')
    box=page.locator('#corner canvas').bounding_box()
    page.mouse.click(box['x']+.16*box['width'],box['y']+.38*box['height'])
    page.evaluate("document.querySelectorAll('#corner .choices button')[faces.indexOf(cube[18])].click()")
    accurate()
    restart()
    for scenario in ['[1,.8,.5]', '[1,1,1],.012', '[1,1,1],0,.85', '[1,1,1],0,1,.045']:
        page.evaluate('draw(false,false,-1,'+scenario+')')
        page.click('#two')
        accurate()
        restart()
    page.evaluate('draw(false,false,18)')
    page.click('#two')
    page.wait_for_function("()=>document.querySelector('#guidance')?.textContent.includes('→')")
    page.evaluate("dispatchEvent(new Event('pagehide'))")
    assert page.evaluate('video.srcObject===null')
    page.evaluate('draw(false)')
    page.locator('#corner').get_by_text('Resume camera',exact=True).click()
    accurate()
    restart()
    assert page.evaluate('matches.length===3')
    print('PASS live arrows, recovery, persistent doubt, warm light, offset, side shadow, tilt and interruption')
    assert not errors,errors
    print('PASS both corner views, inconsistent tops, retake, unique and ambiguous bottom, confirmation')
    browser.close()
