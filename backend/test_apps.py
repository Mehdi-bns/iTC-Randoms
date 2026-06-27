import os, sys, time
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
import django
from django.conf import settings

print('INSTALLED_APPS:', settings.INSTALLED_APPS)
sys.stdout.flush()

for app in settings.INSTALLED_APPS:
    t0 = time.time()
    print(f'--- importing {app} ---', flush=True)
    try:
        __import__(app)
    except Exception as e:
        print(f'!!! {app} raised: {e}', flush=True)
    print(f'--- {app} done in {time.time()-t0:.2f}s ---', flush=True)
