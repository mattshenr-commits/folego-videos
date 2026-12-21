"""Padroniza retratos no visual do Contexto Entrelinhas.
Uso: python3 retrato.py entrada.png saida_base [--face x,y,w,h]
Gera: <saida_base>_recorte.png (retrato tratado, 4:5) e <saida_base>_card.png (card com moldura, fundo transparente)
"""
import sys, cv2, numpy as np
from PIL import Image, ImageOps, ImageEnhance, ImageDraw, ImageFont, ImageFilter
import glob

DARK = np.array([0x0B, 0x1D, 0x7A], float)   # azul profundo (sombras)
MID  = np.array([0x1F, 0x3F, 0xE0], float)   # azul da marca (meios-tons)
LIGHT= np.array([0xF4, 0xF6, 0xFF], float)   # quase branco (luzes)
YEL, WHITE, BLACK = (255, 214, 10), (255, 255, 255), (10, 10, 10)
import os
AB = os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','fonts','archivo-black-400.woff2')

def find_face(img):
    g = cv2.cvtColor(np.array(img.convert('RGB')), cv2.COLOR_RGB2GRAY)
    best = None
    for c in ['haarcascade_frontalface_default.xml', 'haarcascade_frontalface_alt2.xml', 'haarcascade_profileface.xml']:
        det = cv2.CascadeClassifier(cv2.data.haarcascades + c)
        f = det.detectMultiScale(g, 1.08, 5, minSize=(img.width // 10, img.width // 10))
        for r in f:
            if best is None or r[2] * r[3] > best[2] * best[3]: best = r
        if best is not None: break
    return best

def crop45(img, face):
    x, y, w, h = face
    cx, cy = x + w / 2, y + h / 2
    H = h * 3.3                     # rosto ocupa ~1/3 da altura: padrão igual para todos
    W = H * 4 / 5
    top = cy - H * 0.40             # olhos um pouco acima do centro
    left = cx - W / 2
    # limita à imagem
    k = min(1.0, img.width / W, img.height / H)
    if k < 1:
        W, H = W * k, H * k; left = cx - W / 2; top = cy - H * 0.40
    left = max(0, min(left, img.width - W)); top = max(0, min(top, img.height - H))
    return img.crop((int(left), int(top), int(left + W), int(top + H))).resize((1080, 1350), Image.LANCZOS)

def tritone(img):
    g = ImageOps.grayscale(img)
    g = ImageOps.autocontrast(g, cutoff=1)
    g = ImageEnhance.Contrast(g).enhance(1.25)
    a = np.asarray(g, float) / 255.0
    a = a[..., None]
    lo = DARK + (MID - DARK) * np.clip(a / 0.5, 0, 1)
    hi = MID + (LIGHT - MID) * np.clip((a - 0.5) / 0.5, 0, 1)
    out = np.where(a < 0.5, lo, hi)
    # grão sutil para unificar fotos e pinturas
    rng = np.random.default_rng(7)
    out = out + rng.normal(0, 4, out.shape)
    return Image.fromarray(np.clip(out, 0, 255).astype('uint8'))

def card(portrait):
    pw, ph = portrait.size  # 1080x1350
    B, OFF = 18, 34
    W, H = pw + 2 * B + OFF, ph + 2 * B + OFF
    c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    d.rectangle([OFF, OFF, W - 1, H - 1], fill=YEL)                       # bloco amarelo deslocado
    d.rectangle([0, 0, pw + 2 * B - 1, ph + 2 * B - 1], fill=WHITE)       # moldura branca
    c.paste(portrait, (B, B))
    # selo "//" no canto
    f = ImageFont.truetype(AB, 74)
    tag = Image.new('RGBA', (150, 110), YEL + (255,))
    ImageDraw.Draw(tag).text((75, 52), '//', font=f, fill=(0x1F, 0x3F, 0xE0), anchor='mm')
    c.paste(tag, (B + 28, B + 28))
    return c

if __name__ == '__main__':
    src, base = sys.argv[1], sys.argv[2]
    img = Image.open(src).convert('RGB')
    if '--face' in sys.argv:
        face = tuple(int(v) for v in sys.argv[sys.argv.index('--face') + 1].split(','))
    else:
        face = find_face(img)
        if face is None: sys.exit('rosto não encontrado: passe --face x,y,w,h')
    print('rosto', tuple(int(v) for v in face))
    p = tritone(crop45(img, face))
    p.save(base + '_recorte.png')
    card(p).save(base + '_card.png')
