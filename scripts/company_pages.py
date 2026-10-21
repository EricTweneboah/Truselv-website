"""Maintained public company guidance and integration capability statements."""
from html import escape

GUIDES = {
 'security': ('Security & information handling', 'shield', 'Clear responsibilities. Appropriate access. A considered deployment.', [
  ('Access with a purpose', 'The TESS facility portal supports role-based access, device licensing and activity reporting. Access should match each person’s responsibilities. Ask TruSelv to confirm the controls available for your contracted release.'),
  ('Information that belongs in the service', 'Agree which resident information is necessary, who is responsible for it and how long it is retained. Do not submit patient records, passwords or payment-card details through website contact forms.'),
  ('Before connecting systems', 'Scope the data flow, authentication, hosting, retention, supplier responsibilities and failure handling before enabling an integration. Request the relevant agreement and release-specific evidence during procurement.'),
  ('Report a security concern', 'Email support@truselv.co.uk with the affected service and a brief description. Ask for a secure route before sharing sensitive evidence. Do not exploit an issue, access other people’s information or disrupt the service.'),
  ('Evidence and assurance', 'This page describes our approach and available discussion routes. It does not claim ISO certification, NHS approval, a completed penetration test or a particular hosting location. Confirm evidence for the exact service you plan to use.')]),
 'responsible-ai': ('Responsible use of AI', 'chat', 'Useful assistance, with people in control.', [
  ('Support everyday engagement', 'Where available in the TESS release, AI can support conversation and engagement. It is not a clinician, emergency service, carer or qualified interpreter.'),
  ('Check important information', 'AI-generated responses can be inaccurate, incomplete or inappropriate. Check important information against an authoritative source and follow the care organisation’s approved procedures.'),
  ('Choice and supervision', 'Explain the experience in a way the person understands. Respect their decision to stop or choose another activity. Agree appropriate support and supervision for the individual and setting.'),
  ('Protect personal information', 'Avoid entering confidential care information unless the feature, agreement and local information-governance arrangements explicitly permit it. Confirm the relevant AI providers and their data handling before deployment.'),
  ('Raise a concern', 'Contact support@truselv.co.uk if an AI response causes concern. Describe the feature and issue without including identifiable resident information. Ask for a secure reporting route if necessary.')]),
 'sustainability': ('Sustainability & responsible technology', 'leaf', 'Consider the whole life of the technology.', [
  ('Start with a useful need', 'Choose technology around a practical care need. Consider whether existing compatible equipment can meet it before buying additional hardware.'),
  ('Plan for the device lifecycle', 'Discuss durability, maintenance, repair, software support, replacement and responsible disposal in procurement. Follow the device manufacturer’s charging, cleaning and battery instructions.'),
  ('Measure before making claims', 'Assess energy use, device lifespan, consumables and end-of-life arrangements together. Reduced marker or paper use alone does not establish a net carbon saving.'),
  ('Responsible disposal', 'Confirm an appropriate electrical-waste route and secure removal of personal information before a device is reused or recycled. Contact us before returning hardware.'),
  ('A transparent approach', 'This page sets out practical considerations. It is not a measured carbon footprint, a carbon-neutral claim or a published net-zero commitment. Ask us for the evidence relevant to your project.')]),
 'code-of-conduct': ('Code of conduct', 'person', 'Respect, honesty and care in how we work together.', [
  ('Treat people with dignity', 'Our standard is respectful, inclusive communication with colleagues, customers, partners and people receiving care. Harassment, discrimination and intimidation have no place in our working relationships.'),
  ('Be clear and truthful', 'Describe solutions accurately. Distinguish an available feature from an idea, an illustrative calculation from a measured result, and a demonstration from a validated clinical outcome.'),
  ('Protect trust', 'Handle confidential and personal information only for an appropriate purpose. Respect intellectual property, safeguard access credentials and raise potential conflicts of interest before they affect a decision.'),
  ('Work responsibly', 'Do not offer or accept improper inducements. Follow agreed procurement, safety and information-handling requirements. Treat suppliers fairly and raise concerns about unsafe or exploitative practices.'),
  ('Speak up', 'Raise a concern through support@truselv.co.uk and request confidential handling. Share only the information needed to explain the issue. See our Raising concerns page for other reporting routes.')]),
 'raising-concerns': ('Raising concerns', 'shield', 'A clear route for concerns about conduct, safety or service.', [
  ('What to report', 'You can raise concerns about TruSelv’s conduct, misleading information, privacy, security, accessibility or the way a service is being delivered. Ordinary support requests can use the same contact address.'),
  ('How to contact us', 'Email support@truselv.co.uk with a short description, relevant dates and a safe way to contact you. Mark the message “Confidential concern” if appropriate. Do not attach patient records, passwords or sensitive evidence; ask for a secure route first.'),
  ('What to expect', 'We will use your report to understand the issue and identify an appropriate response. Confidentiality may have limits where information must be shared to investigate or meet a legal obligation. We cannot promise absolute anonymity.'),
  ('Other routes remain available', 'This contact route does not restrict your ability to contact a regulator, obtain independent advice or use your employer’s reporting process. If there is immediate danger or a medical emergency, use the relevant emergency service rather than this inbox.')])
}

def build_company_pages(page, hero, cta, icon, config):
    cards = [
      ('person', 'Team & facility management', 'Available in the TESS portal', 'Manage authorised staff, wards, licensed devices and resident access within the agreed TESS Organisation service.'),
      ('shield', 'Identity & sign-in', 'Discuss your requirements', 'The current portal uses email sign-in codes. Enterprise single sign-on and identity-provider connections need a scoped assessment.'),
      ('music', 'Content & engagement', 'Release-dependent', 'Discuss the content, radio, entertainment and engagement services available in your TESS release, including connectivity and licensing.'),
      ('connect', 'Device API & data exchange', 'TESS device API available', 'The TESS app connects to the facility service for authorised device context and activity sessions. External APIs, SFTP and record-system connectors require separate scoping.'),
      ('document', 'Reports & care workflows', 'Define your workflow', 'Use available activity reporting to support local review. Agree the format, purpose and approvals for any wider care-system workflow.')
    ]
    body = hero('Connected care, considered carefully', 'Integrations that fit<br>your care setting.', 'Start with the people, workflow and information you need to connect. We will help define the right approach for Bedbord and TESS.')
    body += '<section class="section"><div class="container"><div class="section-heading"><div><p class="eyebrow">Explore the possibilities</p><h2>One conversation.<br>A clearer connection.</h2></div><p>Availability depends on your solution, release and agreed scope.</p></div><div class="integration-grid">'
    for i,(symbol,title,status,copy) in enumerate(cards):
        body += f'<article class="integration-card">{icon(symbol)}<h3>{title}</h3><p class="integration-status">{status}</p><p>{copy}</p><a class="text-link" href="/contact?topic=integrations">Discuss {title.lower()}</a></article>'
    body += '</div></div></section><section class="section ivory"><div class="container split"><img class="split-image" src="assets/tess-dashboard-tablet-medical-cart.png" width="1448" height="1086" alt="TESS dashboard on a tablet and medical cart display" loading="lazy"><div><p class="eyebrow">From discovery to deployment</p><h2>Connect with a clear plan.</h2><ol class="step-list"><li><h3>Understand the workflow</h3><p>Identify the systems, people and practical problem.</p></li><li><h3>Agree the information flow</h3><p>Define data, permissions, responsibilities and a safe fallback.</p></li><li><h3>Confirm feasibility</h3><p>Review interfaces, supplier permissions, costs and assurance evidence.</p></li><li><h3>Test and review</h3><p>Agree acceptance checks and support before a wider rollout.</p></li></ol></div></div></section>'
    body += cta('Tell us what you<br>want to connect.', 'Bring your system names and workflow requirements to a demonstration. Please leave out identifiable patient information.')
    page('integrations.html','Integrations','Explore TESS device connections, facility workflows and scoped integration options for TruSelv solutions.',body)
    for slug,(title,symbol,intro,sections) in GUIDES.items():
        body = hero('How we work',title,intro)
        body += f'<section class="section"><div class="container document-layout"><aside class="document-nav">{icon(symbol)}<h2>In this guide</h2>'+''.join(f'<a href="#section-{i}">{escape(heading)}</a>' for i,(heading,_) in enumerate(sections))+f'<a class="text-link" href="/downloads/{slug}.pdf">Download PDF</a></aside><article class="document-body"><p class="document-meta">Published 7 October 2026 · Version 1.0 · TRUSELV LTD</p>'
        body += ''.join(f'<section id="section-{i}"><h2>{escape(heading)}</h2><p>{escape(copy)}</p></section>' for i,(heading,copy) in enumerate(sections))
        body += '<p class="note">Contact <a href="mailto:support@truselv.co.uk">support@truselv.co.uk</a> for questions or an alternative format.</p></article></div></section>'
        page(slug+'.html',title,intro,body)
