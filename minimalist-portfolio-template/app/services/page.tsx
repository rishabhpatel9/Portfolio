"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '../components/ThemeToggle';

export default function ServicesPage() {
	const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
	const [formSubmitted, setFormSubmitted] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		serviceType: 'Slow computer/phone help',
		message: '',
	});

	const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleFormSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitError(null);

		const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "a29bef5e-6df7-48c0-bf33-0cc65ba260d6";

		// Honeypot spam check
		const form = e.target as HTMLFormElement;
		const botcheck = form.elements.namedItem("botcheck") as HTMLInputElement;
		if (botcheck && botcheck.checked) {
			setIsSubmitting(false);
			return;
		}

		try {
			const response = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify({
					access_key: accessKey,
					name: formData.name,
					email: formData.email,
					subject: `New Portfolio Inquiry from ${formData.name}`,
					serviceType: formData.serviceType,
					message: formData.message,
					from_name: "Portfolio Services Form",
				}),
			});

			const result = await response.json();
			if (result.success) {
				setFormSubmitted(true);
				setFormData({
					name: '',
					email: '',
					serviceType: 'Slow computer/phone help',
					message: '',
				});
			} else {
				setSubmitError(result.message || "Failed to submit request. Please try again.");
			}
		} catch {
			setSubmitError("A connection error occurred. Please check your network and try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const services = [
		{
			title: 'Device Support & Tune-Ups',
			icon: (
				<svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
				</svg>
			),
			bullets: [
				'Computer Tune-Ups & Cleaning: Optimize slow laptops, remove bloatware, and speed up boot times.',
				'Problem Solving (Software & Hardware): Troubleshoot printer connectivity, camera/mic issues, and system crashes.',
				'Secure Setup & Installs: Safely transfer files to new computers/smartphones and install essential software.',
				'Data Protection & Backups: Set up automated, encrypted backup systems for your documents and family photos.',
			]
		},
		{
			title: 'Private Servers & Clouds',
			icon: (
				<svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
				</svg>
			),
			bullets: [
				'Private File Cloud: Deploy Synology or Nextcloud to bypass monthly Google Drive/iCloud subscription costs.',
				'Home Media Library (Plex/Jellyfin): Build an ad-free private streaming catalog for your movies, music, and shows.',
				'Secure Self-Hosting: Configure cloud servers to securely run your own websites or blogs without host lock-in.',
				'Secure Access Setup: Safe VPN and remote access configuration for storage systems.',
			]
		},
		{
			title: 'Websites & Booking Pages',
			icon: (
				<svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
				</svg>
			),
			bullets: [
				'Professional Landing Pages: Design and deploy fast, responsive portfolios or service sites.',
				'Automated Booking Calendars: Set up Calendly or custom booking systems to eliminate back-and-forth emails.',
				'E-commerce & Payments: Deploy basic shops via WooCommerce/Stripe to accept card payments securely.',
				'Search Engine Optimization (SEO): Ensure your local business is easily discoverable on Google searches.',
			]
		},
		{
			title: 'Custom AI & Automation',
			icon: (
				<svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
				</svg>
			),
			bullets: [
				'Private AI Research Assistants: Run local, secure smart assistants to chat with your PDFs and study guides.',
				'Workflow Automations: Create automated tasks to sync files, scrape data, or auto-generate business files.',
				'Intelligent Integrations: Connect AI services with your everyday tools securely (using tools like LangGraph).',
				'Repetitive Process Audits: Analyze your daily workflows to identify and implement time-saving automations.',
			]
		}
	];

	const steps = [
		{
			num: '1',
			title: 'Book a Free Consultation',
			desc: 'Schedule a quick 15-minute call to discuss your technical needs, server setups, or automation goals.'
		},
		{
			num: '2',
			title: 'Select Setup or Plan',
			desc: 'We map out a flat rate project for initial configurations, or choose a monthly support subscription.'
		},
		{
			num: '3',
			title: 'Seamless Support',
			desc: 'Requirements will be collected and discussed in a consultation call, and a plan will be developed based on your needs.'
		}
	];

	const pricingTiers = [
		{
			name: 'Tech Peace of Mind',
			target: 'Best for individuals with minor tech needs',
			price: billingCycle === 'monthly' ? 19 : 12,
			cycleText: billingCycle === 'monthly' ? 'month' : 'month, billed yearly',
			savings: billingCycle === 'yearly' ? 'Save £80/year' : null,
			features: [
				'Up to 1 hour/month of remote support',
				'Tech troubleshooting',
				'Pre-scheduled screen-shares',
				'Quarterly Tech Health Check (updates & backups)',
				'Guaranteed 48-hour response time'
			]
		},
		{
			name: 'Digital Builder',
			target: 'Freelancers, small business owners, hobbyists',
			price: billingCycle === 'monthly' ? 49 : 33,
			cycleText: billingCycle === 'monthly' ? 'month' : 'month, billed yearly',
			savings: billingCycle === 'yearly' ? 'Save £189/year' : null,
			featured: true,
			features: [
				'Up to 3 hours/month of remote support',
				'Priority scheduling (24-hour response time)',
				'Maintenance of existing clouds & media servers',
				'Minor website edits & CSS tweaks',
				'Monthly backup & security audit check-in'
			]
		},
		{
			name: 'Custom AI & Growth',
			target: 'Best for independent & small teams',
			price: billingCycle === 'monthly' ? 149 : 99,
			cycleText: billingCycle === 'monthly' ? 'month' : 'month, billed yearly',
			savings: billingCycle === 'yearly' ? 'Save £589/year' : null,
			features: [
				'Up to 6 hours/month of advanced workflow support',
				'Ongoing maintenance of private AI & automations',
				'Custom script updates & API integrations',
				'Dedicated priority communication line',
				'Proactive system performance optimization'
			]
		}
	];

	const oneOffProjects = [
		{ name: 'Home Media Server (Plex/Jellyfin) + automation Setup', price: '£99' },
		{ name: 'Private Cloud (Nextcloud/Synology) Setup', price: '£99' },
		{ name: 'Basic 3-Page Website & Booking Integration', price: '£199' },
		{ name: 'Home Server for Local Data Processing & AI Setup', price: 'Quote' },
		{ name: 'Custom AI Assistant or Automation Setup', price: 'Quote' }
	];

	return (
		<div className="min-h-screen bg-transparent text-fg transition-colors duration-200">
			{/* Navbar */}
			<header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
				<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
					<Link href="/" className="flex items-center space-x-2 text-fg font-bold hover:opacity-80 transition-opacity">
						<svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
							<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
						</svg>
						<span>Rishabh Patel</span>
					</Link>
					<div className="flex items-center gap-4">
						<nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
							<a href="#services" className="text-fg-muted hover:text-fg transition-colors">Services</a>
							<a href="#how-it-works" className="text-fg-muted hover:text-fg transition-colors">How it Works</a>
							<a href="#pricing" className="text-fg-muted hover:text-fg transition-colors">Pricing</a>
							<a href="#contact" className="inline-flex items-center px-4 py-2 text-xs font-semibold text-highlight-fg bg-highlight rounded-full hover:bg-highlight-hover transition-colors">
								Get Started
							</a>
						</nav>
						<ThemeToggle />
					</div>
				</div>
			</header>

			{/* Hero Section */}
			<section className="relative overflow-hidden py-20 lg:py-28 bg-surface border-b border-border">
				<div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="space-y-4"
					>
						<span className="inline-flex items-center px-3 py-1 font-mono text-[11px] uppercase tracking-wider font-medium bg-accent-soft text-accent rounded-full border border-accent/20">
							Remote IT &amp; Custom Solutions
						</span>
						<h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-fg leading-tight">
							Friendly, Professional Tech Help - <span className="text-accent">Simplified</span>.
						</h1>
						<p className="text-lg sm:text-xl text-fg-muted max-w-2xl mx-auto leading-relaxed">
							Affordable, outsourced technical support, private home servers, and custom digital solutions from an experienced IT/AI Specialist you can trust.
						</p>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.15 }}
						className="flex flex-col sm:flex-row items-center justify-center gap-4"
					>
						<a
							href="#services"
							className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-highlight-fg bg-highlight rounded-full hover:bg-highlight-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 transition-colors cursor-pointer"
						>
							Explore Services
						</a>
						<a
							href="#contact"
							className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-fg bg-bg border border-border rounded-full hover:bg-surface-hover transition-colors"
						>
							Book a Free 15 Min Consultation
						</a>
					</motion.div>
				</div>
			</section>

			{/* Trust Banner */}
			<section className="py-8 bg-transparent border-b border-border">
				<div className="max-w-6xl mx-auto px-6">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
						<div className="space-y-2">
							<div className="flex items-center justify-center text-accent">
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
								</svg>
								<span className="font-semibold text-fg">Enterprise Standards</span>
							</div>
							<p className="text-xs text-fg-muted px-4">
								5+ years of IT experience administering secure environments across India &amp; UK.
							</p>
						</div>
						<div className="space-y-2 border-y md:border-y-0 md:border-x border-border py-6 md:py-0">
							<div className="flex items-center justify-center text-accent">
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
								</svg>
								<span className="font-semibold text-fg">Data Privacy First</span>
							</div>
							<p className="text-xs text-fg-muted px-4">
								GDPR compliant solutions. Your data stays on your hardware. No hidden fees or data tracking.
							</p>
						</div>
						<div className="space-y-2">
							<div className="flex items-center justify-center text-accent">
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
								</svg>
								<span className="font-semibold text-fg">Simplified assistance</span>
							</div>
							<p className="text-xs text-fg-muted px-4">
								No confusing tech jargon. Just friendly, step-by-step guidance tailored to your comfort level.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Service Grid Section */}
			<section id="services" className="py-20 max-w-6xl mx-auto px-6">
				<div className="text-center max-w-2xl mx-auto space-y-2 mb-16">
					<p className="font-mono text-[11px] uppercase tracking-widest text-accent">01</p>
					<h2 className="text-3xl font-bold tracking-tight text-fg">Services</h2>
					<div className="h-px w-12 bg-border mx-auto" />
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{services.map((service, index) => (
						<motion.div
							key={index}
							whileHover={{ y: -2 }}
							transition={{ duration: 0.2 }}
							className="bg-surface p-8 rounded-2xl border border-border flex flex-col justify-between"
						>
							<div className="space-y-6">
								<div className="inline-flex items-center justify-center p-3 rounded-xl bg-bg border border-border">
									{service.icon}
								</div>
								<h3 className="text-xl font-bold text-fg">{service.title}</h3>
								<ul className="space-y-3 text-sm text-fg-muted leading-relaxed">
									{service.bullets.map((bullet, bIdx) => {
										const [label, desc] = bullet.split(': ');
										return (
											<li key={bIdx} className="flex items-start">
												<svg className="w-4 h-4 text-accent shrink-0 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
												</svg>
												<span>
													<strong className="text-fg font-medium">{label}:</strong> {desc}
												</span>
											</li>
										);
									})}
								</ul>
							</div>
						</motion.div>
					))}
				</div>
			</section>

			{/* How it Works Timeline */}
			<section id="how-it-works" className="py-20 bg-surface border-y border-border">
				<div className="max-w-6xl mx-auto px-6">
					<div className="text-center max-w-2xl mx-auto space-y-2 mb-16">
						<p className="font-mono text-[11px] uppercase tracking-widest text-accent">02</p>
						<h2 className="text-3xl font-bold tracking-tight text-fg">How It Works</h2>
						<div className="h-px w-12 bg-border mx-auto" />
						<p className="text-fg-muted text-sm pt-1">
							Simple, transparent, and structured support designed to fit into your schedule seamlessly.
						</p>
					</div>

					<div className="relative">
						{/* Horizontal Line connecting steps on desktop */}
						<div className="hidden md:block absolute top-6 left-1/6 right-1/6 h-px bg-border z-0" />

						<div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
							{steps.map((step, idx) => (
								<div key={idx} className="flex flex-col items-center text-center space-y-4">
									<div className="w-12 h-12 rounded-full bg-highlight text-highlight-fg font-mono font-bold flex items-center justify-center text-lg border border-fg/15">
										{step.num}
									</div>
									<h3 className="text-lg font-bold text-fg">{step.title}</h3>
									<p className="text-sm text-fg-muted max-w-xs leading-relaxed">
										{step.desc}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* Pricing Section */}
			<section id="pricing" className="py-20 max-w-6xl mx-auto px-6">
				<div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
					<p className="font-mono text-[11px] uppercase tracking-widest text-accent">03</p>
					<h2 className="text-3xl font-bold tracking-tight text-fg">Project &amp; Subscription Pricing</h2>
					<div className="h-px w-12 bg-border mx-auto" />
					<p className="text-fg-muted text-sm pt-1">
						Flat rate for projects, affordable subscriptions for ongoing support.
					</p>

					{/* Billing Toggle */}
					<div className="pt-6 flex items-center justify-center gap-4">
						<span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-fg' : 'text-fg-muted'}`}>Monthly</span>
						<button
							type="button"
							aria-label="Toggle billing cycle"
							onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
							className="relative w-12 h-6 bg-surface border border-border rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
						>
							<div
								className={`absolute top-0.5 left-0.5 w-4 h-4 bg-highlight rounded-full border border-fg/20 transition-transform ${billingCycle === 'yearly' ? 'translate-x-6' : ''}`}
							/>
						</button>
						<span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === 'yearly' ? 'text-fg' : 'text-fg-muted'}`}>
							Yearly <span className="bg-accent-soft text-accent font-mono text-[10px] px-2 py-0.5 rounded-full border border-accent/20">Save 20%+</span>
						</span>
					</div>
				</div>

				{/* Important Safeguard Notice */}
				<div className="max-w-4xl mx-auto mb-12 p-5 rounded-2xl bg-accent-soft border border-accent/25 text-fg text-sm flex gap-4">
					<svg className="w-5 h-5 shrink-0 mt-0.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<div>
						<strong className="font-semibold text-fg block mb-1">Build vs. Maintain Boundary</strong>
						<span className="text-fg-muted">
							Subscriptions cover ongoing updates, diagnostics, minor adjustments, and user support. Initial deployments (e.g., building a Nextcloud file share, setting up a Jellyfin media server, or coding a new website) are charged as a one-time project fee prior to beginning subscription support.
						</span>
					</div>
				</div>

				{/* Pricing Cards Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
					{pricingTiers.map((tier, idx) => (
						<div
							key={idx}
							className={`bg-surface rounded-2xl border flex flex-col justify-between relative h-full ${tier.featured ? 'border-accent' : 'border-border'}`}
						>
							{tier.featured && (
								<div className="absolute top-0 right-6 -translate-y-1/2 bg-highlight text-highlight-fg font-mono text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-fg/15">
									Most Popular
								</div>
							)}
							<div className="p-8 space-y-6">
								<div>
									<h3 className="text-xl font-bold text-fg">{tier.name}</h3>
									<p className="text-xs text-fg-muted mt-1 min-h-[32px]">{tier.target}</p>
								</div>

								<div className="flex items-baseline text-fg border-b border-border pb-6">
									<span className="text-3xl font-bold tracking-tight">£</span>
									<span className="text-5xl font-bold tracking-tight">{tier.price}</span>
									<span className="text-sm text-fg-muted ml-2">/{tier.cycleText}</span>
								</div>

								<ul className="space-y-4 text-sm text-fg-muted">
									{tier.features.map((feature, fIdx) => (
										<li key={fIdx} className="flex items-start">
											<svg className="w-4 h-4 text-accent shrink-0 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
											</svg>
											<span>{feature}</span>
										</li>
									))}
								</ul>
							</div>
							<div className="p-8 border-t border-border bg-bg/60 rounded-b-2xl">
								{tier.savings && (
									<div className="text-center font-mono text-xs font-semibold text-accent mb-3">
										{tier.savings}
									</div>
								)}
								<a
									href="#contact"
									className={`w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold rounded-full transition-colors ${tier.featured ? 'text-highlight-fg bg-highlight hover:bg-highlight-hover' : 'text-fg bg-bg border border-border hover:bg-surface-hover'}`}
								>
									Subscribe Now
								</a>
							</div>
						</div>
					))}
				</div>

				{/* One-off Setup Projects Table */}
				<div className="max-w-2xl mx-auto bg-surface rounded-2xl border border-border p-6 sm:p-8">
					<h3 className="text-lg font-bold text-fg mb-6 flex items-center">
						<svg className="w-5 h-5 text-accent mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
						</svg>
						One-Off Configuration Projects
					</h3>
					<div className="divide-y divide-border text-sm">
						{oneOffProjects.map((project, idx) => (
							<div key={idx} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
								<span className="text-fg-muted font-medium">{project.name}</span>
								<span className="font-mono text-fg font-bold">{project.price}</span>
							</div>
						))}
					</div>
					<div className="mt-6 text-center">
						<span className="text-xs text-fg-muted">
							Need something custom? <a href="#contact" className="text-accent hover:underline underline-offset-4">Describe your goals below</a>.
						</span>
					</div>
				</div>
			</section>

			{/* Contact / Intake Form */}
			<section id="contact" className="py-20 bg-surface border-t border-border">
				<div className="max-w-2xl mx-auto px-6">
					<div className="text-center space-y-2 mb-12">
						<p className="font-mono text-[11px] uppercase tracking-widest text-accent">04</p>
						<h2 className="text-3xl font-bold tracking-tight text-fg">Get Started Today</h2>
						<div className="h-px w-12 bg-border mx-auto" />
						<p className="text-fg-muted text-sm pt-1">
							Submit a request to discuss what you want to build. I will reply within 24 hours.
						</p>
					</div>

					<AnimatePresence mode="wait">
						{formSubmitted ? (
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0 }}
								className="p-8 rounded-2xl bg-bg border border-border text-center space-y-4"
							>
								<div className="w-12 h-12 bg-highlight text-highlight-fg rounded-full flex items-center justify-center mx-auto">
									<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
									</svg>
								</div>
								<h3 className="text-lg font-bold text-fg">Request Sent Successfully!</h3>
								<p className="text-sm text-fg-muted leading-relaxed">
									Thank you for reaching out! I have received your request and will review it. Expect an email reply at your address within 24 hours.
								</p>
							</motion.div>
						) : (
							<motion.form
								onSubmit={handleFormSubmit}
								className="space-y-6"
							>
								{/* Honeypot Spam Protection Field */}
								<input
									type="checkbox"
									name="botcheck"
									className="hidden"
									style={{ display: "none" }}
								/>

								{submitError && (
									<div className="p-4 rounded-xl bg-accent-soft border border-accent/30 text-accent text-sm">
										{submitError}
									</div>
								)}

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<div className="space-y-1.5">
										<label className="font-mono text-[11px] uppercase tracking-wider font-medium text-fg-muted">Name</label>
										<input
											type="text"
											name="name"
											required
											value={formData.name}
											onChange={handleFormChange}
											placeholder="Your Name"
											className="w-full px-4 py-2.5 text-sm rounded-lg border border-border bg-bg focus:outline-none focus:border-accent transition-colors text-fg placeholder:text-fg-muted/60"
										/>
									</div>
									<div className="space-y-1.5">
										<label className="font-mono text-[11px] uppercase tracking-wider font-medium text-fg-muted">Email Address</label>
										<input
											type="email"
											name="email"
											required
											value={formData.email}
											onChange={handleFormChange}
											placeholder="you@example.com"
											className="w-full px-4 py-2.5 text-sm rounded-lg border border-border bg-bg focus:outline-none focus:border-accent transition-colors text-fg placeholder:text-fg-muted/60"
										/>
									</div>
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<div className="space-y-1.5">
										<label className="font-mono text-[11px] uppercase tracking-wider font-medium text-fg-muted">How can I help you?</label>
										<select
											name="serviceType"
											value={formData.serviceType}
											onChange={handleFormChange}
											className="w-full px-4 py-2.5 text-sm rounded-lg border border-border bg-bg focus:outline-none focus:border-accent transition-colors text-fg appearance-none"
										>
											<option>Slow computer/phone help</option>
											<option>Set up a private media/file server</option>
											<option>Need a website/booking page</option>
											<option>Custom AI/Automation</option>
											<option>Something else</option>
										</select>
									</div>
								</div>

								<div className="space-y-1.5">
									<label className="font-mono text-[11px] uppercase tracking-wider font-medium text-fg-muted">Describe in detail what you&apos;d like to achieve:</label>
									<textarea
										name="message"
										required
										rows={4}
										value={formData.message}
										onChange={handleFormChange}
										placeholder="e.g. I want to build a private cloud server to back up my photos, or help cleanup a slow Windows laptop..."
										className="w-full px-4 py-2.5 text-sm rounded-lg border border-border bg-bg focus:outline-none focus:border-accent transition-colors text-fg placeholder:text-fg-muted/60 resize-y"
									/>
								</div>

								<button
									type="submit"
									disabled={isSubmitting}
									className={`w-full py-3 bg-highlight hover:bg-highlight-hover text-highlight-fg font-semibold rounded-full transition-colors text-sm cursor-pointer flex items-center justify-center gap-2 ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""}`}
								>
									{isSubmitting ? (
										<>
											<svg className="animate-spin h-5 w-5 text-highlight-fg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
											</svg>
											Sending...
										</>
									) : (
										"Send Request"
									)}
								</button>
							</motion.form>
						)}
					</AnimatePresence>
				</div>
			</section>

			{/* Simple Footer */}
			<footer className="py-8 bg-transparent border-t border-border text-center text-xs text-fg-muted">
				<p>© {new Date().getFullYear()} Rishabh Patel. All rights reserved.</p>
			</footer>
		</div>
	);
}
