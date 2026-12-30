"""Emulate torch availability and rejection on a real browser video stream."""
import os, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page=browser.new_page(viewport={'width':360,'height':680},is_mobile=True,has_touch=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(6000)
    def fixture(route):
        js=route.fetch().text().replace('  function showReading(reading){',"""window.votes=(sequence)=>{
          const cell={};
          return [...sequence].map(s=>{
            const v=s.toUpperCase();
            cell.hits=cell.candidate===v?cell.hits+1:1;cell.candidate=v;
            vote(cell,v,s===v,s===v ? .2 : .08);
            return [cell.value,cell.conflict,cell.strength];
          })
        };
        window.finishFirst=()=>showReading({values:[...'UUUUUUUUULLLLLLLLLFFFFFFFFF'],uncertain:new Set([0,1,2,3,4,5,6,7,8])});
        function showReading(reading){""")
        route.fulfill(body=js,content_type='application/javascript')
    page.route('**/corner.js',fixture)
    page.goto('http://127.0.0.1:8732/camera-trial.html')
    page.evaluate("""()=>{
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=720;
      const ctx=canvas.getContext('2d');
      setInterval(()=>ctx.fillRect(0,0,720,720),50);
      navigator.mediaDevices.getUserMedia=async()=>{
        const stream=canvas.captureStream(12);
        const track=window.track=stream.getVideoTracks()[0];
        let on=false,z=1;window.zoomCalls=[];
        window.calls=[];
        track.getCapabilities=()=>({torch:window.support,zoom:window.zoomRange});
        track.getSettings=()=>({torch:on,zoom:z});
        track.applyConstraints=async({advanced})=>{
          if(window.zoomRange&&advanced[0].zoom!==undefined){
            zoomCalls.push(advanced[0].zoom);
            if(window.rejectZoom)throw Error('zoom denied');
            z=advanced[0].zoom;
          }
          calls.push(advanced[0].torch);
          if(window.rejectTorch)throw Error('blocked');
          on=advanced[0].torch;
        };
        return stream;
      };
    }""")
    def export():
        with page.expect_download() as request:
            page.get_by_text('Save JSON',exact=True).tap()
        with open(request.value.path()) as f:
            return json.load(f)
    for option in [False,True,[False,True]]:
        page.evaluate('v=>window.support=v',option)
        page.tap('#two')
        if option is False:
            assert export()['stage']=='ready'
        page.tap('#ready-cube')
        page.wait_for_selector('#tracking-status')
        assert page.is_visible('#scan-torch')==bool(option)
        if option:
            page.tap('#scan-torch')
            assert page.inner_text('#scan-torch')=='Light on'
            page.tap('#scan-torch')
            assert page.evaluate('calls')==[True,False]
            if option is True:
                page.evaluate('window.rejectTorch=true')
                page.tap('#scan-torch')
                assert page.inner_text('#scan-torch')=='Light unavailable'
                page.evaluate('window.rejectTorch=false')
            else:
                page.tap('#scan-torch')
        else:
            page.wait_for_function("()=>document.querySelector('#guidance').textContent.includes('middle')")
        page.locator('#corner').get_by_text('Start again',exact=True).tap()
        assert page.evaluate("track.readyState==='ended'")
    for enabled,denied in [(True,False),(False,False),(True,True)]:
        page.tap('#two')
        page.tap('#ready-cube')
        page.wait_for_selector('#scan-torch')
        assert page.evaluate('calls')==[]
        page.tap('#scan-torch')
        if not enabled:
            page.tap('#scan-torch')
        page.evaluate('finishFirst()')
        assert page.evaluate("track.readyState==='ended'")
        page.evaluate('v=>window.rejectTorch=v',denied)
        page.tap('#accept-view');page.tap('#turn-cube')
        page.wait_for_selector('#scan-torch')
        assert page.evaluate('calls')==([True] if enabled else [])
        assert page.get_attribute('#scan-torch','aria-pressed')==str(enabled and not denied).lower()
        if denied:
            assert page.inner_text('#scan-torch')=='Light unavailable'
        page.locator('#corner').get_by_text('Start again',exact=True).tap()
        data=export()
        assert data['status']=='abandoned' and data['match'] is None
        torch=data['trace']['torch']
        assert [e[2] for e in torch if e[1]==2]==(
            ['open','restore','failed' if denied else 'applied','stop'] if enabled else ['open','stop'])
    seq=page.evaluate("votes('RRRRRRlRLLLLLLLL')")
    assert seq[6][0]=='R' and not seq[6][1] and seq[6][2]<seq[5][2]
    assert seq[7][0]=='R' and seq[7][2]>seq[6][2]
    assert seq[-1][0]=='L' and not seq[-1][1]
    assert page.evaluate("votes('RRRLR').at(-1)[0]")== 'R'
    page.evaluate('()=>{window.rejectTorch=false;window.zoomRange={min:1,max:2,step:.5}}')
    page.tap('#two')
    page.tap('#ready-cube')
    page.tap('#scan-torch')
    page.get_by_text('1.5×',exact=True).tap()
    assert page.evaluate('track.getSettings()')==dict(zoom=1.5,torch=True)
    page.evaluate('finishFirst()')
    page.tap('#accept-view');page.tap('#turn-cube')
    page.wait_for_function('()=>track.getSettings().zoom===1.5 && track.getSettings().torch')
    page.evaluate('window.rejectZoom=true')
    page.get_by_text('2×',exact=True).tap()
    assert page.get_by_text('2×',exact=True).is_disabled()
    assert page.get_by_text('1.5×',exact=True).get_attribute('aria-pressed')=='true'
    page.evaluate('''Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
      writeText:async s=>window.copiedLog=JSON.parse(s)}})''')
    page.get_by_text('Copy JSON',exact=True).tap()
    assert page.evaluate("copiedLog.stage==='live' && copiedLog.trace.torch.some(e=>e[2]==='restore')")
    assert page.evaluate("track.readyState==='live'")
    page.evaluate('track.stop()')
    page.locator('#corner').get_by_text('Start again',exact=True).tap()
    page.reload()
    assert export()['status']=='abandoned'
    assert not errors,errors
    print('PASS snapshot before camera, live copy, failed torch restoration and abandoned download after reload')
    print('PASS conflicting and sustained colour evidence, zoom, light restoration and refusal')
    print('PASS unsupported, torch on/off, rejection, blank scene help and track shutdown')
