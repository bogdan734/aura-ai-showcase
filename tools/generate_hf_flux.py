import shutil, sys, os, time
from gradio_client import Client
from PIL import Image
c = Client("black-forest-labs/FLUX.1-schnell")
R = "shot on 85mm f/1.8, natural skin texture, fine pores, sharp focus on eyes, editorial photography, ultra realistic, color graded"
J = {
 "kai": [
  ("portrait", 768, 1024, f"Editorial portrait photograph of a 31-year-old Japanese man, tech startup founder, black merino turtleneck, short textured black hair, light stubble, calm confident look at camera, soft window light, blurred modern office, {R}"),
  ("p1", 768, 960, "Minimal desk setup at night, ultrawide monitor with code editor, mechanical keyboard, matte black coffee cup, Tokyo skyline through window, moody blue light, realistic photo"),
  ("p2", 768, 960, f"31-year-old Japanese man in black turtleneck speaking on stage at a tech conference, holding microphone, large screen behind, dramatic stage light, candid photo, {R}"),
  ("p3", 768, 960, "Rooftop of a Shibuya building at dusk, laptop on a concrete ledge, city lights bokeh, cinematic realistic photo"),
 ],
 "marco": [
  ("portrait", 768, 1024, f"Portrait photograph of a 27-year-old Brazilian man, athletic surfer and traveler, sun-tanned skin, wavy dark hair slightly wet, short beard, white linen shirt open collar, warm smile, golden hour beach light, ocean blurred behind, {R}"),
  ("p1", 768, 960, "Surfer riding a turquoise barrel wave at sunrise, spray backlit, action photography, realistic"),
  ("p2", 768, 960, f"27-year-old Brazilian man with wavy dark hair and short beard hiking on a mountain ridge in Patagonia, backpack, dramatic peaks, wide shot, adventure photography, {R}"),
  ("p3", 768, 960, "Van camping at night under milky way in a desert canyon, warm string lights, long exposure realistic photo"),
 ],
 "amelie": [
  ("portrait", 768, 1024, f"Fashion editorial portrait of a 25-year-old French woman, auburn hair in a low bun, freckles, red lipstick, oversized cream wool blazer, gold hoop earrings, elegant gaze at camera, Paris street blurred behind, overcast soft light, {R}"),
  ("p1", 768, 960, f"25-year-old French woman with auburn hair in beige trench coat walking past a Parisian cafe, street style fashion photo, candid, {R}"),
  ("p2", 768, 960, "Flat lay of luxury fashion accessories, leather handbag, silk scarf, perfume bottle, sunglasses on cream linen, soft natural light, editorial still life"),
  ("p3", 768, 960, "Paris balcony at golden hour with Eiffel tower view, croissant and espresso on small table, fashion magazine, realistic photo"),
 ],
 "zara": [
  ("portrait", 768, 1024, f"Lifestyle portrait of a 29-year-old Black British woman with voluminous natural curly hair, warm glowing skin, gold necklace, soft sage green knit sweater, gentle smile at camera, cozy sunlit apartment with plants blurred behind, {R}"),
  ("p1", 768, 960, "Morning yoga on a terracotta mat by a big window, plants, soft sunlight, calm minimal apartment, lifestyle photo, realistic"),
  ("p2", 768, 960, "Overhead shot of a colorful healthy breakfast bowl with berries, granola and matcha latte on a wooden table, morning light, food photography"),
  ("p3", 768, 960, f"29-year-old Black woman with natural curly hair reading a book in a cozy armchair with a cup of tea, warm lamp light, candid lifestyle photo, {R}"),
 ],
}
os.makedirs("assets", exist_ok=True)
for who, items in J.items():
  for i,(name,w,h,prompt) in enumerate(items):
    out = f"assets/{who}-{name}.webp"
    if os.path.exists(out): continue
    for attempt in range(3):
      try:
        r = c.predict(prompt=prompt, seed=100+i*7+len(who), randomize_seed=False, width=w, height=h, num_inference_steps=4, api_name="/infer")
        Image.open(r[0]).save(out, "WEBP", quality=82); print("ok", out, flush=True); break
      except Exception as e:
        print("err", out, str(e)[:200], flush=True); time.sleep(5)
