"""Generate branded, searchable PDFs from maintained content and the privacy HTML."""
from pathlib import Path
from html.parser import HTMLParser
from html import escape
import shutil
import json
from io import BytesIO
from PIL import Image as PILImage
from reportlab.lib.utils import ImageReader
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, HRFlowable, PageBreak, Table, TableStyle, Flowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from fontTools.ttLib import TTFont as Font
from fontTools.varLib.instancer import instantiateVariableFont

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'downloads'; OUT.mkdir(exist_ok=True)
TEMP=ROOT/'.preview'; TEMP.mkdir(exist_ok=True)
config=json.loads((ROOT/'site.config.json').read_text(encoding='utf-8'))
for family,weight in [('Manrope',650),('SourceSans3',400)]:
    src=ROOT/f'images/TruSelv_Brand_Kit/03_Typography/Fonts/{family}-Variable.ttf'
    target=TEMP/f'{family}-print.ttf'
    if not target.exists(): instantiateVariableFont(Font(src),{'wght':weight},inplace=False).save(target)
    pdfmetrics.registerFont(TTFont(family,str(target)))
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='TitleTru',fontName='Manrope',fontSize=29,leading=36,textColor=HexColor('#14283b'),spaceAfter=18))
styles.add(ParagraphStyle(name='SubTru',fontName='SourceSans3',fontSize=13,leading=19,textColor=HexColor('#49606f'),spaceAfter=26))
styles.add(ParagraphStyle(name='HeadTru',fontName='Manrope',fontSize=15,leading=20,textColor=HexColor('#14283b'),spaceBefore=18,spaceAfter=9,keepWithNext=True))
styles.add(ParagraphStyle(name='BodyTru',fontName='SourceSans3',fontSize=11,leading=16,textColor=HexColor('#14283b'),spaceAfter=10))
styles.add(ParagraphStyle(name='SmallTru',fontName='SourceSans3',fontSize=9,leading=13,textColor=HexColor('#49606f'),spaceAfter=10))

class SectionIcon(Flowable):
    def __init__(self, number):
        Flowable.__init__(self); self.number=number; self.width=32; self.height=32
    def draw(self):
        c=self.canv; c.setFillColor(HexColor('#e4f4ee')); c.roundRect(0,0,30,30,8,fill=1,stroke=0)
        c.setStrokeColor(HexColor('#08786f')); c.setLineWidth(1.5)
        c.roundRect(9,6,13,19,2,fill=0,stroke=1)
        c.line(12,19,19,19); c.line(12,15,19,15); c.line(12,11,17,11)

LOGO=ROOT/'images/TruSelv_Brand_Kit/01_Logos/PNG/Primary/truselv-logo-horizontal-primary-2400.png'
def decoration(canvas,doc):
    canvas.saveState(); w,h=doc.pagesize
    canvas.setFillColor(HexColor('#f7f3ea')); canvas.rect(0,h-78,w,78,fill=1,stroke=0)
    canvas.drawImage(str(LOGO),44,h-62,width=106,height=36,mask='auto',preserveAspectRatio=True)
    canvas.setFont('SourceSans3',9); canvas.setFillColor(HexColor('#49606f')); canvas.drawRightString(w-44,h-46,'Human-centred digital healthcare')
    canvas.setStrokeColor(HexColor('#10afa3')); canvas.line(44,62,w-44,62)
    canvas.setFont('SourceSans3',7); canvas.drawString(44,48,'TRUSELV LTD | Registered in England and Wales | Company 17224419 | VAT 522632515')
    canvas.drawString(44,37,'Registered office: 9 Moorland Road, Weston-super-Mare, United Kingdom, BS23 4HW')
    canvas.drawString(44,26,'7 October 2026 | truselv.co.uk | support@truselv.co.uk'); canvas.drawRightString(w-44,26,f'{doc.page}')
    canvas.restoreState()

def cover(canvas,doc,title,intro,image):
    canvas.saveState();w,h=doc.pagesize
    canvas.setFillColor(HexColor('#14283b'));canvas.rect(0,0,w,h,fill=1,stroke=0)
    canvas.setFillColor(HexColor('#08786f'));canvas.circle(w+55,190,290,fill=1,stroke=0)
    canvas.setFillColor(HexColor('#f7f3ea'));canvas.roundRect(42,h-105,175,66,12,fill=1,stroke=0)
    canvas.drawImage(str(LOGO),56,h-94,width=145,height=48,mask='auto',preserveAspectRatio=True)
    canvas.setFillColor(HexColor('#8be3d6'));canvas.setFont('SourceSans3',11);canvas.drawString(44,h-153,'TRUSELV  /  SOLUTIONS & GUIDANCE')
    style=ParagraphStyle(name='CoverTitle',fontName='Manrope',fontSize=32,leading=40,textColor=HexColor('#ffffff'))
    para=Paragraph(escape(title),style);_,height=para.wrap(w-88,220);para.drawOn(canvas,44,h-184-height)
    sub=Paragraph(escape(intro),ParagraphStyle(name='CoverIntro',fontName='SourceSans3',fontSize=12,leading=18,textColor=HexColor('#e4f4ee')))
    _,sh=sub.wrap(w-100,150);sub.drawOn(canvas,44,h-208-height-sh)
    if image.exists():
        canvas.setFillColor(HexColor('#ffffff'));canvas.roundRect(44,115,w-88,265,16,fill=1,stroke=0)
        photo=PILImage.open(image).convert('RGB'); photo.thumbnail((1200,900))
        encoded=BytesIO();photo.save(encoded,format='JPEG',quality=88);encoded.seek(0)
        canvas.drawImage(ImageReader(encoded),56,127,width=w-112,height=241,preserveAspectRatio=True,anchor='c')
    canvas.setFillColor(HexColor('#ffffff'));canvas.setFont('SourceSans3',10);canvas.drawString(44,72,'The person beyond the diagnosis.')
    canvas.setFont('SourceSans3',8);canvas.drawString(44,49,'TRUSELV LTD  |  7 October 2026  |  truselv.co.uk');canvas.restoreState()

def pdf(file,title,intro,sections,closing=True):
    compact=file=='cancellation-form.pdf'
    body_style=ParagraphStyle(name='CompactBody',parent=styles['BodyTru'],fontSize=10,leading=13,spaceAfter=7) if compact else styles['BodyTru']
    image=ROOT/'assets'/('bedbord-room.png' if file.startswith('bedbord') else 'tess-dashboard-tablet-medical-cart.png' if file.startswith('tess') else 'tess-care-session.webp')
    story=[] if compact else [Spacer(1,1),PageBreak()]
    story += [Paragraph(escape(title),styles['TitleTru']),Paragraph(escape(intro),styles['SubTru'])]
    for i,(heading,paragraphs) in enumerate(sections):
        heading_table=Table([[SectionIcon(i+1),Paragraph(escape(heading),styles['HeadTru'])]],colWidths=[42,450])
        heading_table.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LEFTPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),8)]))
        heading_table.keepWithNext=True
        story.append(heading_table)
        for paragraph in paragraphs: story.append(Paragraph(paragraph,body_style))
        story.append(Spacer(1,9))
    if closing and file not in ('security.pdf','responsible-ai.pdf','sustainability.pdf','code-of-conduct.pdf','raising-concerns.pdf'):
        story += [Spacer(1,15),HRFlowable(width='100%',thickness=2,color=HexColor('#10afa3')),Spacer(1,12),Paragraph('Let?s talk about your setting',styles['HeadTru']),Paragraph('Contact <link href="mailto:support@truselv.co.uk" color="#08786f">support@truselv.co.uk</link> or call +44 7920 693839.<br/><link href="https://truselv.co.uk/book-demo" color="#08786f">Book a demonstration at truselv.co.uk/book-demo</link>',styles['BodyTru'])]
    doc=SimpleDocTemplate(str(OUT/file),pagesize=(595.28,841.89),rightMargin=48,leftMargin=48,topMargin=104,bottomMargin=82,title=title,author='TRUSELV LTD',subject=intro)
    doc.build(story,onFirstPage=decoration if compact else lambda c,d:cover(c,d,title,intro,image),onLaterPages=decoration)

pdf('bedbord-product-brief.pdf','Bedbord. A clearer, more personal bedside.','A product brief for hospitals, care homes and care teams exploring the move from handwritten bedside boards to a digital display.',[
 ('What Bedbord is',['Bedbord is a TruSelv product for bedside information and communication. It brings useful information and personal preferences into a clear digital view. The final hardware, software release and deployment configuration are agreed during discovery.']),
 ('Why change the board?',['Readability: a consistent digital layout avoids dependence on handwriting and marker condition.','Daily work: digital updates could reduce repeated erasing and rewriting. Measure avoidable board-maintenance time in your setting.','Knowing the person: make room for a preferred name, interests and what matters today, with suitable permission and privacy controls.','Consumables: consider less reliance on markers and labels alongside energy use, device life, cleaning and responsible disposal.']),
 ('What to confirm before a pilot',['1. Which information is useful, who can see it and who is responsible for updating it.','2. The records system, available interfaces and local approval for any integration. Automatic synchronisation is not assumed.','3. Display location, mounting, electrical requirements, connectivity and approved cleaning.','4. How staff identify stale or incorrect information, and the fallback when power or the network is unavailable.','5. Product-specific assurance evidence, local clinical safety and information-governance review.']),
 ('Keep safe care in view',['Bedbord supports communication; it does not replace approved clinical records, identity checks or professional judgement. Clinical decisions must follow your organisation’s procedures. The display still needs approved cleaning.']),
 ('Model the practical value',['Illustration: 24 beds × 100% occupancy × 5 minutes released each day × 365 days ÷ 60 = 730 hours a year. This is a calculation, not a measured TruSelv result. Released capacity is not automatically a cash saving.','Use your own assumptions at <link href="https://truselv.co.uk/roi-calculator.html" color="#08786f">truselv.co.uk/roi-calculator.html</link>. Include software, installation, integration, support, energy and replacement costs in your business case.']),
 ('Document status',['This is an introductory product brief, not a release-specific specification, medical-device classification, safety case or certificate. Pricing, interfaces and available features must be confirmed in the written proposal.'])])

pdf('tess-product-brief.pdf','TESS. More moments that matter.','Therapeutic Engagement and Support System — a welcoming tablet experience for communication, entertainment and shared engagement.',[
 ('What TESS brings together',['Activities for conversation and communication, AI chat, sign-based interaction, entertainment, games, reminiscence and radio. Available features depend on the app release, plan, connectivity and any required third-party accounts.','TESS is designed to support shared moments between residents, families and care teams. Let the person’s interests and preferences guide the activity.']),
 ('Different ways to take part',['Explore touchscreen, keyboard, mouse or stylus use with compatible accessories. Choose a comfortable interaction method and the right level of support. Not every activity or interaction method will suit every person.']),
 ('Choosing a TESS setup',['Start with a demonstration so TruSelv can understand who will use TESS, how it will fit into everyday care and which device and service setup is appropriate.','A tailored offer is provided after discovery. Confirm the exact specification, support, delivery and commercial terms before purchase.']),
 ('Your own tablet',['The TESS app is intended for compatible iPad and Android tablets with a free download. Ask for current store availability, minimum operating-system requirements and available features. This website does not yet publish verified store listings.']),
 ('Before use in a care setting',['Confirm account permissions, shared-device arrangements, connectivity, hygiene instructions, charging and support. Trial activities with the person and offer a way to stop or change activity.','AI may be inaccurate. TESS does not replace clinical advice, an emergency system, a carer or a qualified interpreter. No claim is made that TESS treats, prevents or diagnoses a condition.']),
 ('Before you order',['An order enquiry is not a purchase, reservation or subscription. Confirm the legal seller, exact specification, full payable price, delivery, setup and support and cancellation terms before payment. Product photography is illustrative; it is not a contractual accessory list.'])])

pdf('tess-standard-and-organisation-guide.pdf','TESS Standard and TESS Organisation','A clear guide to choosing personal TESS or a centrally managed TESS service for a care organisation.',[
 ('TESS Standard: personal TESS',['TESS Standard is the ready-to-use personal version of TESS for an individual or household. It is suitable for an older person using their own tablet, someone living independently, a family purchasing TESS for a relative, or a person receiving care at home.','The individual uses TESS as a guest or signs in with their own private account. Personal preferences and private content belong to that account rather than to a care facility. TruSelv maintains the standard branding, layout, features and safety settings.']),
 ('What a Standard user can do',['Depending on the current release and connectivity, TESS can provide communication support, family Moments, books and audiobooks, music, radio, podcasts, wellbeing content, British Sign Language, cognitive activities, games, places, reminiscence and accessibility preferences. Medication reminders and other personal functions are available only where supported and appropriate.','Guests can use suitable non-personal content. A signed-in personâ€™s private information should not be exposed to another guest.']),
 ('What Standard does not include',['TESS Standard is not a staff-managed facility service. It does not require wards, resident directories, facility sessions, staff roles, organisation branding, organisation-wide reporting, central tablet-to-resident assignment or custom home-screen configuration.']),
 ('TESS Organisation: managed TESS',['TESS Organisation is for care homes, hospices, hospitals, supported-living providers, day centres and community-care organisations. It adds organisational management around the maintained TESS application.','An organisation can purchase licences, register tablets, organise wards or units, manage staff access, register residents, review appropriate activity information and configure its TESS experience.']),
 ('Organisation tablet models',['Shared tablet: staff select a ward or unit and start an individual or group session.','Resident-assigned tablet: one licensed tablet is paired with a named resident and must complete the agreed privacy-reset process before reassignment.','Resident account on an organisation tablet: where contracted and configured, a resident uses their own account while the organisation manages the tablet licence. Identity linking, consent, account recovery and data responsibilities must be agreed before this model is enabled.']),
 ('Organisation controls',['Organisation branding and terminology; feature availability and home-screen order; staff roles and access; wards and resident records; licence seats and tablet lifecycle; configuration publishing; audit history; support requests; and activity reporting appropriate to the agreed service. Available controls depend on the contracted release.']),
 ('The simplest distinction',['TESS Standard is personal TESS, managed by the individual or household. TESS Organisation is centrally managed TESS for a care provider. An organisation wanting any centrally managed deployment should normally choose TESS Organisation.']),
 ('Privacy and safety boundaries',['TESS supports engagement, communication and access to content. It does not replace professional care, clinical records, emergency systems, qualified interpretation or clinical judgement. AI output may be inaccurate.','Before organisational use, agree lawful use, permissions, device cleaning, connectivity, account recovery, resident choice, staff responsibilities, data retention and what happens when a tablet is lost, reassigned or no longer required.']),
 ('Confirm before purchase',['This guide describes the product model rather than a contractual feature list. Ask TruSelv to confirm the current app release, compatible hardware, licence quantity, included services, configuration, support, implementation responsibilities and full price in writing.'])])

pdf('pilot-planning-guide.pdf','A considered pilot. A useful decision.','A practical planning guide for teams exploring Bedbord or TESS. Adapt this framework to your organisation; it is not a fixed rollout timetable.',[
 ('1. Name the problem',['Write down the current workflow and the people affected. For Bedbord, consider readability, update responsibilities and board-maintenance time. For TESS, consider how activities are offered and the interaction methods people prefer.','Record the pilot lead, executive sponsor, care setting, proposed product/release and the question the pilot should answer.']),
 ('2. Bring the right people in',['Include clinical or care leadership, digital/IT, information governance, procurement, accessibility and infection prevention as appropriate. Involve representative users and family members where appropriate and with permission.','Agree who owns setup, training, updates, escalation, measurement and the decision to continue.']),
 ('3. Review before introducing the device',['Confirm the current intended use, hardware specification, relevant conformity and safety evidence, data flows, lawful basis, controller/processor roles and required agreements.','Agree local access, visibility and privacy settings; network and electrical requirements; mounting; approved cleaning; and downtime arrangements. If issues remain unresolved, record them and decide whether the pilot can safely proceed.']),
 ('4. Establish a baseline',['Choose a small set of measures before the pilot. For Bedbord: time spent on avoidable writing/erasing, whether displayed information is current and readable, and staff/patient feedback. For TESS: participation, preferences, ease of use and staff support required.','Record observation method, sample size, period, occupancy and known limitations. Do not collect identifiable care data unless authorised and necessary.']),
 ('5. Learn during the pilot',['Train the people using the product. Keep approved records and fallback processes available. Record support requests, interruptions, usability difficulties and unexpected burden.','Invite people to decline or stop participation where appropriate. Do not infer clinical benefit from enjoyment, uptake or a small uncontrolled pilot.']),
 ('6. Review and decide',['Compare baseline and pilot observations. Include negative feedback, new work, support costs and technical limitations. Distinguish staff capacity from cash-releasing savings.','Record the decision: stop, refine, extend or expand. Agree any outstanding assurance, costs, responsibilities and next review before wider rollout.']),
 ('Pilot worksheet',['Product / release: __________________________________________','Setting / lead: _____________________________________________','Problem / success measures: __________________________________','Baseline dates / pilot dates: __________________________________','Evidence still required: ______________________________________','Decision / responsible owner / date: ____________________________'])])

pdf('procurement-checklist.pdf','Good questions before deployment.','A discussion checklist for clinical, digital, information-governance and procurement teams assessing Bedbord or TESS.',[
 ('1. Intended use and specification',['Request the exact product, release, hardware model, intended-use statement, supported features and known limitations. Confirm whether any medical-device requirements apply. Do not infer classification from marketing.']),
 ('2. Clinical safety',['Determine whether DCB0129 and DCB0160 apply. Request the relevant clinical risk-management evidence, safety case, hazard log, responsible clinical-safety contact, residual risks and release/change process. Agree the care organisation’s responsibilities.']),
 ('3. Information governance',['Map what information is collected, displayed, stored and shared. Confirm controller/processor roles, lawful basis, special-category conditions where relevant, retention, hosting, subprocessors, transfers and subject-rights support. Complete any necessary DPIA and processing agreement.']),
 ('4. Security and service continuity',['Verify access controls, account lifecycle, authentication, encryption, auditability, update delivery and vulnerability management. Ask about testing, incident handling, backups and recovery where applicable.','For Bedbord, test stale-data behaviour, patient-change workflows and network/power failure. For TESS, confirm shared accounts, content permissions, reset and device loss.']),
 ('5. Hardware and accessibility',['Request applicable conformity declarations, electrical and mounting instructions, approved accessories, warranty and cleaning guidance. Confirm suitability for the intended location.','Test with representative users, local lighting and viewing distances, required languages and assistive/input methods. Record limitations and reasonable adjustments.']),
 ('6. Commercial and operational arrangements',['Confirm legal seller, full costs, taxes, delivery, licences, subscription activation/renewal, support hours, escalation, data return/deletion, exit, disposal and responsibility for maintenance. Agree success measures and acceptance criteria.']),
 ('Evidence log',['For each item record: document title; product and version covered; issue/review date; owner; reviewer; finding; expiry; and action. Missing evidence is an item to resolve, not proof of compliance.','This checklist is not certification. TruSelv’s marketing site does not publish verified ISO, DSPT, DTAC, conformity or clinical-safety evidence. Confirm availability for the exact product and use.']),
 ('References',['<link href="https://service-manual.nhs.uk/standards-and-technology/service-standard-points/16-make-your-service-clinically-safe" color="#08786f">NHS service manual: Make your service clinically safe</link>','<link href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/" color="#08786f">ICO: Data protection impact assessments</link>'])])

pdf('cancellation-form.pdf','Consumer cancellation form','Use this form only if you wish to cancel an eligible order. You can also send any clear statement of cancellation; this form is not compulsory.',[
 ('Send to TruSelv',['Email: support@truselv.co.uk','Correspondence: '+escape(config['address']),'Use the legal seller/contact details in your order confirmation where different. Please request the return address before posting goods; the correspondence address is not automatically a hardware returns depot.']),
 ('Your cancellation',['I/we hereby give notice that I/we cancel my/our contract of sale of the following goods / for the supply of the following service:','__________________________________________________________________','__________________________________________________________________','Order reference (if known): __________________________________________','Ordered on / received on: ___________________________________________','Name of consumer(s): ______________________________________________','Address of consumer(s): ____________________________________________','__________________________________________________________________','Email or telephone (optional, for the response): __________________________','Signature of consumer(s) (only if this form is notified on paper):','__________________________________________________________________','Date: ___________________________________________________________','Delete wording that does not apply.']),
 ('Keep a copy',['Retain a copy of your cancellation and evidence of sending. Eligible consumer goods cancellations normally require notice within 14 days after receipt and return within the following 14 days. Statutory rights for faulty goods are separate.','Read the current information at <link href="https://truselv.co.uk/returns.html" color="#08786f">truselv.co.uk/returns.html</link>. Do not include payment-card details or sensitive personal information.'])],closing=False)

class PrivacyParser(HTMLParser):
    def __init__(self): super().__init__(); self.inside=False; self.depth=0; self.current=None; self.buffer=[]; self.sections=[]; self.heading=''; self.paragraphs=[]
    def handle_starttag(self,tag,attrs):
        if tag=='article' and ('class','document-body') in attrs: self.inside=True
        if not self.inside:return
        if tag in ('h2','p','li'): self.current=tag; self.buffer=[]
        if tag=='br' and self.current: self.buffer.append(' ')
    def handle_data(self,data):
        if self.inside and self.current: self.buffer.append(data)
    def handle_endtag(self,tag):
        if not self.inside:return
        if tag==self.current:
            text=escape(''.join(self.buffer).strip())
            if tag=='h2':
                if self.heading:self.sections.append((self.heading,self.paragraphs))
                self.heading=text;self.paragraphs=[]
            else:self.paragraphs.append(text)
            self.current=None
        if tag=='article':
            if self.heading:self.sections.append((self.heading,self.paragraphs))
            self.inside=False

parser=PrivacyParser(); parser.feed((ROOT/'privacy.html').read_text(encoding='utf-8'))
pdf('website-privacy-notice.pdf','Website privacy notice','How information is handled when you browse truselv.co.uk, enquire about a product or ask for help. This PDF reproduces the website privacy notice.',parser.sections,closing=False)
pdf('truselv-company-overview.pdf','The person beyond the diagnosis.','TruSelv develops human-centred digital healthcare experiences through two flagship solutions: Bedbord and TESS.',[
 ('Company information',['TRUSELV LTD. Registered in England and Wales. Company number: 17224419. VAT registration number: 522632515.','Registered office: 9 Moorland Road, Weston-super-Mare, United Kingdom, BS23 4HW.','Contact support@truselv.co.uk or +44 7920 693839.']),
 ('Our purpose',['Make important information clearer, support participation and help care environments feel more connected. Our focus is the person receiving care and the people who make that care possible.']),
 ('Bedbord',['A digital bedside information display that offers a more legible and personal alternative to handwritten boards. Deployment requires a scoped discussion of current features, integration and local safety and governance.']),
 ('TESS',['An approachable tablet experience for communication, games, entertainment, reminiscence and radio. Product and commercial options are discussed after a demonstration.']),
 ('Our founding team',['Eric Tweneboah — Founder and Chief Executive Officer.','Michaela Reynolds — Co-founder and Chief Operations Officer.','Osam-Frimpong Schandorf — Co-founder and Chief Technology Officer.']),
 ('Partnership approach',['Listen, scope, assess, pilot and review. A useful partnership begins with an agreed problem and measurable questions. Costs, timelines and support responsibilities are agreed in a written proposal.']),
 ('Evidence and claims',['This overview makes no claim of NHS approval, certification, completed clinical deployment or proven clinical outcomes. Product assurance and conformity evidence must be verified for the exact product, release and setting.'])])
from company_pages import GUIDES
for slug,(title,symbol,intro,sections) in GUIDES.items():
    pdf(slug+'.pdf',title,intro,[(heading,[escape(copy)]) for heading,copy in sections])
# Replace historic downloadable claims at their existing URLs with current material.
shutil.copyfile(OUT/'bedbord-product-brief.pdf',ROOT/'documents/Bedbord-solution.pdf')
shutil.copyfile(OUT/'truselv-company-overview.pdf',ROOT/'documents/TruSelv-Investor-ready.pdf')
print("Generated", len(list(OUT.glob("*.pdf"))), "branded PDFs and updated 2 legacy document URLs.")
