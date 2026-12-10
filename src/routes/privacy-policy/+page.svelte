<script lang="ts">
	import SEO from '$lib/SEO.svelte';
</script>

<SEO
	title="Privacy Policy"
	description="Code Puerto Rico's Privacy Policy explains what we collect, how we use it, and the choices you have."
	canonical="https://code.pr/privacy-policy"
/>

<div class="page-body container">
<article class="privacy">
	<h1>Privacy Policy</h1>
	<p class="updated"><strong>Last updated: December 10, 2026</strong></p>

	<p>At Code Puerto Rico, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains what we collect, how we use it, and the choices you have.</p>

	<h2>1. Information We Collect</h2>
	<p>We collect information to provide software and AI development services, respond to contact inquiries, and operate our website and San Juan facility.</p>
	<p>We may collect:</p>
	<ul>
		<li><strong>Contact details:</strong> name, email, phone number, company, and the contents of messages you send us.</li>
		<li><strong>Account information:</strong> login details and profile information, when you have an account with us.</li>
		<li><strong>Billing details:</strong> payment information for client work or other paid services (processed securely through Stripe or similar providers).</li>
		<li><strong>Usage data:</strong> pages visited, interactions with our website, cookies, and device info.</li>
		<li><strong>Notification preferences:</strong> event topics you asked to be notified about, when you use our notify-me form.</li>
		<li><strong>Facility data:</strong> door access or on-site check-ins when you visit our San Juan location (if applicable).</li>
		<li><strong>Images:</strong> photos taken on-site or at community activities (only for community or promotional use, with reasonable expectations of consent).</li>
	</ul>
	<p>We do not sell personal data.</p>

	<h2>2. How We Use Your Information</h2>
	<p>We use your information to:</p>
	<ul>
		<li>Respond to project and contact inquiries and manage client work.</li>
		<li>Process payments and invoices for our services.</li>
		<li>Send notifications you requested about community activities.</li>
		<li>Send important updates about your account or our services.</li>
		<li>Improve our website and user experience.</li>
		<li>Maintain security of our facilities and systems.</li>
		<li>Communicate about community activities or promotions (you can opt out anytime).</li>
	</ul>

	<h2>3. Sharing Your Information</h2>
	<p>We may share your data only with trusted service providers who help us operate our services, such as:</p>
	<ul>
		<li>Payment processors</li>
		<li>Email services</li>
		<li>Access control systems</li>
		<li>Analytics tools</li>
		<li>Cloud service providers</li>
	</ul>
	<p>All partners follow appropriate privacy and security standards. We do not sell or rent personal data.</p>

	<h2>4. Cookies and Tracking</h2>
	<p>Our website may use cookies and similar technologies to improve performance and personalize your experience. You can adjust your browser settings to limit or block cookies.</p>

	<h2>5. Data Security</h2>
	<p>We take reasonable technical and organizational measures to protect your information, including encryption, access controls, and secure hosting environments. However, no system is 100% secure. If a data incident ever occurs, we will inform affected users as required by law.</p>

	<h2>6. Your Rights</h2>
	<p>Depending on your jurisdiction, you may have the right to:</p>
	<ul>
		<li>Access the personal data we hold.</li>
		<li>Update or correct information.</li>
		<li>Request deletion.</li>
		<li>Opt out of marketing emails.</li>
		<li>Request a copy of your data.</li>
	</ul>
	<p>To make a request, contact us at <a href="mailto:info@code.pr">info@code.pr</a>.</p>

	<h2>7. Third-Party Services</h2>
	<p>Our website may contain links to external services or social platforms. We are not responsible for their privacy practices. Review their policies before interacting.</p>

	<h2>8. Children's Privacy</h2>
	<p>Our services are not directed at children under 13. We do not knowingly collect personal information from children.</p>

	<h2>9. Changes to This Policy</h2>
	<p>We may update this Privacy Policy occasionally. Updates will be posted on this page with a new “Last updated” date.</p>

	<h2>10. Contact Us</h2>
	<p>If you have questions about this Privacy Policy or how we handle your data, contact us:</p>
	<p>
		Code Puerto Rico<br />
		1550 PR-25, 2nd Floor<br />
		San Juan, PR 00909
	</p>
	<p><a href="mailto:info@code.pr">info@code.pr</a> • <a href="tel:+17872969300">+1 787-296-9300</a></p>
</article>
</div>

<style>
	.privacy {
		max-width: 760px;
	}

	.updated {
		color: var(--color-text-muted);
		font-family: var(--font-mono);
		font-size: 0.85rem;
		margin-bottom: 2rem;
	}

	.privacy h2 {
		margin-top: 2.5rem;
		font-size: 1.35rem;
	}

	.privacy ul {
		margin-bottom: 1.5rem;
	}

	.privacy li {
		margin-bottom: 0.5rem;
		color: var(--color-text-muted);
		font-size: 0.95rem;
	}

	.privacy p {
		color: var(--color-text-muted);
		font-size: 0.95rem;
		line-height: 1.7;
	}
</style>
