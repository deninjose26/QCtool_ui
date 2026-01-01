import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AppLogo } from "@/components/icons/AppIcons";
import { 
  Shield, 
  Upload, 
  CheckCircle, 
  FileText, 
  Users, 
  Lock, 
  ArrowRight,
  Server,
  RefreshCcw,
  Eye,
  BarChart3,
  Zap,
  Star,
  TrendingUp,
  Award
} from "lucide-react";
import { useEffect, useState } from "react";

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/95 backdrop-blur-lg border-b border-border shadow-lg" : "bg-transparent"
      }`}>
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-primary to-accent p-2 rounded-xl">
                <AppLogo className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <div>
              <span className="font-bold text-xl text-foreground tracking-tight">Purvaj QC Tool</span>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Enterprise Document Platform</p>
            </div>
          </Link>
          <Link to="/login">
            <Button className="gap-2 shadow-lg hover:shadow-xl transition-all hover-lift">
              <Lock className="h-4 w-4" />
              Authorized Access
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `url(/hero-bg.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}></div>
        </div>
        
        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-primary text-sm font-semibold mb-8 hover-lift">
              <Shield className="h-4 w-4" />
              <span className="gradient-text">Government-Grade Document Management</span>
              <Star className="h-4 w-4 text-accent" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 max-w-5xl mx-auto leading-tight animate-fade-in">
            Enterprise Document <br />
            <span className="gradient-text">Digitization & Quality Control</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Secure, resumable uploads with comprehensive quality control workflow for large-scale 
            document archival projects. Built for reliability and scale with{" "}
            <span className="text-primary font-semibold">zero data loss tolerance</span>.
          </p>
          
          <div className="flex items-center justify-center gap-6 animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <Link to="/login">
              <Button size="lg" className="gap-2 text-lg px-8 py-6 shadow-2xl hover:shadow-primary/50 transition-all hover-lift gradient-primary">
                Access Portal
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="gap-2 text-lg px-8 py-6 hover-lift">
              <Eye className="h-5 w-5" />
              Learn More
            </Button>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <StatBadge icon={TrendingUp} value="100+ GB" label="Daily Capacity" />
            <StatBadge icon={Award} value="2,500" label="Images/Batch" />
            <StatBadge icon={Shield} value="0%" label="Data Loss" />
            <StatBadge icon={Zap} value="35 MB" label="Max File Size" />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-card relative">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url(/features.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Platform Capabilities
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Built for <span className="gradient-text">Enterprise Scale</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Purpose-built for handling millions of documents with zero data loss
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Upload}
              title="Resumable Uploads"
              description="Chunk-based uploads that survive network interruptions. Resume from any browser, any time."
              gradient="from-blue-500 to-cyan-500"
            />
            <FeatureCard
              icon={RefreshCcw}
              title="Automatic Recovery"
              description="Upload state persisted locally. Browser refresh, logout, or network loss won't reset progress."
              gradient="from-purple-500 to-pink-500"
            />
            <FeatureCard
              icon={CheckCircle}
              title="Quality Control"
              description="Structured QC workflow with approve/reject functionality and mandatory rejection remarks."
              gradient="from-green-500 to-emerald-500"
            />
            <FeatureCard
              icon={Users}
              title="Role-Based Access"
              description="Distinct portals for Vendors, QC Users, Admins, and Managers with appropriate permissions."
              gradient="from-orange-500 to-red-500"
            />
            <FeatureCard
              icon={Eye}
              title="Real-Time Monitoring"
              description="Track upload progress, QC status, and overall system health in real-time dashboards."
              gradient="from-indigo-500 to-purple-500"
            />
            <FeatureCard
              icon={BarChart3}
              title="Comprehensive Reports"
              description="Generate detailed reports on uploads, QC performance, and batch completion rates."
              gradient="from-yellow-500 to-orange-500"
            />
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 bg-gradient-to-b from-background to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url(/workflow.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
              Document Processing
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Streamlined <span className="gradient-text">Workflow</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From capture to archive - a structured, auditable process
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4">
            <WorkflowStep number={1} title="Vendor Upload" description="Original TIFF files uploaded in chunks" />
            <ArrowRight className="h-8 w-8 text-primary hidden md:block animate-pulse" />
            <div className="h-8 w-px bg-border md:hidden" />
            <WorkflowStep number={2} title="Conversion" description="System converts TIFF to JPG" />
            <ArrowRight className="h-8 w-8 text-primary hidden md:block animate-pulse" />
            <div className="h-8 w-px bg-border md:hidden" />
            <WorkflowStep number={3} title="QC Allocation" description="Admin assigns batches to QC" />
            <ArrowRight className="h-8 w-8 text-primary hidden md:block animate-pulse" />
            <div className="h-8 w-px bg-border md:hidden" />
            <WorkflowStep number={4} title="Quality Check" description="Image-by-image verification" />
            <ArrowRight className="h-8 w-8 text-primary hidden md:block animate-pulse" />
            <div className="h-8 w-px bg-border md:hidden" />
            <WorkflowStep number={5} title="Archive" description="Approved records archived" />
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/10 backdrop-blur-sm mb-8 mx-auto">
            <Shield className="h-10 w-10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Enterprise Security</h2>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto mb-12">
            Role-based access control, audit logging, and secure data handling 
            designed for sensitive document management.
          </p>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            <SecurityFeature icon={Lock} label="Role-Based Access" />
            <SecurityFeature icon={FileText} label="Audit Logging" />
            <SecurityFeature icon={Server} label="Secure Storage" />
            <SecurityFeature icon={Zap} label="Encrypted Transfer" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Access the portal with your authorized credentials and start managing your document digitization workflow.
          </p>
          <Link to="/login">
            <Button size="lg" className="gap-2 text-lg px-10 py-6 shadow-2xl hover:shadow-primary/50 transition-all hover-lift gradient-primary">
              <Lock className="h-5 w-5" />
              Access Portal Now
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl">
                <AppLogo className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <span className="font-bold text-lg text-foreground">Purvaj QC Tool</span>
                <p className="text-xs text-muted-foreground">Enterprise Document Platform</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Authorized access only. This system is for official use.
            </p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const StatBadge = ({ icon: Icon, value, label }: { icon: React.ElementType; value: string; label: string }) => (
  <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover-lift transition-smooth">
    <Icon className="h-6 w-6 text-primary mx-auto mb-2" />
    <p className="text-2xl font-bold text-foreground mb-1">{value}</p>
    <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description, gradient }: { 
  icon: React.ElementType; 
  title: string; 
  description: string;
  gradient: string;
}) => (
  <div className="group p-8 rounded-2xl border border-border bg-background hover-lift transition-smooth hover:border-primary/50 hover:shadow-xl">
    <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
      <Icon className="h-7 w-7 text-white" />
    </div>
    <h3 className="font-bold text-xl text-foreground mb-3">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

const WorkflowStep = ({ number, title, description }: { number: number; title: string; description: string }) => (
  <div className="text-center p-8 rounded-2xl border-2 border-border bg-card min-w-[200px] hover-lift transition-smooth hover:border-primary hover:shadow-lg">
    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4 shadow-lg">
      {number}
    </div>
    <h4 className="font-bold text-lg text-foreground mb-2">{title}</h4>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

const SecurityFeature = ({ icon: Icon, label }: { icon: React.ElementType; label: string }) => (
  <div className="flex flex-col items-center gap-3 group">
    <div className="h-16 w-16 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
      <Icon className="h-8 w-8" />
    </div>
    <span className="text-sm font-semibold">{label}</span>
  </div>
);

export default LandingPage;
