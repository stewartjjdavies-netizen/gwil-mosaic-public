"""Use the local camera trial server. Optional EARLY=1 uses the actual worker."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=b.new_page(viewport={'width':360,'height':760})
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto('http://127.0.0.1:8732/race-trial.html')
    assert page.evaluate("raceFixtures.every(([s,r])=>CubeCheck.solves(CubeCheck.replay(CubeCheck.solved,s),r))")
    for lang in ['cy','es','ja','zh','en']:
        page.select_option('header select',lang)
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
    page.fill('input[type=number]','3')
    page.click('.go')
    assert page.locator('.moves b').count()==24
    page.get_by_text('›',exact=True).click()
    assert page.locator('b.done').count()==1
    page.click('.go')
    assert page.is_disabled('.stop')
    assert page.locator('.moves').count()==0
    page.click('.stop')
    assert 'You won' in page.inner_text('h1')
    page.click('summary')
    assert page.locator('.moves b').count()==18
    page.click('.go')
    page.get_by_text('New race',exact=True).click()
    page.locator('#race select').select_option('pace')
    page.fill('input[type=number]','0.1')
    page.check('input[type=checkbox]')
    page.click('.go')
    page.click('.go')
    page.get_by_text('Computer finished',exact=False).wait_for(timeout=9000)
    page.click('.stop')
    assert 'Computer won' in page.inner_text('h1')
    page.evaluate("""()=>{
      trial.destroy()
      trial=CubeRace.mount(document.querySelector('#race'),{scrambles:['R'], solve:async()=>({entered:['U']})})
    }""")
    page.click('.go')
    page.get_by_text('Could not verify',exact=False).wait_for()
    if os.getenv('EARLY'):
        page.evaluate("""()=>{
          trial.destroy();
          const w=new Worker('solver/worker.js');
          trial=CubeRace.mount(document.querySelector('#race'),{solve:(cube,{depth})=>new Promise((resolve,reject)=>{
            w.onmessage=({data:m})=>{if(m.type==='answer')resolve(m);if(m.type==='error')reject(m.reason)};
            w.postMessage({type:'solve',id:1,cube,depth});
          })})
        }""")
        page.click('.go')
        page.get_by_text('Ready',exact=False).wait_for(timeout=30000)
    assert not errors,errors
    print('PASS eight fixture replays, five languages, setup, hidden win, visible loss, invalid solution rejection')
    b.close()
