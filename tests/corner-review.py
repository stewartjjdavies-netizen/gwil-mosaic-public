"""Phone-sized replay from interpreted colours. No camera images needed."""
from playwright.sync_api import sync_playwright
import os,json

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=browser.new_page(viewport={'width':390,'height':657},is_mobile=True,has_touch=True)
    page.set_default_timeout(4000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    def fixture(route):
        js=route.fetch().text()
        # Historical captures below were recorded over red/blue. Replay their
        # original camera order through the same review and inference code.
        js=js.replace("holds=['ULF','URB'], topRows=[2,5,8,1,4,7,0,3,6]",
                      "holds=['UFR','UBL'], topRows=[0,1,2,3,4,5,6,7,8]")
        js=js.replace('  function showReading(reading){',"""
        window.acceptView=()=>{if(stage==='preview'&&!window.holdReview)document.querySelector('#accept-view').click()};
        window.captureReading=(values,missing)=>{showReading({values:[...values],uncertain:new Set(missing)});acceptView()};
        window.liveFit=(values,missing)=>{const result=finishByMaths({values:[...values],uncertain:new Set(missing)});acceptView();return result};
        window.mockFrame=()=>{
          stage='live';tracked=true;visibleFaces=[true,true,true];
          pic.fillStyle='#ffffff';pic.fillRect(0,0,size,size);
        };
        window.inspectFit=()=>infer(observed()).count;
        window.askTest=question;
        window.dispute=(i,v)=>{liveCells[i].disputed=v};
        window.deadlineTest=(now,eligible)=>nearDeadline(now,eligible);
        window.stalledFit=(values,i)=>finishByMaths({values:[...values],uncertain:new Set([8,i]),provisional:new Set([i])},true);
        window.warmTest=(ref,samples)=>{
          const patch=rgb=>({rgb,centre:lab(rgb),spread:1,mixed:false});
          const rows=[0,1,2].map(()=>Array.from({length:9},()=>patch(ref)));
          samples.forEach((rgb,i)=>rows[1][i]=patch(rgb));
          const r=readColours(rows,[false,true,false]);
          return r.values.slice(9,9+samples.length).join('');
        };
        window.patchTest=rgbs=>readColours([0,1,2].map(()=>Array.from({length:9},(_,i)=>{const rgb=rgbs[i%rgbs.length];return {rgb,centre:lab(rgb),spread:1,mixed:false}})),[false,false,false]).values.slice(18,22).join("");
        function showReading(reading){""")
        route.fulfill(body=js,content_type='application/javascript')
    page.route('**/corner.js',fixture)
    page.goto('http://127.0.0.1:8732/camera-trial.html')
    page.evaluate("""()=>{
      const canvas=document.createElement('canvas');
      navigator.mediaDevices.getUserMedia=async()=>canvas.captureStream();
      window.done=[]; addEventListener('cube-confirmed',e=>done.push(e.detail.facelets));
    }""")
    page.tap('#two')
    assert page.evaluate('video.srcObject===null')
    assert page.locator('#ready-cube svg g').evaluate_all("gs=>gs.map(g=>g.children[5].getAttribute('fill'))")==['#ffffff','#db183b','#1465cf']
    page.touchscreen.tap(14,18)
    page.evaluate("captureReading('DBFDUFLUDFFFRFFUUUFRRLRUFLD',[11,14])")
    assert '2/2' in page.inner_text('#title')
    page.wait_for_timeout(2200)
    assert page.is_visible('#turn-cube') and page.evaluate('video.srcObject===null')
    assert '180°' in page.inner_text('#turn-cube')
    assert page.locator('#turn-cube svg g').evaluate_all("gs=>gs.map(g=>g.children[5].getAttribute('fill'))")==['#ffffff','#ff8314','#18ae64']
    page.touchscreen.tap(14,18)
    assert page.locator('#turn-cube').count()==0
    assert not page.locator('.choices,#confirm-base').count()
    page.evaluate("captureReading('DULFUDFBD'+'DDBRBRBLFRFUDLBDBR',[9,26])")
    assert page.evaluate('inspectFit()')==3
    def rings():
        return set(page.locator('[data-ring]').evaluate_all('a=>a.map(e=>e.dataset.square)'))
    def paint(key,v):
        page.tap('[data-square="'+key+'"]')
        choice=page.locator('.choices button').nth('URFDLB'.index(v))
        if not choice.is_visible():
            page.tap('#more-colours')
        choice.tap()
    assert rings()=={'F1','F6'}
    assert not page.locator('#confirm-base,#focus-scan').count()
    assert page.evaluate('done.length')==0
    page.tap('[data-square=F1]')
    assert page.locator('.choices button:visible').all_text_contents()==['Red','Orange']
    page.locator('.choices button').nth(5).tap()
    paint('F6','U')
    page.tap('#accept-view')
    assert page.locator('#confirm-base').is_visible()
    assert page.evaluate('done.length')==0
    page.wait_for_selector(".base-model.flat")
    page.tap('[data-index="32"]')
    assert not page.locator('#confirm-base').count()
    page.locator('.choices button').nth(3).tap()
    page.tap("#cancel-base")
    assert not page.locator('#cancel-base').count()
    assert page.evaluate('done.length')==0
    page.tap('#confirm-base')
    entry=json.loads(page.locator('#log textarea').input_value())
    assert len(entry['faceTiming'])==2
    for a in entry['faceTiming']:
        assert a['firstY'] is None
        assert a['faces']['right']['finishMs'] is None or a['view']==1
        assert a['faces']['left']['finishMs'] is None
    times=entry['phaseSeconds']
    assert 'ready' in times and times['turn']>=2.2 and abs(sum(times.values())-entry['seconds'])<.25
    print('PASS elapsed times',times)
    assert page.evaluate('done')==['DBFDUFLUD'+'FRRLRUFLD'+'BFRRFUUUU'+'BBLLDDLFL'+'RFUDLBDBR'+'UDBRBRBLF']
    assert not errors,errors
    print('PASS four doubts, three candidates, coloured recheck, manual edits and compulsory confirmation')
    assert not page.locator('#ten-start').count()
    # A contradictory pair must not present the unknown bottom as an entry form.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate("captureReading('UUUUUUUUUFFFFFFFFFRRRRRRRRR',[])")
    page.tap('#turn-cube')
    page.evaluate("captureReading('UUUUUUUUUFFFFBFFFFFFFFLFFFF',[])")
    assert page.evaluate('inspectFit()===0')
    assert page.is_visible('#rescan-second')
    assert not page.locator('.bottom,.face-tabs,#confirm-base,#focus-scan').count()
    assert page.evaluate('done.length===1')
    with page.expect_download() as request:
        page.get_by_text('Save JSON',exact=True).tap()
    with open(request.value.path()) as f:
        stopped=json.load(f)
    assert stopped['stage']=='preview' and stopped['status']=='partial'
    assert len(stopped['shots'])==2 and stopped['facelets'] is None
    assert any(event[1]=='recheck' and event[3] for event in stopped['trace']['events'])
    assert page.evaluate('done.length===1')
    # Check two unchanged stickers together before switching coloured views.
    assert {'F1','F3'} <= rings()
    for key in ['F1','F3']:
        paint(key,'F')
        assert key not in rings() and not page.locator('#confirm-base').count()
    page.tap('#other-view')
    assert '2/2' in page.inner_text('#title')
    assert not page.locator('#focus-scan,#confirm-base').count()
    page.tap('#rescan-second')
    page.evaluate("captureReading('UUUUUUUUUBBBBBBBBBLLLLLLLLL',[])")
    assert page.is_visible('#confirm-base')
    assert page.evaluate('done.length===1')
    page.tap('#confirm-base')
    assert page.evaluate('done.length===2 && done[1]===CubeCheck.solved')
    print('PASS impossible scan blocked, view 1 retained and base explicitly confirmed')
    # A too-large search cannot produce a confirmation or invent a repair.
    page.tap('#two')
    assert page.evaluate('video.srcObject===null')
    assert page.locator('#ready-cube svg g').evaluate_all("gs=>gs.map(g=>g.children[5].getAttribute('fill'))")==['#ffffff','#db183b','#1465cf']
    page.touchscreen.tap(14,18)
    page.evaluate("captureReading('DBFDUFLUDFFFRFFUUUFRRLRUFLD',Array.from({length:27},(_,i)=>i).filter(i=>i%9!==4))")
    page.tap('#turn-cube')
    page.evaluate("captureReading('DULFUDFBDDDBRBRBLFRFUDLBDBR',Array.from({length:27},(_,i)=>i).filter(i=>i%9!==4))")
    assert page.evaluate('inspectFit()===null')
    assert rings() and not page.locator('.bottom,#confirm-base,.repair').count()
    page.locator('#corner').get_by_text('Rescan view 2',exact=True).tap()
    assert '2/2' in page.inner_text('#title')
    assert page.evaluate('done.length===2')
    assert not errors, errors
    print('PASS search limit, second-view retake and no premature confirmation')

    # Same 8/9 top in both views. The unseen back sticker determines
    # whether one, two or several legal completions remain.
    state='BDRLUUFLFULFBRRBBDLDRFFUDDLLFURDDUUBLFUBLURBFDRDFBLRRB'
    first=state[:9]+state[18:27]+state[9:18]
    second=state[:9][::-1]+state[45:]+state[36:45]
    for gap,reason in [(9,'unique'),(10,'baseQuestion'),(10,None)]:
        page.reload()
        page.evaluate("""()=>{
          const canvas=document.createElement('canvas');
          navigator.mediaDevices.getUserMedia=async()=>canvas.captureStream();
          window.done=[]; addEventListener('cube-confirmed',e=>done.push(e.detail.facelets));
        }""")
        page.tap('#two')
        page.tap('#ready-cube')
        top=0 if reason else 1
        page.evaluate('a=>captureReading(...a)',[first,[top]])
        page.tap('#turn-cube')
        def sample():
            return page.evaluate('a=>liveFit(...a)',[second,[8-top,gap]])
        if reason!='unique':
            assert not sample()
            page.wait_for_timeout(650)
        assert sample()==bool(reason)
        assert page.evaluate('done.length===0')
        if not reason:
            assert not page.locator('.bottom,#confirm-base').count()
            continue
        if reason=='baseQuestion':
            assert not page.locator('#confirm-base').count()
            index=int(page.locator('.ask').get_attribute('data-index'))
            assert 27<=index<36
            page.locator('.choices button').nth('URFDLB'.index(state[index])).tap()
        assert page.locator('.bottom').get_attribute('data-face')=='D'
        assert page.evaluate('done.length===0')
        page.tap('#confirm-base')
        assert page.evaluate('done')==[state]
        timing=page.evaluate("JSON.parse(document.querySelector('#log textarea').value.trim()).faceTiming")
        assert timing[0]['missing'][-1][1]=='U1'
        assert timing[1]['missing'][-1][1]==f'U1 B{gap-8}'
        assert timing[1]['finishBy']==reason
    assert not errors,errors
    print('PASS scan two early unique, single base question, unresolved gaps and missing positions')

    # Ring the correct sticker on either face even after a half turn.
    for top,gap,index,key in [(0,10,46,'B2'),(1,9,1,'U2')]:
        page.reload()
        page.evaluate("""()=>{
          const canvas=document.createElement('canvas');
          navigator.mediaDevices.getUserMedia=async()=>canvas.captureStream();
          window.done=[]; addEventListener('cube-confirmed',e=>done.push(e.detail.facelets));
        }""")
        page.tap('#two')
        page.tap('#ready-cube')
        page.evaluate('a=>captureReading(...a)',[first,[top]])
        page.tap('#turn-cube')
        page.evaluate('mockFrame()')
        assert not sample()
        page.wait_for_timeout(650)
        page.evaluate('window.holdReview=true;mockFrame()')
        assert sample()
        assert page.evaluate('video.srcObject===null && !done.length')
        assert not page.locator('#confirm-base,canvas.ask').count()
        page.tap('[data-ring][data-square="'+key+'"]')
        assert page.locator('.choices button:visible').count()==2
        page.locator('.choices button').nth('URFDLB'.index(state[index])).tap()
        assert page.locator('#view-cube').count()
        page.tap('#accept-view')
        assert page.evaluate('!done.length')
        assert page.locator('.bottom').get_attribute('data-face')=='D'
        page.tap('#confirm-base')
        assert page.evaluate('done')==[state]
        reviews=json.loads(page.input_value('#log textarea').splitlines()[-1])['trace']['reviews']
        assert len(reviews)==2 and key in reviews[1]['flagged']
        change=reviews[1]['changes'][0]
        assert change['square']==key and 0<=change['choiceMs']<=change['elapsedMs']<=reviews[1]['durationMs']
    print('PASS ringed side and reversed top, two choices, timings and base confirmation')

    # Three side gaps per view, with the repeated top already complete.
    page.reload()
    page.evaluate("""()=>{
      const canvas=document.createElement('canvas');
      navigator.mediaDevices.getUserMedia=async()=>canvas.captureStream();
      window.done=[];addEventListener('cube-confirmed',e=>done.push(e.detail.facelets));
    }""")
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate('a=>captureReading(...a)',[first,[17,20,23]])
    page.tap('#turn-cube')
    assert not page.evaluate('a=>liveFit(...a)',[second,[15,16,18,19]])
    assert page.evaluate('a=>liveFit(...a)',[second,[15,16,18]])
    assert page.evaluate('done.length===0')
    page.tap('#confirm-base')
    assert page.evaluate('done')==[state]
    assert not errors,errors
    print('PASS six missing stickers, seven deferred, explicit base confirmation')

    # Replay the saved low-light scan, before either manual correction.
    page.reload()
    page.evaluate("""()=>{
      const canvas=document.createElement('canvas');
      navigator.mediaDevices.getUserMedia=async()=>canvas.captureStream();
      window.done=[];addEventListener('cube-confirmed',e=>done.push(e.detail.facelets));
    }""")
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate("captureReading('BDRLUUFLFLDRFFUDDLULFBRRBBD',[])")
    page.tap('#turn-cube')
    page.evaluate("captureReading('BLFUULRDBDRDBBLBRBLFUBLURBF',[])")
    assert page.evaluate('inspectFit()')==4
    assert {'B4','B7'} <= rings()
    assert not page.locator('#confirm-base').count()
    paint('B4','F')
    paint('B7','R')
    page.tap('#accept-view')
    assert page.locator('.bottom').get_attribute('data-face')=='D'
    assert not page.locator('.ask').count()
    assert page.evaluate('done')==[]
    page.tap('#confirm-base')
    assert page.evaluate('done')==[state]
    assert not errors,errors
    print('PASS two original shots, four candidates, B4 red and B7 blue checked together')

    # Eight legal completions. The bottom left back corner is inferred and
    # the camera asks about the adjacent edge, followed by one base edge.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate('s=>captureReading(s,[15,16,26])',first)
    page.tap('#turn-cube')
    page.evaluate('mockFrame()')
    assert not page.evaluate('s=>liveFit(s,[10,15,16])',second)
    page.wait_for_timeout(1250)
    page.evaluate('mockFrame()')
    page.evaluate('window.holdReview=true')
    assert page.evaluate('s=>liveFit(s,[10,15,16])',second)
    page.tap('[data-ring][data-square="B8"]')
    page.locator('.choices button').nth(1).tap()
    page.tap('#accept-view')
    page.evaluate('window.holdReview=false')
    assert page.locator('.ask').get_attribute('data-index')=='28'
    page.locator('.choices button').nth(2).tap()
    assert page.evaluate('done')==[state]
    page.tap('#confirm-base')
    assert page.evaluate('done')==[state,state]
    print('PASS eight candidates, ringed back edge, base question and explicit confirmation')

    # Unreliable top in view one. Keep view two, repair its one yellow
    # recorded as white, and still require explicit base confirmation.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate("s=>captureReading(s.slice(0,5)+'RFFL'+s.slice(9),[1,2,4,15])",first)
    page.tap('#turn-cube')
    page.evaluate("s=>captureReading(s.slice(0,11)+'U'+s.slice(12),[])",second)
    assert {'U8','B3'} <= rings() and page.is_visible('#rescan-first')
    assert not page.locator('#confirm-base').count()
    page.tap('#rescan-first')
    page.tap('#ready-cube')
    page.evaluate('s=>captureReading(s,[])',first)
    assert page.evaluate('done.length')==2
    assert 'B3' in rings()
    paint('B3','D')
    page.tap('#accept-view')
    page.tap('#confirm-base')
    assert page.evaluate('done')==[state,state,state]
    assert not errors,errors
    print('PASS unreliable top, retake first view without losing second')

    # A settled red changed to orange. Taking the last reading alone
    # gives a legal but incorrect cube. Replay from that dispute onwards.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate('s=>captureReading(s,[])',first)
    page.tap('#turn-cube')
    page.evaluate("mockFrame();dispute(26,'F')")
    page.evaluate('window.holdReview=true')
    assert page.evaluate("s=>liveFit(s.slice(0,26)+'B',[15])",second)
    page.tap('[data-ring][data-square="L9"]')
    assert page.locator('.choices button:visible').all_text_contents()==['Red','Orange']
    page.locator('.choices button').nth(2).tap()
    page.tap('#accept-view')
    page.evaluate('window.holdReview=false')
    page.wait_for_selector('.base-model.flat')
    assert page.locator('.bottom button').count()==9
    assert page.locator('.bottom .risk').count()==1
    assert page.evaluate('done.length')==3
    page.tap('#confirm-base')
    assert page.evaluate('done')==[state]*4
    assert not errors,errors
    print('PASS disputed corner, two ringed options, base hint and confirmation')

    # Warm orange can look red in low light. Include real reds as controls.
    assert page.evaluate('patchTest([[174,28,3],[121,27,2],[146,18,32],[90,13,18]])')=='BBFF'
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate('s=>captureReading(s,[0])',first)
    page.tap('#turn-cube')
    page.evaluate('mockFrame()')
    assert not page.evaluate('deadlineTest(100,true)')
    assert not page.evaluate('deadlineTest(1400,false)')
    assert page.evaluate('deadlineTest(1600,true)')
    # A surplus should leave a gap, even if the raw value looks certain.
    page.evaluate('window.holdReview=true')
    assert page.evaluate("s=>stalledFit(s.slice(0,10)+'F'+s.slice(11),10)",second[:8]+'?'+second[9:])
    page.tap('[data-ring][data-square="B2"]')
    assert page.locator('.choices button:visible').count()==2
    page.locator('.choices button').nth('URFDLB'.index(state[46])).tap()
    page.tap('#accept-view')
    page.evaluate('window.holdReview=false')
    assert page.evaluate('done.length')==4
    page.tap('#confirm-base')
    assert page.evaluate('done')==[state]*5
    assert not errors,errors
    print('PASS orange in shade, stalled surplus, ringed question and explicit base confirmation')

    # A single correction would make the inferred base impossible.
    # Keep both edits local until the player checks the whole face.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate("captureReading('DLFUUULLF?FLDFDL?RDFRLRRUDF',[9,16])")
    page.tap('#turn-cube')
    page.evaluate("captureReading('FLLUUUFLDU??FBURFFRLURLRLBB',[10,11])")
    page.wait_for_selector('.base-model.flat')
    page.evaluate("""()=>{
      const original=CubeComplete;window.calls=0;
      window.CubeComplete={fits(...args){calls++;return original.fits(...args)}};
    }""")
    def change(i,f):
        page.tap('[data-index="'+str(i)+'"]')
        page.locator('.choices button').nth('URFDLB'.index(f)).tap()
    for i in range(27,36):
        if i!=31:change(i,'L')
    assert page.is_disabled('[data-index="31"]')
    assert page.evaluate('calls')==0
    page.tap('#check-base')
    assert page.is_visible('#undo-base') and not page.locator('#confirm-base').count()
    for _ in range(8):page.tap('#undo-base')
    assert page.is_disabled('#check-base')
    page.evaluate('calls=0')
    change(34,'U')
    assert not page.locator('#rescan-first,#confirm-base').count()
    change(28,'D')
    assert page.evaluate('calls')==0
    page.tap('#check-base')
    assert page.evaluate('calls>0 && done.length===5')
    assert not page.locator('#confirm-base').count()
    assert 'R2' in rings()
    paint('R2','B')
    page.tap('#accept-view')
    page.tap('#confirm-base')
    assert page.evaluate('done.at(-1)')=='DLFUUULLFDBRLRRUDFBFLDFDLFRDDBRDBUUDRLURLRLBBUBBFBURFF'
    assert not errors,errors
    print('PASS all eight base edits, invalid draft, undo, two changes, single repair and explicit approval')

    # Change several stickers in both views. Undo and manual changes
    # back to the original colours should leave no net edits.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate('window.holdReview=true')

    page.evaluate('s=>captureReading(s,[])',first)
    for key,v in [('F1','R'),('R1','R'),('F1','D')]:
        paint(key,v)
    page.tap('#undo-view')
    assert not page.locator('#turn-cube').count()
    paint('F1',first[9])
    paint('R1',first[18])
    page.tap('#accept-view')
    page.tap('#turn-cube')
    page.evaluate('s=>captureReading(s,[])',second)
    paint('B3','U')
    paint('L1','R')
    paint('B3',second[11])
    paint('L1',second[18])
    assert not page.locator('#confirm-base').count()
    page.tap('#accept-view')
    page.tap('#confirm-base')
    assert page.evaluate('done.at(-1)')==state
    r=json.loads(page.input_value('#log textarea').splitlines()[-1])
    a,b=r['trace']['reviews']
    assert len(a['changes'])==6 and a['changes'][3]['undo']
    assert len(b['changes'])==4 and not b['corrected']
    assert a['accepted']==first and b['accepted']==second
    assert not errors,errors
    print('PASS multiple changes and undo on tilted views, timings and original cube restored')

    # Red and orange under different exposures. A legal deduction fills
    # the unknown without being presented as another colour to check.
    page.tap('#two')
    page.tap('#ready-cube')
    assert page.evaluate('warmTest([88,23,27],[[124,60,41],[139,63,36],[73,22,26]])')=='BBF'
    page.evaluate('s=>captureReading(s,[])',first)
    page.tap('#accept-view')
    page.tap('#turn-cube')
    assert page.evaluate('warmTest([174,67,25],[[183,78,44],[112,37,43],[162,63,26]])')=='BFB'
    page.evaluate('s=>captureReading(s,[9])',second)
    assert page.locator('[data-square="B1"]').count()==1
    assert not page.locator('[data-ring]').count()
    page.tap('#accept-view')
    assert page.is_visible('#confirm-base')
    page.tap('#confirm-base')
    assert page.evaluate('done.at(-1)')==state
    assert not errors,errors
    print('PASS centre comparisons, unanimous deductions and base approval')

    # Six disputed top stickers on scan 1 are all visible on scan 2.
    # Check side-only review, then the reversed top and compulsory base.
    page.tap('#two')
    page.tap('#ready-cube')
    page.evaluate('s=>captureReading(s,[0,1,2,6,7,8])',first)
    assert page.locator('#view-cube [role=button]').count()==16
    assert not page.locator('[data-square^=U],[data-ring]').count()
    assert page.inner_text('#accept-view')=='Looks right'
    page.tap('#accept-view')
    page.tap('#turn-cube')
    page.evaluate('s=>captureReading(s,[])',second)
    assert page.locator('#view-cube [role=button]').count()==24
    assert page.get_attribute('[data-square=U1]','data-cell')=='8'
    assert not page.locator('[data-ring]').count()
    page.tap('#accept-view')
    page.wait_for_selector('.base-model.flat')
    page.tap('#confirm-base')
    run=json.loads(page.input_value('#log textarea').splitlines()[-1])
    assert run['facelets']==state and run['shots'][0][:9]=='???'+first[3:6]+'???'
    assert [v['reviewedFaces'] for v in run['trace']['reviews']]==['FR','UBL']
    assert not errors,errors
    print('PASS two sides first, reversed top second, retained readings and base approval')
