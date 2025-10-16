import { useState } from "react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Playground() {
  const examples = {
    counter: {
      title: "Counter Component",
      code: `class Counter extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return Reacto.h('div', { className: 'p-6 space-y-4' },
      Reacto.h('h2', { className: 'text-2xl font-bold' }, 
        'Count: ' + this.state.count
      ),
      Reacto.h('div', { className: 'flex gap-2' },
        Reacto.h('button', {
          className: 'px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600',
          onClick: () => this.setState({ count: this.state.count + 1 })
        }, 'Increment'),
        Reacto.h('button', {
          className: 'px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600',
          onClick: () => this.setState({ count: 0 })
        }, 'Reset')
      )
    );
  }
}

Reacto.render(new Counter(), document.getElementById('preview'));`
    },
    greeting: {
      title: "Greeting Form",
      code: `class GreetingForm extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = { name: '', greeting: '' };
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState({ 
      greeting: 'Hello, ' + this.state.name + '!' 
    });
  }

  render() {
    return Reacto.h('div', { className: 'p-6 space-y-4' },
      Reacto.h('form', {
        className: 'space-y-3',
        onSubmit: (e) => this.handleSubmit(e)
      },
        Reacto.h('input', {
          type: 'text',
          className: 'w-full px-3 py-2 border rounded',
          placeholder: 'Enter your name',
          value: this.state.name,
          onInput: (e) => this.setState({ name: e.target.value })
        }),
        Reacto.h('button', {
          type: 'submit',
          className: 'px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600'
        }, 'Greet Me')
      ),
      this.state.greeting && Reacto.h('div', { 
        className: 'text-xl font-bold text-green-600' 
      }, this.state.greeting)
    );
  }
}

Reacto.render(new GreetingForm(), document.getElementById('preview'));`
    },
    lifecycle: {
      title: "Lifecycle Demo",
      code: `class LifecycleDemo extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = { mounted: true, updateCount: 0 };
  }

  componentDidMount() {
    console.log('✓ Component mounted');
  }

  componentDidUpdate() {
    console.log('↻ Component updated');
  }

  componentWillUnmount() {
    console.log('✗ Component will unmount');
  }

  render() {
    return Reacto.h('div', { className: 'p-6 space-y-4' },
      Reacto.h('div', { className: 'p-4 bg-gray-100 dark:bg-gray-800 rounded' },
        Reacto.h('p', { className: 'font-bold' }, 
          'Updates: ' + this.state.updateCount
        ),
        Reacto.h('p', { className: 'text-sm text-gray-600' }, 
          'Check console for lifecycle logs'
        )
      ),
      Reacto.h('button', {
        className: 'px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600',
        onClick: () => this.setState({ 
          updateCount: this.state.updateCount + 1 
        })
      }, 'Trigger Update')
    );
  }
}

Reacto.render(new LifecycleDemo(), document.getElementById('preview'));`
    }
  };

  const [selectedExample, setSelectedExample] = useState<keyof typeof examples>("counter");
  const [code, setCode] = useState(examples.counter.code);
  const [previewKey, setPreviewKey] = useState(0);

  const runCode = () => {
    setPreviewKey(prev => prev + 1);
  };

  const resetCode = () => {
    setCode(examples[selectedExample].code);
    setPreviewKey(prev => prev + 1);
  };

  const handleExampleChange = (key: keyof typeof examples) => {
    setSelectedExample(key);
    setCode(examples[key].code);
    setPreviewKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-playground-title">
            Live Playground
          </h1>
          <p className="text-xl text-muted-foreground">
            Experiment with ReactoJS code in real-time
          </p>
        </div>

        <Tabs value={selectedExample} onValueChange={(v) => handleExampleChange(v as keyof typeof examples)}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <TabsList>
              <TabsTrigger value="counter" data-testid="tab-example-counter">Counter</TabsTrigger>
              <TabsTrigger value="greeting" data-testid="tab-example-greeting">Greeting</TabsTrigger>
              <TabsTrigger value="lifecycle" data-testid="tab-example-lifecycle">Lifecycle</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <Button 
                onClick={runCode} 
                className="gap-2 hover-elevate active-elevate-2"
                data-testid="button-run-code"
              >
                <Play className="h-4 w-4" />
                Run Code
              </Button>
              <Button 
                variant="outline" 
                onClick={resetCode}
                className="gap-2 hover-elevate active-elevate-2"
                data-testid="button-reset-code"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>

          {Object.entries(examples).map(([key, example]) => (
            <TabsContent key={key} value={key} className="space-y-6 mt-6">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-semibold">{example.title}</h2>
                <Badge variant="secondary">Example</Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Code Editor */}
                <Card>
                  <CardContent className="p-0">
                    <div className="bg-muted/30 px-4 py-2 border-b">
                      <span className="text-sm font-medium text-muted-foreground">Code Editor</span>
                    </div>
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full h-[500px] p-4 font-mono text-sm bg-card border-none resize-none focus:outline-none focus:ring-2 focus:ring-primary rounded-b-lg"
                      spellCheck={false}
                      data-testid="textarea-code-editor"
                    />
                  </CardContent>
                </Card>

                {/* Preview */}
                <Card>
                  <CardContent className="p-0">
                    <div className="bg-muted/30 px-4 py-2 border-b">
                      <span className="text-sm font-medium text-muted-foreground">Live Preview</span>
                    </div>
                    <div className="h-[500px] overflow-auto">
                      <PlaygroundPreview key={previewKey} code={code} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Instructions */}
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">How to Use</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Select an example from the tabs above</li>
              <li>• Modify the code in the editor on the left</li>
              <li>• Click "Run Code" to see your changes in the preview</li>
              <li>• Click "Reset" to restore the original example</li>
              <li>• Open your browser console to see lifecycle logs</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PlaygroundPreview({ code }: { code: string }) {
  const [error, setError] = useState<string | null>(null);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  React.useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!iframeDoc) return;

    try {
      setError(null);
      
      // Create a complete HTML document for the iframe
      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <script src="/reacto.js"></script>
            <style>
              body {
                margin: 0;
                padding: 16px;
                font-family: system-ui, -apple-system, sans-serif;
                color: ${document.documentElement.classList.contains('dark') ? '#f9fafb' : '#111827'};
                background: ${document.documentElement.classList.contains('dark') ? '#1e293b' : '#ffffff'};
              }
              button {
                cursor: pointer;
                transition: all 0.2s;
              }
              button:hover {
                opacity: 0.8;
              }
            </style>
          </head>
          <body>
            <div id="preview"></div>
            <script>
              try {
                ${code}
              } catch (err) {
                document.body.innerHTML = '<div style="color: #ef4444; padding: 16px;"><strong>Error:</strong> ' + err.message + '</div>';
              }
            </script>
          </body>
        </html>
      `;

      iframeDoc.open();
      iframeDoc.write(html);
      iframeDoc.close();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  }, [code]);

  return (
    <div className="relative h-full">
      {error ? (
        <div className="p-6 text-destructive" data-testid="text-preview-error">
          <h4 className="font-semibold mb-2">Error:</h4>
          <pre className="text-sm">{error}</pre>
        </div>
      ) : (
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          data-testid="iframe-preview"
          title="Preview"
        />
      )}
    </div>
  );
}
