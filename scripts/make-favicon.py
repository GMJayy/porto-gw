# Konversi PNG ikon menjadi favicon.ico multi-ukuran (16/32/48) di src/app/.
from PIL import Image

im = Image.open("/tmp/icon-256.png")
im.save("src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("favicon.ico:", im.size)
