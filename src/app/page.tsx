import {
  ArrowRight,
  CheckCircle2,
  DollarSign,
  MessageCircle,
  Shield,
  BarChart,
  Cpu,
  Users,
  Building,
  Store,
  Laptop,
  Languages,
  Database,
  Cloud,
  Code,
  Workflow,
  Combine,
  Bot,
  TrendingUp,
  Clock,
  ThumbsUp,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Partners } from "@/components/partners";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  const howItWorks = [
    {
      icon: <Combine className="h-10 w-10 text-primary" />,
      title: "1. Omnichannel Ingestion",
      description:
        "We connect to where your customers are. The platform ingests conversations from WhatsApp Business API, Instagram DMs, website live chat, and email into a unified dashboard.",
    },
    {
      icon: <Languages className="h-10 w-10 text-primary" />,
      title: "2. Language Normalization",
      description:
        'Our NLP models process mixed-language messages, converting informal slang (e.g., "gan," "min," "brp") into structured, analyzable data for the AI to understand.',
    },
    {
      icon: <Bot className="h-10 w-10 text-primary" />,
      title: "3. Intent Recognition & RAG",
      description:
        "The AI classifies query intent ('Cek Resi,' 'Ganti Ukuran') and uses Retrieval-Augmented Generation (RAG) to fetch real-time data from logistics APIs and your knowledge base.",
    },
    {
      icon: <Workflow className="h-10 w-10 text-primary" />,
      title: "4. Response & Handoff",
      description:
        "Context-aware responses are generated in the right tone. For complex issues, conversations are seamlessly handed over to a human agent, with the full context attached.",
    },
  ];

  const features = [
    {
      icon: <MessageCircle className="h-8 w-8 text-accent" />,
      title: "AI Chat Automation",
      description:
        "Instantly resolve up to 80% of Tier-1 inquiries with an AI fine-tuned on Indonesian datasets. Our system handles common queries like order tracking, stock checks, and refund policies around the clock.",
      subPoint:
        "Frees up your human agents for high-value, complex tasks and sales.",
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: "Agent-Assist Tool",
      description:
        "Empower your human agents with AI-driven suggestions, canned responses, and a complete customer history for faster, more consistent, and empathetic support.",
      subPoint:
        "Reduces agent training time, improves response quality, and boosts team productivity.",
    },
    {
      icon: <BarChart className="h-8 w-8 text-accent" />,
      title: "Real-time CX Analytics",
      description:
        "Gain deep insights into customer sentiment, conversation volume, peak hours, and logistical pain points. Identify if a specific courier is underperforming or which products are trending.",
      subPoint:
        "Helps you make data-driven decisions to optimize operations and marketing campaigns.",
    },
    {
      icon: <Cpu className="h-8 w-8 text-accent" />,
      title: "Advanced Data Integration",
      description:
        "Connect directly to your business data sources. We integrate with e-commerce platforms like Shopify, Tokopedia, and Shopee, as well as logistics APIs and internal document knowledge bases (PDFs, CSVs).",
      subPoint:
        "Ensures the AI provides accurate, up-to-date information grounded in your operational reality.",
    },
  ];

  const pricingTiers = [
    {
      name: "Pemula (Starter)",
      price: "Free / Rp 99.000",
      period: "/month",
      description:
        "For small home businesses and UMKMs getting started with automation.",
      features: [
        "1 WhatsApp Number",
        "Up to 500 conversations/month",
        "Basic FAQ Bot",
        "Limited Analytics",
      ],
      cta: "Get Started",
    },
    {
      name: "Bisnis (Growth)",
      price: "Rp 499.000",
      period: "/month",
      description:
        "For growing SMEs that need more power and multi-channel support.",
      features: [
        "Unlimited Conversations",
        "Human Handoff",
        "Omni-channel (WA, IG, Web)",
        "Shopee/Tokopedia Integration",
        "Sentiment Analysis",
      ],
      cta: "Choose Bisnis",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description:
        "For large corporations with specific security and compliance needs.",
      features: [
        "Dedicated API Server",
        "Single Sign-On (SSO)",
        "On-premise Deployment Option",
        "Custom AI Fine-Tuning & SLAs",
        "Dedicated Account Manager",
      ],
      cta: "Contact Sales",
    },
  ];

  const targetAudience = [
    {
      icon: <Store className="h-10 w-10 text-primary" />,
      title: "UMKM (MSMEs)",
      description:
        "Local fashion brands, culinary ventures, and dropshippers on WhatsApp and Instagram who need affordable automation to handle high chat volumes without hiring a large team.",
    },
    {
      icon: <Laptop className="h-10 w-10 text-primary" />,
      title: "Digital Natives & D2C Brands",
      description:
        "E-commerce startups requiring high-volume support for orders, logistics, and payments, integrated with platforms like Shopify, Tokopedia, and Shopee.",
    },
    {
      icon: <Building className="h-10 w-10 text-primary" />,
      title: "Large Enterprises",
      description:
        "Banks, Telcos, and Logistics firms needing to automate Tier-1 support while complying with strict OJK, Kominfo, and PDP regulations for data security and governance.",
    },
  ];

  const technologyStack = [
    {
      icon: <Cpu className="h-6 w-6 text-primary" />,
      title: "Fine-Tuned LLMs",
      description:
        "Using open-source models like Llama 3 trained on Indonesian datasets (Indo4B, IndoNLG) for natural, context-aware conversations.",
    },
    {
      icon: <Code className="h-6 w-6 text-primary" />,
      title: "RAG Architecture",
      description:
        "Retrieval-Augmented Generation grounds the AI's answers in your specific business documents to minimize hallucinations and ensure accuracy.",
    },
    {
      icon: <Cloud className="h-6 w-6 text-primary" />,
      title: "Low-Latency Infrastructure",
      description:
        "Leveraging AWS (Singapore) or Google Cloud (Jakarta) to ensure fast response times, critical for real-time chat applications.",
    },
    {
      icon: <Database className="h-6 w-6 text-primary" />,
      title: "Vector Databases",
      description:
        "Utilizing Pinecone or Milvus for efficient semantic search across knowledge bases, enabling the AI to find the right information instantly.",
    },
  ];

  const analyticsFeatures = [
    {
      icon: <TrendingUp className="h-6 w-6 text-accent" />,
      title: "Sentiment Trend Analysis",
      description: "Detect shifts in public mood during campaigns or product launches to gauge reception in real-time."
    },
    {
      icon: <Clock className="h-6 w-6 text-accent" />,
      title: "Peak Hour Identification",
      description: "Analyze when your customers are most active (e.g., 20:00-22:00) to optimize agent scheduling."
    },
    {
      icon: <BarChart className="h-6 w-6 text-accent" />,
      title: "Logistical Pain Point Mapping",
      description: "Aggregate issues to identify if a specific courier service is underperforming in certain regions."
    },
    {
      icon: <ThumbsUp className="h-6 w-6 text-accent" />,
      title: "Key Performance Indicators",
      description: "Track critical metrics like First Response Time (FRT), Deflection Rate, and Agent Utilization."
    }
  ];

  return (
     <div className="bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,_hsl(var(--primary)/0.3),_rgba(255,255,255,0))]">
      {/* Hero Section */}
      <section className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center text-center">
        <div className="space-y-8">
          <div className="relative inline-block">
             <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-75 animate-pulse"></div>
            <h1 className="relative text-5xl font-black tracking-tighter lg:text-6xl xl:text-7xl font-headline bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              Solve the Response Time Crisis
            </h1>
          </div>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground font-light leading-relaxed">
            Praktis.id is an AI-driven CX platform that automates support on
            WhatsApp, Instagram, and LINE. We understand local nuances to
            reduce operational costs, deflect repetitive queries, and boost
            customer satisfaction.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-shadow" asChild>
              <Link href="/contact">
                Request a Demo <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-shadow" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section id="target-audience" className="py-24 sm:py-32">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl font-headline">
              Built For Every Indonesian Business
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              From the smallest online shop on Instagram to the largest
              national bank, our platform is designed to meet your specific
              customer experience needs and scale with your growth.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {targetAudience.map((audience, index) => (
              <div
                key={index}
                className="flex flex-col items-center rounded-2xl p-8 text-center transition-all duration-300 bg-card/80 backdrop-blur-sm shadow-2xl shadow-primary/10 hover:shadow-primary/20 hover:-translate-y-2 ring-1 ring-black/5"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 shadow-inner shadow-primary/20">
                  {audience.icon}
                </div>
                <h3 className="text-xl font-bold">{audience.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 sm:py-32 bg-muted/30">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter smtext-5xl font-headline">
              A Simple, Powerful Workflow
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              From initial contact to final resolution, our platform streamlines
              every step. We ingest data, understand intent, provide real-time
              responses, and escalate to humans only when necessary.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step) => (
              <Card
                key={step.title}
                className="flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group bg-card/80 backdrop-blur-md shadow-xl shadow-primary/10"
              >
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 shadow-lg shadow-primary/10">
                    {step.icon}
                  </div>
                  <CardTitle className="text-lg font-bold">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-5">
            <Card className="max-w-4xl mx-auto md:col-span-3 shadow-2xl shadow-slate-500/10 bg-card/90 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-center font-black text-2xl">
                  Real-World Scenario
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div>
                    <Badge variant="secondary" className="shadow-md">Customer on WhatsApp</Badge> "Min,
                    barangku sampe mana ya? No resi JNE1234567890."
                  </div>
                  <div>
                    <Badge variant="default" className="bg-accent/20 text-accent-foreground shadow-md">
                      Step A: Input & Analysis
                    </Badge>{" "}
                    Praktis.id detects "barangku sampe mana" (Intent: Order
                    Tracking) and extracts "JNE1234567890" (Entity: Tracking
                    ID).
                  </div>
                  <div>
                    <Badge variant="default" className="bg-accent/20 text-accent-foreground shadow-md">
                      Step B: Retrieval
                    </Badge>{" "}
                    The system queries the JNE API, which returns: "With
                    Courier in Surabaya hub."
                  </div>
                  <div>
                    <Badge variant="default" className="bg-accent/20 text-accent-foreground shadow-md">
                      Step C: Action & Response
                    </Badge>{" "}
                    The AI generates a friendly, localized response: "Halo Kak!
                    Paket dengan resi JNE1234567890 sedang dalam perjalanan dan
                    sudah sampai di Hub Surabaya. Estimasi sampai besok ya.
                    Mohon ditunggu 🙏"
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-2xl shadow-slate-500/10 md:col-span-2 bg-card/90 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-black text-2xl">
                  <FileText className="h-6 w-6" /> Data Sources
                </CardTitle>
                <CardDescription>
                  Our AI learns from your unique business data to provide grounded, accurate responses.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" /><span><span className="font-semibold text-foreground">Conversation Logs:</span> Historical chat data.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" /><span><span className="font-semibold text-foreground">Business Data:</span> Excel/CSV catalogs & e-commerce orders.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" /><span><span className="font-semibold text-foreground">Logistics APIs:</span> Real-time tracking from JNE, J&T, SiCepat.</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" /><span><span className="font-semibold text-foreground">Knowledge Base:</span> PDFs of company policies & SOPs.</span></li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="py-24 sm:py-32">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl font-headline">
              Everything You Need for Superior CX
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              Automate, assist, and analyze your customer interactions. Boost efficiency
              and achieve a sub-1-minute First Response Time on WhatsApp.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-6 rounded-2xl p-8 transition-all duration-300 bg-card/80 backdrop-blur-sm shadow-2xl shadow-accent/10 hover:shadow-accent/20 hover:-translate-y-2 ring-1 ring-black/5"
              >
                <div className="mt-1 flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 shadow-inner shadow-accent/20">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">
                    {feature.description}
                  </p>
                  <p className="mt-3 text-sm text-accent-foreground/80 font-semibold bg-accent/10 p-2 rounded-md">
                    Benefit:{" "}
                    <span className="font-normal">{feature.subPoint}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section id="analytics" className="py-24 sm:py-32 bg-muted/30">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl font-headline">
              Turn Conversations into Actionable Insights
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              Don't just answer questions—understand your customers. Our analytics dashboard reveals key trends in customer behavior, operational performance, and market sentiment.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {analyticsFeatures.map((feature) => (
              <div key={feature.title} className="flex items-start gap-4 rounded-xl p-6 transition-all duration-300 bg-card/80 backdrop-blur-sm shadow-xl shadow-accent/5 hover:shadow-accent/10 hover:-translate-y-1 ring-1 ring-black/5">
                <div className="flex-shrink-0 mt-1">{feature.icon}</div>
                <div>
                  <h3 className="text-lg font-bold">{feature.title}</h3>
                  <p className="mt-1 text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-24 sm:py-32">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl font-headline">
              Powered by Leading Technology
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              We use a robust, modern technology stack to deliver a fast,
              reliable, and intelligent platform. Our architecture is built
              for speed and accuracy, leveraging the best in AI and cloud
              infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {technologyStack.map((tech) => (
              <div key={tech.title} className="flex items-start gap-4 rounded-xl p-6 transition-all duration-300 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/5 hover:shadow-primary/10 hover:-translate-y-1 ring-1 ring-black/5">
                <div className="mt-1 flex-shrink-0">{tech.icon}</div>
                <div>
                  <h3 className="text-lg font-bold">{tech.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {tech.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 sm:py-32 bg-muted/30">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl font-headline">
              Pricing That Scales With You
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              From small UMKM to large enterprises, we have a plan that fits
              your needs, with a Freemium tier to get you started without risk.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-center">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`flex flex-col rounded-2xl transition-all duration-300 bg-card/80 backdrop-blur-xl ${
                  tier.popular
                    ? "shadow-2xl shadow-primary/20 ring-2 ring-primary scale-105"
                    : "shadow-xl shadow-slate-500/10 hover:shadow-2xl"
                }`}
              >
                <CardHeader className="p-8">
                  {tier.popular && (
                    <Badge className="mb-2 w-fit shadow-md shadow-primary/30">Most Popular</Badge>
                  )}
                  <CardTitle className="text-2xl font-black">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="flex items-baseline pt-4">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="ml-1 text-muted-foreground">
                        {tier.period}
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow p-8 pt-0">
                  <ul className="space-y-4">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-8 pt-0">
                  <Button
                    className="w-full shadow-lg hover:shadow-xl transition-shadow"
                    variant={tier.popular ? "default" : "outline"}
                    size="lg"
                  >
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 sm:py-32">
        <div className="container mx-auto">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl font-headline">
              Designed for the Indonesian Market
            </h2>
            <p className="mt-4 text-lg text-muted-foreground font-light">
              We're not just another global tool with a language pack. We are
              built from the ground up to address the unique challenges and
              nuances of customer experience in Indonesia.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            <div className="text-center transition-all duration-300 p-8 rounded-2xl hover:shadow-2xl hover:bg-card/50 hover:-translate-y-2">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 shadow-lg shadow-primary/10">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Affordable for UMKM</h3>
              <p className="mt-2 text-muted-foreground">
                Our Freemium and low-cost plans ensure even the smallest
                businesses can automate support, competing with larger players
                without high upfront costs.
              </p>
            </div>
            <div className="text-center transition-all duration-300 p-8 rounded-2xl hover:shadow-2xl hover:bg-card/50 hover:-translate-y-2">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 shadow-lg shadow-primary/10">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-bold">
                Understands Local Slang
              </h3>
              <p className="mt-2 text-muted-foreground">
                Our AI is fine-tuned on Indonesian datasets, understanding
                colloquialisms like "gan," "min," "OTW," and regional dialects
                for more natural interactions.
              </p>
            </div>
            <div className="text-center transition-all duration-300 p-8 rounded-2xl hover:shadow-2xl hover:bg-card/50 hover:-translate-y-2">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 shadow-lg shadow-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-bold">
                Local Compliance Ready
              </h3>
              <p className="mt-2 text-muted-foreground">
                We are built to comply with Indonesian regulations like PDP
                Law (UU No. 27), Kominfo PSE, and OJK for financial services
                clients.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Partners />

      <Testimonials />

    </div>
  );
}
