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
    body = hero('TESS pricing & packages', 'Connection for every setting.', 'From everyday moments at home to a connected organisation. Find the TESS package that fits the people you support.')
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
        ('What about Bedbord pricing?', 'Bedbord is quoted separately for your setting, displays, installation and any integration. Select Bedbord on the demo form to discuss your project.')
    ])+'</div></section>'+cta('Let’s find your fit.', 'See TESS in action and talk through the package that works for you.')
    page('pricing.html', 'TESS pricing & packages', 'Compare TESS Standard, Organisation and Dedicated packages. Book a demo for personal use, managed care or your own server and integration.', body)
