"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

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
				<svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
				<svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
				<svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
				<svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
		<div className="min-h-screen bg-slate-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
			{/* Navbar */}
			<header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
				<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
					<Link href="/" className="flex items-center space-x-2 text-gray-900 dark:text-white font-bold hover:opacity-80 transition-opacity">
						<svg className="w-5 h-5 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
							<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
						</svg>
						<span>Rishabh Patel</span>
					</Link>
					<nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
						<a href="#services" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Services</a>
						<a href="#how-it-works" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">How it Works</a>
						<a href="#pricing" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Pricing</a>
						<a href="#contact" className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
							Get Started
						</a>
					</nav>
				</div>
			</header>

			{/* Hero Section */}
			<section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-white to-slate-50 dark:from-gray-900 dark:to-gray-950 border-b border-gray-200 dark:border-gray-800">
				<div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="space-y-4"
					>
						<span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full ring-1 ring-blue-600/10 dark:ring-blue-400/20">
							Remote IT & Custom Solutions
						</span>
						<h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
							Friendly, Professional Tech Help -<span className="text-blue-600 dark:text-blue-400">Simplified</span>.
						</h1>
						<p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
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
							className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-100 transition-all cursor-pointer shadow-sm"
						>
							Explore Services
						</a>
						<a
							href="#contact"
							className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
						>
							Book a Free 15 Min Consultation
						</a>
					</motion.div>
				</div>
				<div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(37,99,235,0.06),transparent)] pointer-events-none" />
			</section>

			{/* Trust Banner */}
			<section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
				<div className="max-w-6xl mx-auto px-6">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
						<div className="space-y-2">
							<div className="flex items-center justify-center text-blue-600 dark:text-blue-400">
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
								</svg>
								<span className="font-semibold text-gray-900 dark:text-white">Enterprise Standards</span>
							</div>
							<p className="text-xs text-gray-500 dark:text-gray-400 px-4">
								5+ years of IT experience administering secure environments across India & UK.
							</p>
						</div>
						<div className="space-y-2 border-y md:border-y-0 md:border-x border-gray-100 dark:border-gray-800 py-6 md:py-0">
							<div className="flex items-center justify-center text-blue-600 dark:text-blue-400">
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
								</svg>
								<span className="font-semibold text-gray-900 dark:text-white">Data Privacy First</span>
							</div>
							<p className="text-xs text-gray-500 dark:text-gray-400 px-4">
								GDPR compliant solutions. Your data stays on your hardware. No hidden fees or data tracking.
							</p>
						</div>
						<div className="space-y-2">
							<div className="flex items-center justify-center text-blue-600 dark:text-blue-400">
								<svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
								</svg>
								<span className="font-semibold text-gray-900 dark:text-white">Simplified assistance</span>
							</div>
							<p className="text-xs text-gray-500 dark:text-gray-400 px-4">
								No confusing tech jargon. Just friendly, step-by-step guidance tailored to your comfort level.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Service Grid Section */}
			<section id="services" className="py-20 max-w-6xl mx-auto px-6">
				<div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
					<h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Services</h2>
					<div className="h-1 w-12 bg-blue-600 dark:bg-blue-400 mx-auto rounded" />
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{services.map((service, index) => (
						<motion.div
							key={index}
							whileHover={{ y: -4 }}
							transition={{ duration: 0.2 }}
							className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-between"
						>
							<div className="space-y-6">
								<div className="inline-flex items-center justify-center p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50">
									{service.icon}
								</div>
								<h3 className="text-xl font-bold text-gray-900 dark:text-white">{service.title}</h3>
								<ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
									{service.bullets.map((bullet, bIdx) => {
										const [label, desc] = bullet.split(': ');
										return (
											<li key={bIdx} className="flex items-start">
												<svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
												</svg>
												<span>
													<strong className="text-gray-800 dark:text-gray-200">{label}:</strong> {desc}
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
			<section id="how-it-works" className="py-20 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
				<div className="max-w-6xl mx-auto px-6">
					<div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
						<h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">How It Works</h2>
						<div className="h-1 w-12 bg-blue-600 dark:bg-blue-400 mx-auto rounded" />
						<p className="text-gray-600 dark:text-gray-400 text-sm">
							Simple, transparent, and structured support designed to fit into your schedule seamlessly.
						</p>
					</div>

					<div className="relative">
						{/* Horizontal Line connecting steps on desktop */}
						<div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0" />

						<div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
							{steps.map((step, idx) => (
								<div key={idx} className="flex flex-col items-center text-center space-y-4">
									<div className="w-12 h-12 rounded-full bg-blue-600 dark:bg-blue-500 text-white font-bold flex items-center justify-center text-lg shadow-md ring-8 ring-blue-50 dark:ring-blue-950/40">
										{step.num}
									</div>
									<h3 className="text-lg font-bold text-gray-900 dark:text-white">{step.title}</h3>
									<p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed">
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
				<div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
					<h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Project & Subscription Pricing</h2>
					<div className="h-1 w-12 bg-blue-600 dark:bg-blue-400 mx-auto rounded" />
					<p className="text-gray-600 dark:text-gray-400 text-sm">
						Flat rate for projects, affordable subscriptions for ongoing support.
					</p>

					{/* Billing Toggle */}
					<div className="pt-6 flex items-center justify-center gap-4">
						<span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>Monthly</span>
						<button
							onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
							className="relative w-12 h-6 bg-gray-200 dark:bg-gray-800 rounded-full transition-colors focus:outline-none"
						>
							<div
								className={`absolute top-0.5 left-0.5 w-5 h-5 bg-blue-600 dark:bg-blue-400 rounded-full transition-transform ${billingCycle === 'yearly' ? 'translate-x-6' : ''}`}
							/>
						</button>
						<span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === 'yearly' ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
							Yearly <span className="bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-300 text-[10px] px-2 py-0.5 rounded-full border border-green-200 dark:border-green-800">Save 20%+</span>
						</span>
					</div>
				</div>

				{/* Important Safeguard Notice */}
				<div className="max-w-4xl mx-auto mb-12 p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-amber-800 dark:text-amber-300 text-sm flex gap-4">
					<svg className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<div>
						<strong className="font-semibold text-amber-900 dark:text-amber-200 block mb-1">Build vs. Maintain Boundary</strong>
						Subscriptions cover ongoing updates, diagnostics, minor adjustments, and user support. Initial deployments (e.g., building a Nextcloud file share, setting up a Jellyfin media server, or coding a new website) are charged as a one-time project fee prior to beginning subscription support.
					</div>
				</div>

				{/* Pricing Cards Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
					{pricingTiers.map((tier, idx) => (
						<div
							key={idx}
							className={`bg-white dark:bg-gray-900 rounded-2xl border flex flex-col justify-between relative h-full ${tier.featured ? 'border-blue-500 dark:border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 dark:border-gray-800'}`}
						>
							{tier.featured && (
								<div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm">
									Most Popular
								</div>
							)}
							<div className="p-8 space-y-6">
								<div>
									<h3 className="text-xl font-bold text-gray-900 dark:text-white">{tier.name}</h3>
									<p className="text-xs text-gray-500 dark:text-gray-400 mt-1 min-h-[32px]">{tier.target}</p>
								</div>

								<div className="flex items-baseline text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-6">
									<span className="text-3xl font-bold tracking-tight">£</span>
									<span className="text-5xl font-bold tracking-tight">{tier.price}</span>
									<span className="text-sm text-gray-500 dark:text-gray-400 ml-2">/{tier.cycleText}</span>
								</div>

								<ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
									{tier.features.map((feature, fIdx) => (
										<li key={fIdx} className="flex items-start">
											<svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
											</svg>
											<span>{feature}</span>
										</li>
									))}
								</ul>
							</div>
							<div className="p-8 border-t border-gray-100 dark:border-gray-800 bg-slate-50/50 dark:bg-gray-900/50 rounded-b-2xl">
								{tier.savings && (
									<div className="text-center text-xs font-semibold text-green-600 dark:text-green-400 mb-3">
										{tier.savings}
									</div>
								)}
								<a
									href="#contact"
									className={`w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors ${tier.featured ? 'text-white bg-blue-600 hover:bg-blue-700' : 'text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
								>
									Subscribe Now
								</a>
							</div>
						</div>
					))}
				</div>

				{/* One-off Setup Projects Table */}
				<div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
					<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
						<svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
						</svg>
						One-Off Configuration Projects
					</h3>
					<div className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
						{oneOffProjects.map((project, idx) => (
							<div key={idx} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
								<span className="text-gray-700 dark:text-gray-300 font-medium">{project.name}</span>
								<span className="text-gray-900 dark:text-white font-bold">{project.price}</span>
							</div>
						))}
					</div>
					<div className="mt-6 text-center">
						<span className="text-xs text-gray-500 dark:text-gray-400">
							Need something custom? <a href="#contact" className="text-blue-600 dark:text-blue-400 hover:underline">Describe your goals below</a>.
						</span>
					</div>
				</div>
			</section>

			{/* Contact / Intake Form */}
			<section id="contact" className="py-20 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
				<div className="max-w-2xl mx-auto px-6">
					<div className="text-center space-y-3 mb-12">
						<h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Get Started Today</h2>
						<div className="h-1 w-12 bg-blue-600 dark:bg-blue-400 mx-auto rounded" />
						<p className="text-gray-600 dark:text-gray-400 text-sm">
							Submit a request to discuss what you want to build. I will reply within 24 hours.
						</p>
					</div>

					<AnimatePresence mode="wait">
						{formSubmitted ? (
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0 }}
								className="p-8 rounded-2xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 text-center space-y-4"
							>
								<div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
									<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
									</svg>
								</div>
								<h3 className="text-lg font-bold text-green-950 dark:text-green-200">Request Sent Successfully!</h3>
								<p className="text-sm text-green-700 dark:text-green-400 leading-relaxed">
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
									<div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-300 text-sm">
										{submitError}
									</div>
								)}

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<div className="space-y-1.5">
										<label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Name</label>
										<input
											type="text"
											name="name"
											required
											value={formData.name}
											onChange={handleFormChange}
											placeholder="Your Name"
											className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-950 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:focus:ring-blue-400 outline-none transition-all text-gray-900 dark:text-white"
										/>
									</div>
									<div className="space-y-1.5">
										<label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
										<input
											type="email"
											name="email"
											required
											value={formData.email}
											onChange={handleFormChange}
											placeholder="you@example.com"
											className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-950 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:focus:ring-blue-400 outline-none transition-all text-gray-900 dark:text-white"
										/>
									</div>
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<div className="space-y-1.5">
										<label className="text-xs font-semibold text-gray-700 dark:text-gray-300">How can I help you?</label>
										<select
											name="serviceType"
											value={formData.serviceType}
											onChange={handleFormChange}
											className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-950 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:focus:ring-blue-400 outline-none transition-all text-gray-900 dark:text-white appearance-none"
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
									<label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Describe in detail what you&apos;d like to achieve:</label>
									<textarea
										name="message"
										required
										rows={4}
										value={formData.message}
										onChange={handleFormChange}
										placeholder="e.g. I want to build a private cloud server to back up my photos, or help cleanup a slow Windows laptop..."
										className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-950 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:focus:ring-blue-400 outline-none transition-all text-gray-900 dark:text-white resize-y"
									/>
								</div>

								<button
									type="submit"
									disabled={isSubmitting}
									className={`w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-sm shadow-sm cursor-pointer flex items-center justify-center gap-2 ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""}`}
								>
									{isSubmitting ? (
										<>
											<svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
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
			<footer className="py-8 bg-slate-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 text-center text-xs text-gray-500 dark:text-gray-400">
				<p>© {new Date().getFullYear()} Rishabh Patel. All rights reserved.</p>
			</footer>
		</div>
	);
}
