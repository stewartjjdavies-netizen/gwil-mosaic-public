"""Run with python -m http.server 8732 --bind 127.0.0.1 from repo root."""
from playwright.sync_api import sync_playwright
import json, os
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':360,'height':780})
    errors=[]
    page.on('pageerror',lambda exc:errors.append(str(exc)))
    early=bool(os.getenv('EARLY'))
    page.goto('http://127.0.0.1:8732/camera-trial.html'+('?early=1' if early else ''))
    if early:
        for _ in range(100):
            if page.evaluate('window.headStartTestReady'):break
            page.wait_for_timeout(50)
        assert page.evaluate('window.headStartTestReady')
        page.evaluate('''() => {
          const post=Worker.prototype.postMessage;
          window.work=[];
          Worker.prototype.postMessage=function(msg,...args){
            work.push(msg);return post.call(this,msg,...args)
          }
        }''')
    page.evaluate("""() => {
      window.updates=[];window.onFaces=(s,r)=>updates.push([s,r]);
      window.confirmations=[];
      addEventListener('cube-confirmed',e=>confirmations.push(e.detail));
    }""")
    page.evaluate("""() => {
      window.drawFace=f=>{
        const ctx=board.getContext('2d');
        ctx.fillStyle='#111';ctx.fillRect(0,0,800,600);
        [...f].forEach((k,i)=>{
          ctx.fillStyle=colours[faces.indexOf(k)];
          ctx.fillRect(148+i%3*168+4,48+Math.floor(i/3)*168+4,160,160);
        })
      };
      window.board=document.createElement('canvas');board.width=800;board.height=600;
      navigator.mediaDevices.getUserMedia=async()=>{
        window.feed=board.captureStream(30);return feed
      };
      window.cube=CubeCheck.replay(CubeCheck.solved,"B2 L D R' U F2 L2 D'");
      window.drawIndex=i=>drawFace(cube.slice(9*i,9*i+9));
      drawIndex(2); window.tick=setInterval(()=>board.getContext('2d').fillRect(0,0,2,2),40);
    }""")
    click=page.click
    def wait(expr,arg=None,timeout=3000):
        for _ in range(timeout//50):
            if page.evaluate(expr,arg):return
            page.wait_for_timeout(50)
        raise AssertionError((expr,page.inner_text("body"),errors))
    click('#start')
    for n,i in enumerate([2,1,5,4,0,3]):
        page.evaluate("i=>drawIndex(i)",i);page.wait_for_timeout(180)
        if n==4:
            page.wait_for_timeout(520)
            assert page.evaluate("updates.some(([s])=>s[4]==='?'&&s[1]!=='?'&&s[7]!=='?')")
            if early:
                assert page.evaluate("work.some(m=>m.type==='solve' && m.cube===cube && m.depth===15)")
            page.evaluate("""() => {
              const ctx=board.getContext('2d');ctx.fillStyle='black';ctx.fillRect(369,269,62,62)
            }""")
            page.wait_for_timeout(150)
        click('#snap')
        wait('n=>at!==n||stage==="edit"',arg=n,timeout=3000)
        if n==0:
            assert page.evaluate("updates.at(-1)[0].replaceAll('?','').length===9")
            click('#snap')
            wait("stats.retries===1",timeout=2500)
    assert page.evaluate("state()===cube && feed.getTracks()[0].readyState==='ended'")
    assert page.evaluate("flags.size===0 && updates.at(-1)[0]===cube")
    if early:
        assert page.evaluate("work.filter(m=>m.type==='solve').length===1")
    click('#again');wait("!$('snap').disabled")
    click('#cancel')
    assert page.evaluate("state()===cube && stream===null && updates.at(-1)[0]===cube")
    click('#again');wait("!$('snap').disabled")
    page.evaluate('pause()')
    assert page.evaluate("stage==='paused' && state()===cube && stream===null")
    click('#snap');wait("!$('snap').disabled")
    page.evaluate("drawFace(ScanCore.turn([...cube.slice(18,27)],1).join(''))")
    page.wait_for_timeout(180);click('#snap')
    wait("stats.rescans===1")
    assert page.evaluate("state()===cube && stats.turns.F===3 && $('corrections').textContent.includes('270')")
    click('#again');wait("!$('snap').disabled")
    page.evaluate("drawIndex(2)");page.wait_for_timeout(180);click('#snap')
    wait("stats.rescans===2")
    assert page.evaluate("state()===cube")
    # Force one red sticker to look closer to orange. Any forced assignment
    # must stay visible for review and be withheld from the partial stream.
    assert page.evaluate("""() => {
      const i=cube.split('').findIndex((x,i)=>x==='F'&&i%9!==4);
      const f=faces[Math.floor(i/9)],tile=raw[f][i%9],old=tile.centre;
      tile.centre=old.map((x,j)=>x*.4+raw.B[4].centre[j]*.6);
      classify();publish();
      const ok=state()===cube && changes.has(f+i%9) && observed()[i]==='?';
      tile.centre=old;classify();publish();return ok
    }""")
    for lang in range(5):
        page.select_option('#lang',str(lang))
        assert page.evaluate("document.body.scrollWidth<=innerWidth")
    for _ in range(6):click('#next')
    assert page.evaluate("confirmations.length===0 && $('proofTest').hidden")
    click('#yes')
    assert page.evaluate("confirmations.length===1 && confirmations[0].facelets===cube")
    if early:
        wait("!$('proofTest').hidden",timeout=15000)
        report=json.loads(page.inner_text('#proofTest'))
        print('Worker result',report)
        assert report['valid'] and report['proven'] and report['firstRevision']<report['revision']

    assert json.loads(page.input_value('textarea'))['match']
    click('#manual')
    assert page.evaluate("$('proofTest').hidden")
    if early:
        page.evaluate('''() => {
          const other=CubeCheck.replay(cube,'U');
          emit(other,'partial');invalidate();emit(cube,'partial');emit(cube,'confirmed')
        }''')
        wait("!$('proofTest').hidden",timeout=10000)
        assert page.evaluate("CubeCheck.solves(cube,JSON.parse($('proofTest').textContent).entered)")
        page.evaluate('invalidate()')

    for n,i in enumerate([2,1,5,4,0,3]):
        page.locator('#palette button').nth(i).click()
        for j in range(9):
            if j!=4:page.locator('#grid button').nth(j).click()
        click('#next')
    click('#no')
    assert page.evaluate("confirmations.length==="+str(2 if early else 1)+" && updates.at(-1)[0]==='?'.repeat(54)")
    assert page.evaluate("updates.every(([s,r],i)=>s.length===54 && (!i||r>updates[i-1][1]))")

    assert len(page.input_value('textarea').splitlines())==2
    page.evaluate("() => {navigator.mediaDevices.getUserMedia=async()=>{throw Error()}}")
    click('#start');page.wait_for_selector('#notice')
    assert page.is_visible('#manual')
    assert not errors,errors
    print('PASS synthetic six-face video, duplicate centre, rescan, stop, languages, manual, denied')
    browser.close()
