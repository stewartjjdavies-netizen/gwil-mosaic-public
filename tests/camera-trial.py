"""Run with python -m http.server 8732 --bind 127.0.0.1 from repo root."""
from playwright.sync_api import sync_playwright
import json, os
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':360,'height':780})
    errors=[]
    page.on('pageerror',lambda exc:errors.append(str(exc)))
    page.goto('http://127.0.0.1:8732/camera-trial.html')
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
        click('#snap')
        wait('n=>at!==n||stage==="edit"',arg=n,timeout=3000)
        if n==0:
            click('#snap')
            wait("stats.retries===1",timeout=2500)
    assert page.evaluate("state()===cube && feed.getTracks()[0].readyState==='ended'")
    click('#again');wait("!$('snap').disabled")
    page.evaluate("drawIndex(2)");page.wait_for_timeout(180);click('#snap')
    wait("stats.rescans===1")
    for lang in range(5):
        page.select_option('#lang',str(lang))
        assert page.evaluate("document.body.scrollWidth<=innerWidth")
    for _ in range(6):click('#next')
    click('#yes')
    assert json.loads(page.input_value('textarea'))['match']
    click('#manual')
    for n,i in enumerate([2,1,5,4,0,3]):
        page.locator('#palette button').nth(i).click()
        for j in range(9):
            if j!=4:page.locator('#grid button').nth(j).click()
        click('#next')
    click('#no')
    assert len(page.input_value('textarea').splitlines())==2
    page.evaluate("() => {navigator.mediaDevices.getUserMedia=async()=>{throw Error()}}")
    click('#start');page.wait_for_selector('#notice')
    assert page.is_visible('#manual')
    assert not errors,errors
    print('PASS synthetic six-face video, duplicate centre, rescan, stop, languages, manual, denied')
    browser.close()
