import os, sys, json
SP = os.path.join(r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend\venv\Lib', 'site-packages')
for sub in ('', 'win32', os.path.join('win32','lib'), 'Pythonwin'):
    sys.path.insert(0, os.path.join(SP, sub))
os.add_dll_directory(os.path.join(SP, 'pywin32_system32'))
sys.stdout.reconfigure(encoding='utf-8')
import win32com.client as win32

ROOT = r'C:\Users\phipb\OneDrive\Desktop\test'
todo = json.load(open('todo.json', encoding='utf-8'))
word = win32.DispatchEx('Word.Application'); word.Visible = False; word.DisplayAlerts = 0
out = {}
try:
    for row in todo:
        fn = row['file']
        if fn in out:
            continue
        doc = word.Documents.Open(os.path.join(ROOT, row['cats'][0], fn),
                                  ReadOnly=True, AddToRecentFiles=False, Visible=False)
        doc.Repaginate()
        pars = []
        for i in range(1, doc.Paragraphs.Count + 1):
            r = doc.Paragraphs(i).Range
            pars.append([r.Information(3), r.Text.rstrip('\r\x07')])
        doc.Close(SaveChanges=0)
        out[fn] = pars
        print(fn[:45], len(pars), 'ย่อหน้า', pars[-1][0], 'หน้า', flush=True)
finally:
    word.Quit()
json.dump(out, open('wordpages.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('เสร็จ', len(out), 'ไฟล์', flush=True)
