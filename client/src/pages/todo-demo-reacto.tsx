import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";

export default function TodoDemoReacto() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const Reacto = (window as any).Reacto;
    if (!Reacto) {
      console.error("ReactoJS not loaded");
      return;
    }

    // TodoApp built with ReactoJS
    class TodoApp extends Reacto.Component {
      constructor(props: any) {
        super(props);
        this.state = {
          todos: [
            { id: "1", text: "Learn ReactoJS fundamentals", completed: true },
            { id: "2", text: "Build a simple component", completed: true },
            { id: "3", text: "Understand Virtual DOM", completed: false },
            { id: "4", text: "Master state management", completed: false },
          ],
          inputValue: '',
          filter: 'all'
        };
      }

      componentDidMount() {
        console.log("TodoApp mounted with ReactoJS!");
      }

      componentDidUpdate() {
        console.log("TodoApp updated - Virtual DOM diffing in action!");
      }

      addTodo() {
        if (this.state.inputValue.trim()) {
          this.setState({
            todos: [...this.state.todos, {
              id: Date.now().toString(),
              text: this.state.inputValue,
              completed: false
            }],
            inputValue: ''
          });
        }
      }

      toggleTodo(id: string) {
        this.setState({
          todos: this.state.todos.map((todo: any) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          )
        });
      }

      deleteTodo(id: string) {
        this.setState({
          todos: this.state.todos.filter((todo: any) => todo.id !== id)
        });
      }

      getFilteredTodos() {
        const { todos, filter } = this.state;
        if (filter === 'active') return todos.filter((t: any) => !t.completed);
        if (filter === 'completed') return todos.filter((t: any) => t.completed);
        return todos;
      }

      render() {
        const filteredTodos = this.getFilteredTodos();
        const activeCount = this.state.todos.filter((t: any) => !t.completed).length;
        const isDark = document.documentElement.classList.contains('dark');

        return Reacto.h('div', { 
          className: `p-6 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-white'} border ${isDark ? 'border-slate-700' : 'border-gray-200'}`,
          style: { minHeight: '500px' }
        },
          Reacto.h('h2', { 
            className: `text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}` 
          }, 'My Tasks'),
          
          // Input form
          Reacto.h('div', { className: 'flex gap-2 mb-6' },
            Reacto.h('input', {
              type: 'text',
              className: `flex-1 px-3 py-2 border rounded ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300'}`,
              placeholder: 'Add a new todo...',
              value: this.state.inputValue,
              onInput: (e: any) => this.setState({ inputValue: e.target.value }),
              onKeyDown: (e: any) => e.key === 'Enter' && this.addTodo()
            }),
            Reacto.h('button', {
              className: 'px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors',
              onClick: () => this.addTodo()
            }, '+ Add')
          ),

          // Filter buttons
          Reacto.h('div', { className: 'flex gap-2 mb-4' },
            ['all', 'active', 'completed'].map((f: string) =>
              Reacto.h('button', {
                key: f,
                className: `px-3 py-1 rounded transition-colors ${
                  this.state.filter === f 
                    ? 'bg-blue-500 text-white' 
                    : isDark ? 'bg-slate-700 text-gray-300 hover:bg-slate-600' : 'bg-gray-200 hover:bg-gray-300'
                }`,
                onClick: () => this.setState({ filter: f })
              }, f.charAt(0).toUpperCase() + f.slice(1))
            )
          ),

          // Todo list
          Reacto.h('div', { className: 'space-y-2 mb-4' },
            filteredTodos.length === 0 
              ? Reacto.h('div', { 
                  className: `text-center py-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}` 
                }, 'No todos to display')
              : filteredTodos.map((todo: any) =>
                  Reacto.h('div', {
                    key: todo.id,
                    className: `flex items-center gap-3 p-3 rounded transition-colors ${
                      isDark ? 'bg-slate-700/50 hover:bg-slate-700' : 'bg-gray-50 hover:bg-gray-100'
                    }`
                  },
                    Reacto.h('input', {
                      type: 'checkbox',
                      checked: todo.completed,
                      onChange: () => this.toggleTodo(todo.id),
                      className: 'w-4 h-4 cursor-pointer'
                    }),
                    Reacto.h('span', {
                      className: `flex-1 ${todo.completed ? `line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}` : isDark ? 'text-white' : 'text-gray-900'}`
                    }, todo.text),
                    Reacto.h('button', {
                      className: `text-red-500 hover:text-red-600 transition-colors px-2`,
                      onClick: () => this.deleteTodo(todo.id)
                    }, '🗑️')
                  )
                )
          ),

          // Stats
          Reacto.h('div', { 
            className: `flex items-center justify-between text-sm pt-2 border-t ${isDark ? 'text-gray-400 border-slate-700' : 'text-gray-600 border-gray-200'}` 
          },
            Reacto.h('span', {}, `${activeCount} active`),
            Reacto.h('span', {}, `${this.state.todos.length} total`)
          )
        );
      }
    }

    // Render the TodoApp using ReactoJS
    const app = new TodoApp({});
    Reacto.render(app, containerRef.current);

    // Cleanup - unmount the Reacto component when React unmounts
    return () => {
      if (app && typeof app._unmount === 'function') {
        console.log("Unmounting ReactoJS TodoApp - lifecycle cleanup complete!");
        app._unmount();
      }
    };
  }, []);

  const reactoImplementation = `class TodoApp extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [],
      inputValue: '',
      filter: 'all'
    };
  }

  componentDidMount() {
    console.log('TodoApp mounted!');
  }

  componentDidUpdate() {
    console.log('Virtual DOM diffing in action!');
  }

  addTodo() {
    if (this.state.inputValue.trim()) {
      this.setState({
        todos: [...this.state.todos, {
          id: Date.now().toString(),
          text: this.state.inputValue,
          completed: false
        }],
        inputValue: ''
      });
    }
  }

  toggleTodo(id) {
    this.setState({
      todos: this.state.todos.map(todo =>
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    });
  }

  deleteTodo(id) {
    this.setState({
      todos: this.state.todos.filter(todo => todo.id !== id)
    });
  }

  getFilteredTodos() {
    const { todos, filter } = this.state;
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }

  render() {
    const filteredTodos = this.getFilteredTodos();
    const activeCount = this.state.todos.filter(t => !t.completed).length;

    return Reacto.h('div', { className: 'p-6' },
      Reacto.h('h2', {}, 'My Tasks'),
      
      // Input form
      Reacto.h('div', { className: 'flex gap-2 mb-6' },
        Reacto.h('input', {
          type: 'text',
          placeholder: 'Add a new todo...',
          value: this.state.inputValue,
          onInput: (e) => this.setState({ inputValue: e.target.value }),
          onKeyDown: (e) => e.key === 'Enter' && this.addTodo()
        }),
        Reacto.h('button', {
          onClick: () => this.addTodo()
        }, 'Add')
      ),

      // Filter buttons
      Reacto.h('div', { className: 'flex gap-2 mb-4' },
        ['all', 'active', 'completed'].map(f =>
          Reacto.h('button', {
            key: f,
            className: this.state.filter === f ? 'active' : '',
            onClick: () => this.setState({ filter: f })
          }, f.charAt(0).toUpperCase() + f.slice(1))
        )
      ),

      // Todo list
      Reacto.h('div', {},
        ...filteredTodos.map(todo =>
          Reacto.h('div', { key: todo.id },
            Reacto.h('input', {
              type: 'checkbox',
              checked: todo.completed,
              onChange: () => this.toggleTodo(todo.id)
            }),
            Reacto.h('span', {
              className: todo.completed ? 'line-through' : ''
            }, todo.text),
            Reacto.h('button', {
              onClick: () => this.deleteTodo(todo.id)
            }, 'Delete')
          )
        )
      ),

      // Stats
      Reacto.h('div', {},
        \`\${activeCount} active, \${this.state.todos.length} total\`
      )
    );
  }
}

// Render using ReactoJS
Reacto.render(new TodoApp(), '#app');`;

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-demo-title">
              Todo Application Demo
            </h1>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              Built with ReactoJS
            </Badge>
          </div>
          <p className="text-xl text-muted-foreground">
            A complete task management app built entirely with ReactoJS - showcasing state management, event handling, and component lifecycle
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Live ReactoJS Demo */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Live ReactoJS Demo</h2>
              <div ref={containerRef} data-testid="reacto-todo-container" />
              <p className="mt-4 text-sm text-muted-foreground">
                👆 This todo app is rendered with ReactoJS, not React! Open your console to see lifecycle logs.
              </p>
            </div>
          </div>

          {/* ReactoJS Implementation */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">ReactoJS Source Code</h2>
              <CodeBlock code={reactoImplementation} />
            </div>

            {/* Features Showcase */}
            <Card>
              <CardHeader>
                <CardTitle>ReactoJS Features Demonstrated</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Virtual DOM Diffing</h4>
                  <p className="text-sm text-muted-foreground">
                    Efficient updates using virtual DOM - only changed elements are re-rendered
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ State Management</h4>
                  <p className="text-sm text-muted-foreground">
                    Reactive state with setState() triggers automatic re-renders
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Event Handling</h4>
                  <p className="text-sm text-muted-foreground">
                    onClick, onInput, onKeyDown events with automatic binding
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Lifecycle Methods</h4>
                  <p className="text-sm text-muted-foreground">
                    componentDidMount and componentDidUpdate hooks (check console!)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
