import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, TrendingUp, Users, Award, Globe, Zap } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Active Traders", value: "100K+", icon: Users },
    { label: "Trading Volume", value: "$2.5B", icon: TrendingUp },
    { label: "Countries", value: "50+", icon: Globe },
    { label: "Uptime", value: "99.9%", icon: Zap },
  ];

  const features = [
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Your funds are protected with advanced encryption, cold storage, and multi-factor authentication.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Trading",
      description: "Execute trades instantly with our high-performance trading engine and live market data.",
    },
    {
      icon: Award,
      title: "Award-Winning Platform",
      description: "Recognized as the best crypto trading platform by leading financial publications.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Our dedicated support team is available 24/7 to help you with any trading questions.",
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-hero-title">
            About CryptoTrade Pro
          </h1>
          <p className="text-xl md:text-2xl opacity-90 leading-relaxed" data-testid="about-hero-subtitle">
            We're building the future of cryptocurrency trading with cutting-edge technology, 
            unmatched security, and a user-first approach.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}>
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-primary-600 h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="story-title">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed" data-testid="story-description">
              Founded in 2020 by a team of financial experts and blockchain enthusiasts, 
              CryptoTrade Pro was born from a simple mission: to make cryptocurrency trading 
              accessible, secure, and profitable for everyone. From beginners taking their first 
              steps into crypto to institutional investors managing large portfolios, we provide 
              the tools and support needed to succeed in the digital asset markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="shadow-lg" data-testid="mission-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4 text-primary-700">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To democratize access to cryptocurrency markets by providing a secure, 
                  intuitive, and powerful trading platform that empowers users to take 
                  control of their financial future.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg" data-testid="vision-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4 text-primary-700">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To become the world's most trusted cryptocurrency trading platform, 
                  setting the standard for security, innovation, and user experience 
                  in the digital finance industry.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="features-title">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600" data-testid="features-subtitle">
              We combine cutting-edge technology with industry expertise to deliver exceptional trading experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow" data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <feature.icon className="text-primary-600 h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="team-title">
              Our Commitment
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed" data-testid="commitment-description">
              We're committed to transparency, innovation, and putting our users first. 
              Our team works around the clock to ensure your trading experience is secure, 
              reliable, and profitable. With regulatory compliance at our core and 
              continuous platform improvements, we're building the future of crypto trading today.
            </p>
          </div>

          <div className="text-center">
            <Button 
              className="bg-primary-600 hover:bg-primary-700 px-8 py-3 font-semibold"
              data-testid="contact-button"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}