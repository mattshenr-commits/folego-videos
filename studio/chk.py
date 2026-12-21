import sys,json,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.getcwd()+'/'+sys.argv[1]); pg.wait_for_timeout(400)
    print('errs',errs, pg.evaluate('S.length'))
    b.close()
