import json, time, urllib.request, urllib.error, io, os, sys
from PIL import Image
API = "https://aihorde.net/api/v2"
H = {"User-Agent": "aura-showcase/1.0 (personal prototype)", "apikey": "0000000000", "Client-Agent": "aura-showcase:1.0:anonymous", "Content-Type": "application/json"}
R = "shot on 85mm f/1.8, natural skin texture, fine pores, sharp focus on eyes, editorial photography, ultra realistic"
JOBS = [
 ("amelie-portrait", 768, 1024, f"Fashion editorial portrait of an adult French woman in her mid twenties, auburn hair in a low bun, freckles, red lipstick, oversized cream wool blazer, gold hoop earrings, elegant gaze at camera, Paris street blurred behind, overcast soft light, {R}"),
 ("zara-portrait", 768, 1024, f"Lifestyle portrait of an adult Black British woman in her late twenties with voluminous natural curly hair, warm glowing skin, gold necklace, soft sage green knit sweater, gentle smile at camera, cozy sunlit apartment with plants blurred behind, {R}"),
 ("marco-p3", 768, 960, "Van camping at night under the milky way in a desert canyon, warm string lights, long exposure realistic photo"),
 ("amelie-p1", 768, 960, f"Adult woman with auburn hair in a beige trench coat walking past a Parisian cafe, street style fashion photo, candid, {R}"),
 ("amelie-p2", 768, 960, "Flat lay of luxury fashion accessories, leather handbag, silk scarf, perfume bottle, sunglasses on cream linen, soft natural light, editorial still life"),
 ("amelie-p3", 768, 960, "Paris balcony at golden hour with Eiffel tower view, croissant and espresso on a small table, fashion magazine, realistic photo"),
 ("zara-p1", 768, 960, "Morning yoga on a terracotta mat by a big window, plants, soft sunlight, calm minimal apartment, lifestyle photo, realistic"),
 ("zara-p2", 768, 960, "Overhead shot of a colorful healthy breakfast bowl with berries, granola and matcha latte on a wooden table, morning light, food photography"),
 ("zara-p3", 768, 960, f"Adult Black woman with natural curly hair reading a book in a cozy armchair with a cup of tea, warm lamp light, candid lifestyle photo, {R}"),
]
MODELS = ["Flux.1-Schnell fp8 (Compact)", "ICBINP XL", "AlbedoBase XL 3.1"]
def call(path, body=None, method=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers=H, method=method or ("POST" if body else "GET"))
    for i in range(8):
        try:
            with urllib.request.urlopen(req, timeout=60) as r: return json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(8 + i * 4); continue
            raise RuntimeError(f"HTTP {e.code}: {e.read()[:200]}")
    raise RuntimeError("rate limited")
def submit(prompt, w, h, model):
    flux = "Flux" in model
    p = {"prompt": prompt, "params": {"sampler_name": "k_euler" if flux else "k_dpmpp_2m", "cfg_scale": 1 if flux else 5, "width": w, "height": h, "steps": 8 if flux else 28, "n": 1, "karras": not flux},
         "nsfw": False, "censor_nsfw": True, "models": [model], "r2": True, "shared": False, "slow_workers": True}
    return call("/generate/async", p)["id"]
def wait(rid, limit=900):
    t0 = time.time()
    while time.time() - t0 < limit:
        s = call(f"/generate/status/{rid}")
        if s.get("done"): return s
        if s.get("faulted"): raise RuntimeError("faulted")
        time.sleep(6)
    call(f"/generate/status/{rid}", method="DELETE"); raise TimeoutError("queue timeout")
def run(job):
    name, w, h, prompt = job
    out = f"assets/{name}.webp"
    if os.path.exists(out): return
    for model in MODELS:
        try:
            rid = submit(prompt, w, h, model); print("submit", name, model, rid, flush=True)
            s = wait(rid)
            g = s["generations"][0]
            if g.get("censored"): print("censored", name, flush=True); continue
            data = urllib.request.urlopen(urllib.request.Request(g["img"], headers={"User-Agent": "aura-showcase"}), timeout=60).read()
            Image.open(io.BytesIO(data)).convert("RGB").save(out, "WEBP", quality=84); print("ok", out, model, flush=True); return
        except Exception as e:
            print("err", name, model, str(e)[:240], flush=True)
    print("FAILED", name, flush=True)
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(2) as ex: list(ex.map(run, JOBS))
print("ALL DONE", flush=True)
