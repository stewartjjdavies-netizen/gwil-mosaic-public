"""Run from the local trial server on port 8732 with Python Playwright."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=browser.new_page(viewport={'width':360,'height':760},has_touch=True)
    page.set_default_timeout(5500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("localStorage.setItem('cubeQuest.firstMosaic.v1','1')")
    page.goto('http://127.0.0.1:8732/index.html')
    session=page.context.new_cdp_session(page)
    def down(x,y):
        session.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    def up():
        session.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    def press(selector):
        el=page.locator(selector)
        el.scroll_into_view_if_needed()
        r=el.bounding_box()
        down(r['x']+r['width']/2,r['y']+r['height']/2)
    page.click('[data-do=pictures]')
    for n,selector in enumerate(['#miniSize','#small','#large']):
        page.click(selector)
        page.evaluate('openRace()')
        assert 'anywhere' in page.inner_text('#raceHelp')
        page.tap('#raceStart')
        page.tap('#countNumber')
        page.wait_for_selector('#raceStop:visible')
        assert page.evaluate('storedTimes().length')==n
        page.tap('#racePause')
        page.tap('#pictureCover')
        assert page.evaluate('runClock.frozen')
        page.tap('#racePause')
        page.wait_for_timeout(220)
        if n==1:down(2,2)
        else:press('#raceStop' if n else '#raceImage')
        assert page.is_visible('#raceSummary') and page.evaluate('runClock===null')
        t=page.evaluate('storedTimes()[0]')
        assert t['key'].split(':')[1]==['9','18','30'][n],t
        page.wait_for_timeout(250)
        up()
        assert page.evaluate('storedTimes().length')==n+1 and page.is_visible('#raceSummary')
        page.tap('#raceClose')
        print('PASS',selector,t['ms'])
    page.evaluate('openRace()')
    page.tap('#raceStart')
    page.wait_for_selector('#raceStop:visible')
    page.tap('#raceClose')
    page.tap('#confirmBox #ok')
    assert page.evaluate('storedTimes().length===3 && !runClock')
    page.click('#miniSize')
    page.click('#workModes button:first-child')
    k=page.evaluate("Array.from({length:9},(_,i)=>i).find(i=>new Set(cubeFace(pixels,i)).size>1)")
    page.locator('#grid').scroll_into_view_if_needed()
    r=page.locator('#grid').bounding_box()
    page.touchscreen.tap(r['x']+r['width']*(k%3+.5)/3,r['y']+r['height']*(k//3+.5)/3)
    button='button[data-do=physical]'
    page.wait_for_selector(button)
    page.tap('#solo .solveActions',position={'x':1,'y':1})
    assert page.is_visible(button)
    press(button)
    assert not page.is_visible(button)
    up()
    assert not errors,errors
    print('PASS individual tile first contact')
    browser.close()
