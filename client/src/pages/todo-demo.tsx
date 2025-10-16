import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, CheckCircle2 } from "lucide-react";
import { CodeBlock } from "@/components/code-block";

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export default function TodoDemo() {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: "1", text: "Learn ReactoJS fundamentals", completed: true },
    { id: "2", text: "Build a simple component", completed: true },
    { id: "3", text: "Understand Virtual DOM", completed: false },
    { id: "4", text: "Master state management", completed: false },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now().toString(),
          text: inputValue,
          completed: false,
        },
      ]);
      setInputValue("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  const reactoImplementation = `class TodoApp extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [],
      inputValue: '',
      filter: 'all'
    };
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

    return Reacto.h('div', { className: 'max-w-2xl mx-auto p-6' },
      Reacto.h('h1', { className: 'text-3xl font-bold mb-6' }, 'Todo App'),
      
      // Input form
      Reacto.h('div', { className: 'flex gap-2 mb-6' },
        Reacto.h('input', {
          type: 'text',
          className: 'flex-1 px-3 py-2 border rounded',
          placeholder: 'Add a new todo...',
          value: this.state.inputValue,
          onInput: (e) => this.setState({ inputValue: e.target.value }),
          onKeyDown: (e) => e.key === 'Enter' && this.addTodo()
        }),
        Reacto.h('button', {
          className: 'px-4 py-2 bg-blue-500 text-white rounded',
          onClick: () => this.addTodo()
        }, 'Add')
      ),

      // Filter buttons
      Reacto.h('div', { className: 'flex gap-2 mb-4' },
        ['all', 'active', 'completed'].map(f =>
          Reacto.h('button', {
            key: f,
            className: \`px-3 py-1 rounded \${
              this.state.filter === f 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200'
            }\`,
            onClick: () => this.setState({ filter: f })
          }, f.charAt(0).toUpperCase() + f.slice(1))
        )
      ),

      // Todo list
      Reacto.h('div', { className: 'space-y-2' },
        ...filteredTodos.map(todo =>
          Reacto.h('div', {
            key: todo.id,
            className: 'flex items-center gap-3 p-3 bg-white rounded border'
          },
            Reacto.h('input', {
              type: 'checkbox',
              checked: todo.completed,
              onChange: () => this.toggleTodo(todo.id)
            }),
            Reacto.h('span', {
              className: todo.completed ? 'line-through text-gray-500' : ''
            }, todo.text),
            Reacto.h('button', {
              className: 'ml-auto text-red-500',
              onClick: () => this.deleteTodo(todo.id)
            }, '🗑️')
          )
        )
      ),

      // Stats
      Reacto.h('div', { className: 'mt-4 text-sm text-gray-600' },
        \`\${activeCount} active, \${this.state.todos.length} total\`
      )
    );
  }
}

Reacto.render(new TodoApp(), '#app');`;

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-demo-title">
              Todo Application Demo
            </h1>
            <Badge variant="secondary">ReactoJS Demo</Badge>
          </div>
          <p className="text-xl text-muted-foreground">
            A complete task management application showcasing state management, event handling, and component lifecycle
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Live Demo */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Live Demo</h2>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    My Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Add Todo */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a new todo..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addTodo()}
                      data-testid="input-todo"
                    />
                    <Button onClick={addTodo} className="gap-2 hover-elevate active-elevate-2" data-testid="button-add-todo">
                      <Plus className="h-4 w-4" />
                      Add
                    </Button>
                  </div>

                  {/* Filters */}
                  <div className="flex gap-2">
                    <Button
                      variant={filter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("all")}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-filter-all"
                    >
                      All ({todos.length})
                    </Button>
                    <Button
                      variant={filter === "active" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("active")}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-filter-active"
                    >
                      Active ({activeCount})
                    </Button>
                    <Button
                      variant={filter === "completed" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("completed")}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-filter-completed"
                    >
                      Completed ({completedCount})
                    </Button>
                  </div>

                  {/* Todo List */}
                  <div className="space-y-2">
                    {filteredTodos.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground" data-testid="text-no-todos">
                        No todos to display
                      </div>
                    ) : (
                      filteredTodos.map((todo) => (
                        <div
                          key={todo.id}
                          className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover-elevate transition-all group"
                          data-testid={`todo-item-${todo.id}`}
                        >
                          <Checkbox
                            checked={todo.completed}
                            onCheckedChange={() => toggleTodo(todo.id)}
                            data-testid={`checkbox-todo-${todo.id}`}
                          />
                          <span
                            className={`flex-1 ${
                              todo.completed
                                ? "line-through text-muted-foreground"
                                : ""
                            }`}
                            data-testid={`text-todo-${todo.id}`}
                          >
                            {todo.text}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteTodo(todo.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity hover-elevate active-elevate-2"
                            data-testid={`button-delete-${todo.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                    <span data-testid="text-active-count">{activeCount} active</span>
                    <span data-testid="text-total-count">{todos.length} total</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* ReactoJS Implementation */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">ReactoJS Implementation</h2>
              <CodeBlock code={reactoImplementation} />
            </div>

            {/* Features Showcase */}
            <Card>
              <CardHeader>
                <CardTitle>Features Demonstrated</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">State Management</h4>
                  <p className="text-sm text-muted-foreground">
                    Manages todos array, input value, and filter state with automatic re-rendering on updates
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Event Handling</h4>
                  <p className="text-sm text-muted-foreground">
                    onClick, onInput, and onKeyDown events for interactive user experience
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Conditional Rendering</h4>
                  <p className="text-sm text-muted-foreground">
                    Filters todos based on completion status and displays appropriate UI
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Dynamic Lists</h4>
                  <p className="text-sm text-muted-foreground">
                    Efficiently renders and updates list of todos using Virtual DOM diffing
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
