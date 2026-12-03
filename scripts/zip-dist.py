import os, zipfile

with zipfile.ZipFile('deploy.zip', 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk('dist'):
        for file in files:
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, 'dist')
            zipf.write(full_path, rel_path)

print('📦 deploy.zip successfully created (' + str(os.path.getsize('deploy.zip')) + ' bytes)')
