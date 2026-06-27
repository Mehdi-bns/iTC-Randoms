import os, time
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
import django
django.setup()
from django.core.checks import registry
print('Registered check tags:', flush=True)
for check in registry.registry.registered_checks:
    print(' -', check, flush=True)
