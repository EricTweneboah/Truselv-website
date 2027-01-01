"""TESS packages, grounded in the published personal and facility service guide."""
from html import escape

def build_pricing(page, hero, cta, faq):
    plans = [
        ('Standard', 'Personal TESS, made part of your day.', 'Request a quote', 'For individuals, families and households.', [
            'The personal TESS experience for everyday use',
            'Your own private account and preferences',
            'Guest access for suitable non-personal content',
            'Communication and accessibility tools',
            'Family Moments and personal content',
            'Books, audiobooks and familiar stories',
            'Music, radio and podcasts',
            'Games and cognitive activities',
            'Reminiscence, places and shared discovery',
            'AI conversation allowance agreed with your plan',
            'Health and wellbeing content for your release',
            'TruSelv-maintained layout and safety settings',
            'Support arrangements confirmed in your quote',
            'Personal use without a facility portal']),
        ('Organisation', 'More meaningful moments. One managed service.', 'Request a quote', 'For care homes, hospitals and care providers.', [
            'TESS engagement tools in a managed care setting',
            'Facility management portal',
            'Staff access and role-based permissions',
            'Wards, units and resident management',
            'Tablet registration and licence management',
            'Shared tablets for individual or group sessions',
            'Resident-assigned tablet options',
            'Organisation branding and terminology',
            'Configurable features and home-screen order',
            'Central configuration publishing',
            'Activity reporting for local review',
            'Audit history and device lifecycle controls',
            'Support request management',
            'Deployment and usage allowances agreed for your setting']),
        ('Dedicated', 'Your environment. Your connected care.', 'Tailored quote', 'For organisations needing their own server and integration.', [
            'Organisation capabilities in a dedicated deployment',
            'Your own dedicated server environment',
            'Integration with your agreed systems',
            'Technical discovery around your workflows',
            'Hosting and deployment requirements scoped with you',
            'Agreed data flows and access responsibilities',
            'Identity and sign-in requirements assessed',
            'API and data-exchange requirements scoped',
            'Tailored configuration for your organisation',
            'Integration testing and acceptance planning',
            'Agreed rollout and handover plan',
            'Maintenance and update arrangements defined',
            'Support and service levels agreed in your contract',
            'Capacity and usage planned for your deployment'])
    ]
    body = hero('Pricing & packages', 'Clarity for every setting.', 'From Kasa Scribe for clinicians and clinics to TESS and Bedbord for care settings. Find the package that fits the people you support.')
    body += '<section class="section ivory"><div class="container"><div class="section-heading"><div><p class="eyebrow">Kasa Scribe</p><h2>Be present with your patient.<br>Leave clinic with notes done.</h2></div><p>Individual clinician rates and team governance, with your clinical portal at kasa.truselv.co.uk.</p></div><div class="pricing-grid">'
    kasa_plans = [
        ('Free', 'Try Kasa Scribe in live clinics.', '£0 / month', 'For an individual clinician getting started.', [
            '3 consultations & AI notes per day', '1 custom clinical template', 'Live transcription & copy to EPR', 'No file uploads or AI paperwork builder']),
        ('Clinician', 'Independent clinical practice, made calmer.', '£30 / mo (£20/mo annual)', 'For independent clinicians.', [
            'Unlimited consultations & AI clinical notes', 'Unlimited custom templates & AI paperwork builder', 'Upload audio, video & docs to generate notes', 'Template Hub publishing & PDF/Word export']),
        ('Practice Team', 'Shared governance for clinics.', '£20 / seat / mo (min. 2 seats)', 'For clinics coordinating a care team.', [
            'Everything in Clinician for every seat', 'Centralised billing & shared locked templates', 'Free non-clinical admin seats', 'Enterprise custom contracts available']),
    ]
    for idx, (kname, kstrap, kprice, kaudience, kfeatures) in enumerate(kasa_plans):
        tone = ['standard', 'organisation', 'dedicated'][idx]
        body += f'<article class="pricing-card plan-{tone}"><div class="pricing-card-head"><p class="pricing-audience">{escape(kaudience)}</p><h2>{kname}</h2><p class="pricing-strap">{escape(kstrap)}</p><p class="pricing-amount">{kprice}</p><a class="btn white" href="https://kasa.truselv.co.uk/pricing">View on Kasa Scribe</a></div><div class="pricing-card-body"><h3>Included</h3><ul>'+''.join(f'<li>{escape(item)}</li>' for item in kfeatures)+'</ul></div></article>'
    body += '</div></div></section>'
    body += '<section class="section pricing-section"><div class="container"><div class="pricing-grid">'
    for name, strap, price, audience, features in plans:
        body += f'<article class="pricing-card plan-{name.lower()}" aria-labelledby="plan-{name.lower()}"><div class="pricing-card-head"><p class="pricing-audience">{escape(audience)}</p><h2 id="plan-{name.lower()}">{name}</h2><p class="pricing-strap">{escape(strap)}</p><p class="pricing-amount">{price}</p><a class="btn white" href="/book-demo?product=TESS&amp;plan={name}" aria-label="Book a demo of TESS {name}">Book a demo</a></div><div class="pricing-card-body"><h3>What you can expect</h3><ul>'+''.join(f'<li>{escape(item)}</li>' for item in features)+'</ul></div></article>'
    body += '</div><p class="pricing-note">Content and features depend on the current release, connectivity and applicable content licences. We will confirm paid-plan allowances, support, hardware, VAT and any integration costs in your quote. No unlimited usage is implied.</p></div></section>'
    body += '<section class="section ivory"><div class="container split"><img class="split-image" src="assets/tess-care-session.webp" width="1448" height="1086" alt="An older person and care worker sharing an activity on TESS" loading="lazy"><div><p class="eyebrow">A choice around you</p><h2>Start with the person.<br>Build around the setting.</h2><p>Choose Standard for personal use, Organisation for centrally managed care, or Dedicated for your own server and an agreed integration.</p><p>Your demonstration is a chance to explore the activities, see how accounts work and talk through the right setup.</p><a class="text-link" href="/integrations">Explore integration options</a></div></div></section>'
    body += '<section class="section"><div class="container narrow"><p class="eyebrow">A clearer choice</p><h2>Your package questions.</h2>'+faq([
        ('How do Standard and Organisation differ?', 'Standard is personal TESS for an individual or household, using guest access or a private account. Organisation adds central management: staff roles, wards, residents, licensed tablets, configuration and appropriate activity reporting.'),
        ('What makes Dedicated different?', 'Dedicated includes your own server environment and a scoped integration. We agree the systems, hosting, interfaces, data responsibilities, testing, maintenance and support before deployment.'),
        ('Why do paid plans say request a quote?', 'Your quote reflects your users, devices, usage allowances, support and deployment needs. Dedicated also includes the agreed server and integration scope. We confirm the price and terms before you decide.'),
        ('Are tablets included?', 'Hardware is quoted separately unless your proposal explicitly includes it. Tell us about your existing devices or ask us about a suitable tablet setup.'),
        ('Can I book a demo for any package?', 'Yes. Every package has a demo option, including Standard, Organisation and Dedicated. You can explore TESS and discuss your needs before choosing.'),
        ('What about Kasa Scribe pricing?', 'Kasa Scribe offers Free (£0 — 3 consultations/day & 1 custom template), Clinician (£30/mo or £20/mo annual — unlimited notes, templates, AI paperwork builder & file uploads), Practice Team (£20/seat/mo or £15/seat/mo annual, min. 2 seats, with free admin seats), and custom Enterprise agreements at kasa.truselv.co.uk/pricing.'),
        ('What about Bedbord pricing?', 'Bedbord is quoted separately for your setting, displays, installation and any integration. Select Bedbord on the demo form to discuss your project.')
    ])+'</div></section>'+cta('Let’s find your fit.', 'See TESS, Bedbord or Kasa Scribe in action and talk through the package that works for you.')
    page('pricing.html', 'Pricing & packages', 'Compare Kasa Scribe, TESS and Bedbord packages for clinicians, care homes and hospitals.', body)
