import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/feature-card";
import { CodeBlock } from "@/components/code-block";
import { ArrowRight, Box, Zap, Layers, Target, BookOpen, Code } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Layers,
      title: "Virtual DOM",
      description: "Efficient diffing algorithm that minimizes direct DOM manipulation for better performance."
    },
    {
      icon: Box,
      title: "Component System",
      description: "Build reusable UI components with both class-based and functional approaches."
    },
    {
      icon: Zap,
      title: "Reactive State",
      description: "Simple state management that automatically triggers re-renders when data changes."
    },
    {
      icon: Target,
      title: "Event Handling",
      description: "Intuitive event system with automatic binding and synthetic event support."
    },
    {
      icon: Code,
      title: "JSX-like Syntax",
      description: "Write declarative UI code using template literals that feel familiar to React developers."
    },
    {
      icon: BookOpen,
      title: "Educational",
      description: "Learn framework internals by exploring a codebase designed for clarity and understanding."
    }
  ];

  const quickStartCode = `// Import ReactoJS
import Reacto from './reacto.js';

// Create a component
class Counter extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return Reacto.h('div', { className: 'counter' },
      Reacto.h('h1', {}, \`Count: \${this.state.count}\`),
      Reacto.h('button', {
        onClick: () => this.setState({ 
          count: this.state.count + 1 
        })
      }, 'Increment')
    );
  }
}

// Render to DOM
Reacto.render(new Counter(), '#app');`;

  const installCode = `// Download ReactoJS
<script src="./reacto.js"></script>

// Or use as a module
import Reacto from './reacto.js';`;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="mx-auto max-w-5xl text-center space-y-8 relative">
          <div className="inline-block">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              <Zap className="h-4 w-4" />
              Educational Framework
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in" data-testid="text-hero-title">
            Build Reactive UIs
            <br />
            <span className="text-primary">from Scratch</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-description">
            Learn how modern JavaScript frameworks work under the hood with ReactoJS - 
            a lightweight library featuring virtual DOM, state management, and component lifecycle.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/docs">
              <Button size="lg" className="gap-2 hover-elevate active-elevate-2" data-testid="button-get-started">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/playground">
              <Button size="lg" variant="outline" className="gap-2 hover-elevate active-elevate-2" data-testid="button-try-playground">
                Try Playground
                <Code className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 px-6 bg-muted/30">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-features-title">
              Core Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to understand modern framework architecture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16 md:py-24 px-6">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-quickstart-title">
              Quick Start
            </h2>
            <p className="text-lg text-muted-foreground">
              Get up and running in minutes
            </p>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Installation</h3>
              <CodeBlock code={installCode} language="html" />
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Your First Component</h3>
              <CodeBlock code={quickStartCode} language="javascript" />
            </div>

            <div className="flex justify-center pt-4">
              <Link href="/docs">
                <Button size="lg" variant="outline" className="gap-2 hover-elevate active-elevate-2" data-testid="button-view-docs">
                  View Full Documentation
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Showcase */}
      <section className="py-16 md:py-24 px-6 bg-muted/30">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-demos-title">
              Live Demos
            </h2>
            <p className="text-lg text-muted-foreground">
              See ReactoJS in action with real-world examples
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-lg p-8 space-y-4 hover-elevate transition-all duration-200">
                <h3 className="text-2xl font-semibold">Todo Application</h3>
                <p className="text-muted-foreground">
                  A complete task management app showcasing state management, event handling, and component lifecycle.
                </p>
                <Link href="/demo/todo">
                  <Button className="gap-2 hover-elevate active-elevate-2" data-testid="button-view-todo">
                    View Demo
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-card border border-border rounded-lg p-8 space-y-4 hover-elevate transition-all duration-200">
                <h3 className="text-2xl font-semibold">Weather Dashboard</h3>
                <p className="text-muted-foreground">
                  Real-time weather data with API integration, async operations, and dynamic component composition.
                </p>
                <Link href="/demo/weather">
                  <Button className="gap-2 hover-elevate active-elevate-2" data-testid="button-view-weather">
                    View Demo
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
