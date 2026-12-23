"""Renderiza uma capa (1080x1920) a partir de um HTML de capa. Uso: python3 capa.py <capa.html> <saida.png>
Base: exemplos/capa_ep14.html (mude só o trecho entre ' // tag' e ' // carimbo'). Conteúdo dentro de y 300-1440."""
import sys,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+os.path.abspath(sys.argv[1]));pg.wait_for_function('window.DONE')
    pg.locator('canvas').screenshot(path=sys.argv[2]);b.close()
print(sys.argv[2])
