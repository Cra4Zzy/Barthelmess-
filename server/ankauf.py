"""Mount as WSGI endpoint /api/ankauf behind a rate-limiting HTTPS proxy."""
import os, ssl, smtplib, io, re
from email import policy
from email.parser import BytesParser
from email.message import EmailMessage
from PIL import Image, ImageOps

def prepare(data,ctype):
    if not ctype.startswith('multipart/form-data;') or re.search('[\r\n]',ctype): raise ValueError()
    form=BytesParser(policy=policy.default).parsebytes(b'Content-Type: '+ctype.encode('ascii')+b'\r\n\r\n'+data)
    fields={}; photos=[]
    for part in form.iter_parts():
        key=part.get_param('name',header='content-disposition')
        raw=part.get_payload(decode=True)
        if key=='photos':
            if len(photos)>=3 or not 0<len(raw)<=5000000: raise ValueError()
            with Image.open(io.BytesIO(raw),formats=['JPEG','PNG','WEBP']) as im:
                if im.width*im.height>24000000: raise ValueError()
                im.thumbnail((2200,2200))
                buf=io.BytesIO()
                ImageOps.exif_transpose(im).convert('RGB').save(buf,'JPEG',quality=88)
                photos.append(buf.getvalue())
        else:
            val=raw.decode().strip()
            if key in fields or not val or len(val)>{'person':80,'subject':120,'phone':40,'body':1200}[key]: raise ValueError()
            fields[key]=val
    msg=EmailMessage()
    msg['Subject']='Ankauf – '+fields['subject']
    msg['To']='barthelmess.maschinenhandel@gmx.de'
    msg.set_content('Name: {person}\nTelefon: {phone}\nMaschine: {subject}\n\n{body}'.format(**fields))
    for i,photo in enumerate(photos,1):
        msg.add_attachment(photo,maintype='image',subtype='jpeg',filename=f'Maschine-{i}.jpg')
    return msg

def application(env,start_response):
    def respond(status):
        start_response(status,[('Content-Type','application/json'),('Cache-Control','no-store')])
        return [b'{"sent":true}' if status.startswith('200') else b'{"sent":false}']
    if env['REQUEST_METHOD']!='POST': return respond('405 Method Not Allowed')
    try:
        n=int(env.get('CONTENT_LENGTH') or 0)
        if not 0<n<=15100000:return respond('413 Payload Too Large')
        msg=prepare(env['wsgi.input'].read(n),env['CONTENT_TYPE'])
    except Exception:return respond('400 Bad Request')
    try:
        msg['From']=os.environ['SMTP_FROM']
        with smtplib.SMTP_SSL(os.environ['SMTP_HOST'],465,context=ssl.create_default_context(),timeout=20) as server:
            server.login(os.environ['SMTP_USER'],os.environ['SMTP_PASSWORD'])
            server.send_message(msg)
    except Exception:return respond('503 Service Unavailable')
    return respond('200 OK')
