const CertificatesSection = () => {
    const certificates = [
        {
            name: 'Cisco Network Automation Engineering Fundamentals Specialization',
            issuer: 'Coursera',
            date: 'Dec 2026',
            url: 'https://coursera.org/share/909173b04a25da4e8c48b544902d2d8b',
        },
        {
            name: 'Cisco Network Fundamentals Specialization',
            issuer: 'Coursera',
            date: 'Dec 2026',
            url: 'https://coursera.org/share/db45c5a26c9b8971751a5a077b766c8f',
        },
        {
            name: 'Edureka Master DevOps: CI/CD, Automation & Monitoring Specialization',
            issuer: 'Coursera',
            date: 'Dec 2026',
            url: 'https://coursera.org/share/3fd2f2a9d610c0ee4eded1eaf17fac2e',
        },
        {
            name: 'Microsoft SQL Server Specialization',
            issuer: 'Coursera',
            date: 'Dec 2026',
            url: 'https://coursera.org/share/ae948a4c99b27bf621450e73fc1e9aa8',
        },
        {
            name: 'Google Cybersecurity Specialization',
            issuer: 'Coursera',
            date: 'May 2026',
            url: 'https://coursera.org/share/b829f2b0e54dbe21c7147748ceb0d1ee',
        },
        {
            name: 'Quickstart: LangGraph Essentials - Python',
            issuer: 'LangChain Academy',
            date: 'Mar 2026',
            url: 'https://academy.langchain.com/certificates/iw5ag06ohw',
        },
        {
            name: 'Foundation: Introduction to LangChain - Python',
            issuer: 'LangChain Academy',
            date: 'Mar 2026',
            url: 'https://academy.langchain.com/certificates/tbwbp4yzox',
        },
        {
            name: 'Google Project Management Specialization',
            issuer: 'Coursera',
            date: 'Dec 2025',
            url: 'https://coursera.org/share/923f79f095e8df92d39e0e1d5469a686',
        },
        {
            name: 'Google IT Support Specialization',
            issuer: 'Coursera',
            date: 'Oct 2025',
            url: 'https://coursera.org/share/e8ffe090c4da62fee39d8dc3ab9dd85d',
        },
        {
            name: 'Fundamentals of Deep Learning',
            issuer: 'Nvidia Deep Learning Institute, UK',
            date: 'Dec 2023',
            url: 'https://courses.nvidia.com/certificates/ce320a5e1bf046d28c0e4a2a7b88e129/',
        },
        {
            name: 'Pandas',
            issuer: 'Kaggle',
            date: 'Sep 2023',
            url: 'https://www.kaggle.com/learn/certification/ascendingtechie/pandas',
        },
        {
            name: 'Introduction to Machine Learning',
            issuer: 'Kaggle',
            date: 'Aug 2022',
            url: 'https://www.kaggle.com/learn/certification/ascendingtechie/intro-to-machine-learning',
        },
        {
            name: 'Python',
            issuer: 'Kaggle',
            date: 'Jul 2023',
            url: 'https://www.kaggle.com/learn/certification/ascendingtechie/python',
        },
        {
            name: 'AWS Machine Learning',
            issuer: 'Coursera',
            date: 'May 2020',
            url: 'https://coursera.org/verify/YPK4PS2878CQ',
        },
    ];

    return (
        <div className="py-8 bg-transparent px-6">
            <div className="space-y-5 max-w-2xl mx-auto">
                <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-accent text-center md:text-left mb-1">03</p>
                    <h2 className="text-lg font-semibold tracking-tight text-fg text-center md:text-left">Certificates</h2>
                    <div className="h-px w-full bg-border mt-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {certificates.map((cert, idx) => (
                        <div key={idx} className="bg-surface p-4 rounded-xl border border-border hover:border-fg/30 transition-colors flex flex-col justify-between">
                            <div className="space-y-1">
                                <h3 className="text-sm font-medium text-fg leading-snug">
                                    {cert.url ? (
                                        <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline underline-offset-4">
                                            {cert.name}
                                        </a>
                                    ) : (
                                        cert.name
                                    )}
                                </h3>
                                <p className="text-xs text-fg-muted">{cert.issuer}</p>
                            </div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-fg-muted mt-3">{cert.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CertificatesSection;
