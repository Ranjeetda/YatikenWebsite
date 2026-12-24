import {
  Globe,
  Code2,
  Rocket,
  Shield,
  Gauge,
  Layout,
  Smartphone,
  Brain,
  Database,
  Cpu,
  Network,
  BarChart,
  Search,
  Mail,
  Share2,
  Target,
  LineChart,
  Cloud,
  Wifi,
  Settings,
  Monitor,
  Lightbulb,
  Users,
} from "lucide-react";

// Data-driven config for every /services/<slug> page. Icons are stored as
// lucide component references and rendered by ServicePageLayout.
export const servicesData = {
  "web-development": {
    hero: {
      title: "Web Development",
      highlight: "Excellence",
      subtitle:
        "Creating modern, high-performance websites that drive business growth and user engagement.",
      icon: Code2,
    },
    featuresTitle: "Web Development",
    features: [
      { icon: Globe, title: "Responsive Design", description: "Websites that look and work perfectly on all devices." },
      { icon: Code2, title: "Modern Technologies", description: "Built with the latest web technologies and frameworks." },
      { icon: Rocket, title: "Performance First", description: "Lightning-fast loading speeds and optimized performance." },
      { icon: Shield, title: "Secure Development", description: "Built-in security features to protect your data." },
      { icon: Layout, title: "SEO Optimized", description: "Best practices for search engine visibility." },
      { icon: Gauge, title: "Scalable Solutions", description: "Websites that grow with your business needs." },
    ],
    processTitle: "Our Development",
    process: [
      { step: "01", title: "Discovery & Planning", description: "Understanding your goals and planning the perfect solution." },
      { step: "02", title: "Design", description: "Creating beautiful, user-friendly interfaces." },
      { step: "03", title: "Development", description: "Building with clean, efficient code." },
      { step: "04", title: "Testing", description: "Thorough testing across all platforms." },
      { step: "05", title: "Launch & Support", description: "Deployment and ongoing maintenance." },
    ],
    partners: [
      { src: "/collaboration/adigo-logo.jpg", alt: "Adigo" },
      { src: "/collaboration/ImmigrationCompanyLogo.png", alt: "ImmigrationCompany" },
      { src: "/collaboration/shipDuniya-logo.png", alt: "shipDuniya" },
      { src: "/collaboration/YKNeer.jpg", alt: "YKNeer" },
      { src: "/collaboration/YKZini.png", alt: "YKZini" },
    ],
  },

  "app-development": {
    hero: {
      title: "Mobile App",
      highlight: "Development",
      subtitle:
        "Transform your ideas into powerful mobile applications that users and your business love.",
      icon: Smartphone,
    },
    featuresTitle: "App Development",
    features: [
      { icon: Smartphone, title: "Native App Development", description: "Build powerful native applications for iOS and Android platforms." },
      { icon: Code2, title: "Cross-Platform Solutions", description: "Create efficient apps that work seamlessly across all devices." },
      { icon: Rocket, title: "Rapid Development", description: "Quick turnaround with our agile development process." },
      { icon: Shield, title: "Secure Development", description: "Built-in security features to protect user data." },
      { icon: Gauge, title: "Performance Optimization", description: "Optimized for speed and efficiency." },
    ],
    processTitle: "Our Development",
    process: [
      { step: "01", title: "Planning & Strategy", description: "We analyze your requirements and create a detailed development roadmap." },
      { step: "02", title: "UI/UX Design", description: "Creating intuitive and engaging user interfaces." },
      { step: "03", title: "Development", description: "Coding and implementing features using latest technologies." },
      { step: "04", title: "Testing & QA", description: "Rigorous testing to ensure quality and performance." },
      { step: "05", title: "Deployment", description: "Launching your app on app stores with proper optimization." },
    ],
    partners: [
      { src: "/collaboration/YKNeer.jpg", alt: "YKNeer" },
      { src: "/collaboration/YKZini.png", alt: "YKZini" },
      { src: "/collaboration/adigo-logo.jpg", alt: "Adigo" },
      { src: "/collaboration/CaptainCalling.png", alt: "Captain Calling" },
    ],
  },

  "ai-blockchain": {
    hero: {
      title: "AI & Blockchain",
      highlight: "Innovation",
      subtitle:
        "Transforming businesses with cutting-edge AI and blockchain solutions.",
      icon: Brain,
    },
    featuresTitle: "AI & Blockchain",
    features: [
      { icon: Brain, title: "AI Solutions", description: "Custom AI models and machine learning solutions." },
      { icon: Database, title: "Blockchain Development", description: "Secure and scalable blockchain applications." },
      { icon: Shield, title: "Smart Contracts", description: "Automated, secure contract deployment." },
      { icon: Cpu, title: "Deep Learning", description: "Advanced neural networks and deep learning models." },
      { icon: Network, title: "DeFi Solutions", description: "Decentralized finance applications." },
      { icon: BarChart, title: "Predictive Analytics", description: "Data-driven insights and predictions." },
    ],
    processTitle: "Our Development",
    process: [
      { step: "01", title: "Analysis & Planning", description: "Understanding requirements and planning architecture." },
      { step: "02", title: "Design", description: "Creating system architecture and workflows." },
      { step: "03", title: "Development", description: "Building AI models and blockchain solutions." },
      { step: "04", title: "Testing", description: "Rigorous testing and validation." },
      { step: "05", title: "Deployment", description: "Secure deployment and monitoring." },
    ],
    partners: [
      { src: "/collaboration/adigo-logo.jpg", alt: "Adigo" },
      { src: "/collaboration/shipDuniya-logo.png", alt: "shipDuniya" },
      { src: "/collaboration/YKNeer.jpg", alt: "YKNeer" },
      { src: "/collaboration/YKZini.png", alt: "YKZini" },
    ],
  },

  "digital-marketing": {
    hero: {
      title: "Digital Marketing",
      highlight: "Excellence",
      subtitle:
        "Transform your online presence with data-driven marketing strategies that deliver real results.",
      icon: BarChart,
    },
    featuresTitle: "Digital Marketing",
    features: [
      { icon: Search, title: "SEO Optimization", description: "Improve your search rankings and online visibility." },
      { icon: Mail, title: "Email Marketing", description: "Targeted email campaigns that convert." },
      { icon: Share2, title: "Social Media Marketing", description: "Engage your audience across all platforms." },
      { icon: Target, title: "PPC Advertising", description: "Targeted ads that drive quality traffic." },
      { icon: BarChart, title: "Analytics & Reporting", description: "Data-driven insights for better decisions." },
      { icon: LineChart, title: "Performance Marketing", description: "Results-focused marketing strategies." },
    ],
    processTitle: "Our Marketing",
    process: [
      { step: "01", title: "Research & Analysis", description: "Understanding your market and target audience." },
      { step: "02", title: "Strategy Development", description: "Creating customized marketing plans." },
      { step: "03", title: "Implementation", description: "Executing campaigns across channels." },
      { step: "04", title: "Monitoring", description: "Tracking performance and engagement." },
      { step: "05", title: "Optimization", description: "Continuous improvement of campaigns." },
    ],
    partners: [
      { src: "/collaboration/adigo-logo.jpg", alt: "Adigo" },
      { src: "/collaboration/shipDuniya-logo.png", alt: "shipDuniya" },
      { src: "/collaboration/YKNeer.jpg", alt: "YKNeer" },
      { src: "/collaboration/YKZini.png", alt: "YKZini" },
    ],
  },

  networking: {
    hero: {
      title: "Networking",
      highlight: "Excellence",
      subtitle:
        "Building robust, secure, and scalable network infrastructure for modern businesses.",
      icon: Network,
    },
    featuresTitle: "Networking",
    features: [
      { icon: Network, title: "Network Design", description: "Custom network architecture and implementation." },
      { icon: Shield, title: "Network Security", description: "Advanced security protocols and monitoring." },
      { icon: Cloud, title: "Cloud Networking", description: "Seamless cloud integration and management." },
      { icon: Wifi, title: "Wireless Solutions", description: "Enterprise-grade wireless infrastructure." },
      { icon: Settings, title: "Network Maintenance", description: "Proactive monitoring and maintenance." },
      { icon: Monitor, title: "Infrastructure Support", description: "24/7 network infrastructure support." },
    ],
    processTitle: "Our Implementation",
    process: [
      { step: "01", title: "Assessment", description: "Network requirements and infrastructure analysis." },
      { step: "02", title: "Design", description: "Network architecture and security planning." },
      { step: "03", title: "Implementation", description: "Network setup and configuration." },
      { step: "04", title: "Testing", description: "Performance and security testing." },
      { step: "05", title: "Monitoring", description: "Continuous monitoring and optimization." },
    ],
    partners: [
      { src: "/collaboration/adigo-logo.jpg", alt: "Adigo" },
      { src: "/collaboration/shipDuniya-logo.png", alt: "shipDuniya" },
      { src: "/collaboration/YKNeer.jpg", alt: "YKNeer" },
      { src: "/collaboration/YKZini.png", alt: "YKZini" },
    ],
  },

  consulting: {
    hero: {
      title: "Business Consulting",
      highlight: "Excellence",
      subtitle:
        "Strategic guidance and expertise to transform your business vision into reality.",
      icon: Lightbulb,
    },
    featuresTitle: "Consulting",
    features: [
      { icon: Lightbulb, title: "Strategic Planning", description: "Develop comprehensive strategies for sustainable growth." },
      { icon: BarChart, title: "Business Analysis", description: "In-depth analysis of your business processes and opportunities." },
      { icon: Settings, title: "Process Optimization", description: "Streamline operations for maximum efficiency." },
      { icon: Brain, title: "Innovation Consulting", description: "Transform your business with cutting-edge solutions." },
      { icon: Target, title: "Strategic Implementation", description: "Execute strategies with precision and measurable results." },
      { icon: Users, title: "Team Development", description: "Build and optimize high-performing teams." },
    ],
    processTitle: "Our Consulting",
    process: [
      { step: "01", title: "Discovery", description: "Understanding your business goals and challenges." },
      { step: "02", title: "Analysis", description: "Detailed assessment of current situation." },
      { step: "03", title: "Strategy", description: "Developing tailored solutions and roadmap." },
      { step: "04", title: "Implementation", description: "Executing the planned strategies." },
      { step: "05", title: "Evaluation", description: "Measuring results and refining approach." },
    ],
    partners: [
      { src: "/collaboration/united.jpg", alt: "United" },
      { src: "/collaboration/macys.png", alt: "Macys" },
      { src: "/collaboration/grainger.png", alt: "Grainger" },
      { src: "/collaboration/cvs.jpg", alt: "CVS" },
      { src: "/collaboration/atnt.jpg", alt: "At&t" },
      { src: "/collaboration/boa.jpg", alt: "Bank of America" },
    ],
  },
};
