import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Documentation() {
  const componentExample = `class Counter extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    console.log('Component mounted!');
  }

  componentDidUpdate() {
    console.log('Component updated!');
  }

  componentWillUnmount() {
    console.log('Component will unmount!');
  }

  render() {
    return Reacto.h('div', { className: 'counter' },
      Reacto.h('h2', {}, \`Count: \${this.state.count}\`),
      Reacto.h('button', {
        onClick: () => this.setState({ 
          count: this.state.count + 1 
        })
      }, 'Increment')
    );
  }
}`;

  const virtualDomExample = `// Virtual DOM creation with h() function
const vdom = Reacto.h('div', { className: 'app' },
  Reacto.h('h1', {}, 'Hello ReactoJS'),
  Reacto.h('p', {}, 'Virtual DOM in action!')
);

// Render to real DOM
Reacto.render(vdom, '#app');`;

  const stateExample = `class TodoList extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [],
      inputValue: ''
    };
  }

  addTodo() {
    const { inputValue, todos } = this.state;
    if (inputValue.trim()) {
      this.setState({
        todos: [...todos, { id: Date.now(), text: inputValue }],
        inputValue: ''
      });
    }
  }

  render() {
    return Reacto.h('div', {},
      Reacto.h('input', {
        value: this.state.inputValue,
        onInput: (e) => this.setState({ inputValue: e.target.value })
      }),
      Reacto.h('button', {
        onClick: () => this.addTodo()
      }, 'Add'),
      ...this.state.todos.map(todo =>
        Reacto.h('div', { key: todo.id }, todo.text)
      )
    );
  }
}`;

  const eventsExample = `// Event handling in ReactoJS
const button = Reacto.h('button', {
  onClick: (e) => {
    console.log('Button clicked!', e);
  },
  onMouseEnter: (e) => {
    e.target.style.backgroundColor = '#blue';
  },
  onMouseLeave: (e) => {
    e.target.style.backgroundColor = '';
  }
}, 'Hover and Click Me');`;

  const lifecycleExample = `class LifecycleDemo extends Reacto.Component {
  // Called before component is mounted
  componentWillMount() {
    console.log('1. Will Mount - Component is about to be added');
  }

  // Called after component is mounted to DOM
  componentDidMount() {
    console.log('2. Did Mount - Component is now in the DOM');
    // Perfect for API calls, subscriptions
  }

  // Called before component updates
  componentWillUpdate() {
    console.log('3. Will Update - Component is about to update');
  }

  // Called after component updates
  componentDidUpdate() {
    console.log('4. Did Update - Component has been updated');
  }

  // Called before component is removed
  componentWillUnmount() {
    console.log('5. Will Unmount - Component is about to be removed');
    // Clean up subscriptions, timers, etc.
  }

  render() {
    return Reacto.h('div', {}, 'Lifecycle Demo');
  }
}`;

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-docs-title">
            Documentation
          </h1>
          <p className="text-xl text-muted-foreground">
            Complete guide to building applications with ReactoJS
          </p>
        </div>

        {/* Architecture Overview */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold" data-testid="text-architecture-title">
              Architecture Overview
            </h2>
            <p className="text-muted-foreground">
              ReactoJS implements a simplified version of React's core concepts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover-elevate transition-all">
              <CardHeader>
                <CardTitle>Virtual DOM</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  A lightweight JavaScript representation of the actual DOM. Changes are first applied to the virtual DOM, 
                  then efficiently synced to the real DOM using a diffing algorithm.
                </p>
                <Badge variant="secondary">Core Concept</Badge>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardHeader>
                <CardTitle>Component System</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Encapsulate UI logic into reusable components with their own state, props, and lifecycle methods. 
                  Build complex UIs by composing simple components.
                </p>
                <Badge variant="secondary">Core Concept</Badge>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardHeader>
                <CardTitle>State Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Reactive state updates that automatically trigger re-renders. When state changes via setState(), 
                  ReactoJS efficiently updates only the changed parts of the DOM.
                </p>
                <Badge variant="secondary">Core Concept</Badge>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardHeader>
                <CardTitle>Event System</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Declarative event handling with automatic binding. Events are attached directly to elements 
                  during virtual DOM creation for optimal performance.
                </p>
                <Badge variant="secondary">Core Concept</Badge>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* API Reference */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold" data-testid="text-api-title">
              API Reference
            </h2>
            <p className="text-muted-foreground">
              Core APIs and methods available in ReactoJS
            </p>
          </div>

          <Tabs defaultValue="component" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              <TabsTrigger value="component" data-testid="tab-component">Component</TabsTrigger>
              <TabsTrigger value="vdom" data-testid="tab-vdom">Virtual DOM</TabsTrigger>
              <TabsTrigger value="state" data-testid="tab-state">State</TabsTrigger>
              <TabsTrigger value="events" data-testid="tab-events">Events</TabsTrigger>
              <TabsTrigger value="lifecycle" data-testid="tab-lifecycle">Lifecycle</TabsTrigger>
            </TabsList>

            <TabsContent value="component" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-mono text-lg">Reacto.Component</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Base class for creating class-based components with state and lifecycle methods.
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Properties</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">this.props</code>
                        <span className="text-muted-foreground">- Component properties passed from parent</span>
                      </li>
                      <li className="flex gap-2">
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">this.state</code>
                        <span className="text-muted-foreground">- Component internal state object</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Methods</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">setState(newState)</code>
                        <span className="text-muted-foreground">- Update state and trigger re-render</span>
                      </li>
                      <li className="flex gap-2">
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">render()</code>
                        <span className="text-muted-foreground">- Return virtual DOM to be rendered</span>
                      </li>
                    </ul>
                  </div>

                  <CodeBlock code={componentExample} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vdom" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-mono text-lg">Reacto.h(type, props, ...children)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Create virtual DOM nodes. This is the core function for building UI trees.
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Parameters</h4>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">type</code>
                        <span className="text-muted-foreground"> - HTML tag name (string)</span>
                      </li>
                      <li>
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">props</code>
                        <span className="text-muted-foreground"> - Element properties and attributes (object)</span>
                      </li>
                      <li>
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">children</code>
                        <span className="text-muted-foreground"> - Child elements (variadic)</span>
                      </li>
                    </ul>
                  </div>

                  <CodeBlock code={virtualDomExample} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="state" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-mono text-lg">setState(newState | updater)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Update component state and trigger a re-render. Accepts an object or updater function.
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Usage Patterns</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <Badge variant="outline">Object</Badge>
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded flex-1">
                          setState({`{ key: value }`})
                        </code>
                      </li>
                      <li className="flex gap-2">
                        <Badge variant="outline">Function</Badge>
                        <code className="text-primary bg-primary/10 px-2 py-0.5 rounded flex-1">
                          setState(prevState ={'>'} ({`{ ...prevState, key: value }`}))
                        </code>
                      </li>
                    </ul>
                  </div>

                  <CodeBlock code={stateExample} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-mono text-lg">Event Handlers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Attach event listeners using on-prefixed props. Events are automatically bound and cleaned up.
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Supported Events</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {['onClick', 'onChange', 'onInput', 'onSubmit', 'onMouseEnter', 'onMouseLeave', 'onFocus', 'onBlur', 'onKeyDown'].map(event => (
                        <Badge key={event} variant="secondary" className="justify-center">
                          {event}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <CodeBlock code={eventsExample} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="lifecycle" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-mono text-lg">Lifecycle Methods</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Hook into component lifecycle phases for initialization, updates, and cleanup.
                  </p>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                      <h4 className="font-semibold text-sm">Mounting Phase</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">componentWillMount()</Badge>
                          <span className="text-muted-foreground">Before DOM insertion</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">componentDidMount()</Badge>
                          <span className="text-muted-foreground">After DOM insertion</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                      <h4 className="font-semibold text-sm">Updating Phase</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">componentWillUpdate()</Badge>
                          <span className="text-muted-foreground">Before re-render</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">componentDidUpdate()</Badge>
                          <span className="text-muted-foreground">After re-render</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                      <h4 className="font-semibold text-sm">Unmounting Phase</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">componentWillUnmount()</Badge>
                          <span className="text-muted-foreground">Before DOM removal</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CodeBlock code={lifecycleExample} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Backend API Reference */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Backend API Reference</h2>
            <p className="text-muted-foreground">
              Available endpoints for the demo applications
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-mono text-lg">GET /api/weather</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Fetch current weather conditions and 5-day forecast for a given city.
              </p>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Query Parameters</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <code className="text-primary bg-primary/10 px-2 py-0.5 rounded">city</code>
                    <span className="text-muted-foreground">- City name (required)</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Response</h4>
                <CodeBlock code={`{
  "city": "San Francisco",
  "temperature": 68,
  "condition": "Sunny",
  "humidity": 65,
  "windSpeed": 12,
  "forecast": [
    {
      "day": "Mon",
      "high": 72,
      "low": 58,
      "condition": "Partly Cloudy"
    },
    // ... 4 more days
  ]
}`} language="json" />
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Example Usage in ReactoJS</h4>
                <CodeBlock code={`class WeatherApp extends Reacto.Component {
  async componentDidMount() {
    const response = await fetch('/api/weather?city=London');
    const data = await response.json();
    this.setState({ weather: data });
  }
}`} />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Best Practices */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Best Practices</h2>
          </div>

          <div className="space-y-4">
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="text-lg">Keep Components Small</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Break down complex UIs into smaller, reusable components. Each component should have a single responsibility.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-success">
              <CardHeader>
                <CardTitle className="text-lg">Minimize State</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Only store data that changes over time in state. Derive computed values in the render method instead of storing them in state.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-chart-3">
              <CardHeader>
                <CardTitle className="text-lg">Use Lifecycle Methods Wisely</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  componentDidMount is perfect for API calls and subscriptions. Always clean up in componentWillUnmount to prevent memory leaks.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
