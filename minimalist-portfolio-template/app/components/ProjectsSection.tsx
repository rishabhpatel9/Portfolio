const ProjectsSection = () => {
    const projects = [
        {
            title: 'Intelligent Research Assistant - GenAI Agentic Workflow',
            url: 'https://github.com/rishabhpatel9/Intelligent-Research-Assistant',
            liveDemoUrl: 'https://irademo.rish.click/',
            ctaVariant: 'lime' as const,
            highlights: [
                'Engineered a sophisticated multi-agent swarm architecture using LangGraph and LangChain to automate end-to-end research workflows, transforming simple queries into comprehensive, publication ready reports.',
                'Developed specialized agents (Orchestrator, Scout, Reader, Critic, Synthesizer) for autonomous task decomposition, multi source searching (Tavily, DuckDuckGo, Wikipedia, ArXiv), deep web scraping (BeautifulSoup4), and recursive fact checking (ReAct loop).',
                'Integrated "Human in the Loop" planning with an interactive research plan editor and real time "Thinking Log" for transparent agent reasoning and user intervention.',
                'Prioritized data privacy by integrating local LLMs via LM Studio (Qwen3.5 9B, Qwen3.5 2B or Qwen3.5 0.8B for fallback) and optimized reliability with an SQLite caching layer and "self healing" JSON parsing (json-repair).',
                'Built a full stack Progressive Web App (PWA) using FastAPI/Pydantic and Gradio, safeguarded using captcha, fully containerized with Docker and the UV package manager for rapid, portable deployment.',
            ]
        },
        {
            title: 'CCTV Threat Detection - Real-Time Computer Vision Pipeline',
            url: 'https://github.com/rishabhpatel9/CCTV-Threat-Detection',
            liveDemoUrl: 'https://cctvdemo.rish.click/',
            ctaVariant: 'lime' as const,
            highlights: [
                'Built an end-to-end computer vision pipeline to analyze live CCTV video feeds, automatically detecting security threats like weapons and violence to enable rapid incident response.',
                'Trained and integrated a multi-model architecture combining YOLOv8, SlowFast and pre-trained I3D ResNet-50.',
                'Deployed full stack with FastAPI (backend), Streamlit (live stream and upload frontends), and Docker (containerization).',
                'Engineered a custom rule-based fusion layer to combine simultaneous multi-model inferences into a unified threat score.',
            ]
        },
        {
            title: 'Healthcare Triage Assistant - End-to-End ML Deployment',
            url: 'https://github.com/rishabhpatel9/Healthcare-Triage-Assistant',
            // liveDemoUrl: 'https://healthcare-triage-assistant.onrender.com/',
            liveDemoUrl: 'https://htademo.rish.click/',
            ctaVariant: 'lime' as const,
            highlights: [
                'Built an application for non-clinical hospital staff to predict patient triage levels from vitals, enabling better prioritization.',
                'Trained ML model on Synthetic Medical Triage Priority Dataset (Kaggle) using scikit-learn, pandas, seaborn, joblib.',
                'Deployed full stack with FastAPI (backend), Streamlit (frontend), Docker + Render (deployment).',
                'Integrated OpenRouter API for concise GenAI explanations of predictions; engineered prompts for token efficiency.',
            ]
        },
        {
            title: 'Detecting and Mitigating Algorithmic Bias in Face Recognition Algorithms: A Research Study',
            url: 'https://github.com/rishabhpatel9/Bias-Mitigation-FaceRecog',
            highlights: [
                'Research Aim: Investigated techniques to detect and mitigate algorithmic bias in facial recognition by designing a gender classification model as a case study.',
                'Methodology: Designed and trained convolutional neural networks (CNNs) on multiple publicly available facial datasets. Conducted an extensive literature review to understand bias origins and fairness challenges within facial recognition.',
                'Bias Mitigation: Implemented the AI Fairness 360 (AIF360) toolkit using reweighing and adversarial de-biasing techniques. Quantitatively evaluated bias reduction using key fairness metrics (disparate impact, statistical parity difference, equal opportunity difference, average odds difference).',
                'Results & Contributions: Achieved a significant decrease in bias (e.g., disparate impact reduced from ~1.034 to ~1.000) while preserving high model accuracy. Addressed ethical, legal, and social implications inherent in deploying facial recognition technologies.',
            ]
        },
        {
            title: 'Automated Driving Robot Car Simulation using Unity',
            url: '',
            highlights: [
                'Programmed a car using C# in Unity to drive automatically on a path with turns, blockades, slopes, and angular surfaces using sensors to detect surfaces and blocks while also auto-regulating car speed.',
            ]
        },
        {
            title: 'COVID-19 Simulation using Netlogo',
            url: '',
            highlights: [
                'Created a COVID-19 simulation that simulates how the virus is spread, the effects of vaccination/antibodies, and more.',
                'The purpose was to study the effectiveness of various steps taken to prevent like lockdown, self isolation, and vaccination.',
            ]
        },
        {
            title: 'Controlling Operating System and Applications using Hand Motion Gestures',
            url: 'https://github.com/rishabhpatel9/Gesture-Control',
            demoVideoUrl: 'https://youtu.be/5vxY9YvVFOA',
            ctaVariant: 'lime' as const,
            highlights: [
                'Created a Python and OpenCV based system that controls applications and OS in a Linux environment using motion gestures from a laptop webcam based on a gesture recognition model trained using supervised machine learning.',
                'Application dependent gesture mapping to execute different commands with the use of PyautoGUI.',
                'Users can add application profiles, allowing them to customize the commands mapped to a gesture.',
            ]
        }
    ];

    const getCtaClasses = (variant?: 'lime' | 'ink') => {
        if (variant === 'ink') {
            return 'inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-ink-btn-fg bg-ink-btn rounded-full hover:bg-ink-btn-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors max-w-max';
        }
        return 'inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-highlight-fg bg-highlight rounded-full hover:bg-highlight-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 transition-colors max-w-max';
    };

    return (
        <div className="py-8 bg-transparent px-6">
            <div className="space-y-5 max-w-2xl mx-auto">
                <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-accent text-center md:text-left mb-1">01</p>
                    <h3 className="text-lg font-semibold tracking-tight text-fg text-center md:text-left">Projects</h3>
                    <div className="h-px w-full bg-border mt-2" />
                </div>

                <div className="flex flex-col">
                    {projects.map((project, idx) => (
                        <div key={idx} className="group relative pl-5 border-l border-border pb-7 last:pb-0">
                            <div className="absolute -left-[5px] top-[9px] h-2.5 w-2.5 rounded-full bg-border group-hover:bg-accent transition-colors" />
                            <div className="space-y-2">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                    <h4 className="text-md font-semibold text-fg leading-snug">
                                        {project.url ? (
                                            <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline underline-offset-4">
                                                {project.title}
                                            </a>
                                        ) : (
                                            project.title
                                        )}
                                    </h4>
                                    <div className="flex items-center gap-2 shrink-0">
                                        {project.liveDemoUrl && (
                                            <a
                                                href={project.liveDemoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={getCtaClasses(project.ctaVariant)}
                                            >
                                                Try Live Demo
                                                <svg className="w-3 h-3 ml-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                                                </svg>
                                            </a>
                                        )}
                                        {project.demoVideoUrl && (
                                            <a
                                                href={project.demoVideoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={getCtaClasses(project.ctaVariant)}
                                            >
                                                See Demo Video
                                                <svg className="w-3 h-3 ml-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 12 6-12 6V1Z" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <ul className="text-sm text-fg-muted leading-relaxed list-disc pl-4 space-y-1">
                                    {project.highlights.map((highlight, hIdx) => (
                                        <li key={hIdx}>
                                            {highlight.includes(': ') ? (
                                                <>
                                                    <strong className="text-fg font-medium">{highlight.split(': ')[0]}:</strong>
                                                    {' ' + highlight.split(': ').slice(1).join(': ')}
                                                </>
                                            ) : (
                                                highlight
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectsSection;
