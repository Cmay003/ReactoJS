/**
 * ReactoJS - A Lightweight Educational JavaScript UI Library
 * Learn how modern frameworks work under the hood
 * 
 * Core Features:
 * - Virtual DOM with efficient diffing
 * - Component-based architecture
 * - State management with reactive updates
 * - Event handling system
 * - Lifecycle methods (mount, update, unmount)
 */

(function(global) {
  'use strict';

  // Virtual DOM Node
  function h(type, props, ...children) {
    return {
      type,
      props: props || {},
      children: children.flat()
    };
  }

  // Create DOM element from virtual node
  function createElement(vnode) {
    if (typeof vnode === 'string' || typeof vnode === 'number') {
      return document.createTextNode(vnode);
    }

    if (!vnode || !vnode.type) {
      return document.createTextNode('');
    }

    const element = document.createElement(vnode.type);

    // Set properties
    Object.keys(vnode.props || {}).forEach(key => {
      if (key.startsWith('on')) {
        const eventName = key.substring(2).toLowerCase();
        element.addEventListener(eventName, vnode.props[key]);
      } else if (key === 'className') {
        element.className = vnode.props[key];
      } else if (key === 'style' && typeof vnode.props[key] === 'object') {
        Object.assign(element.style, vnode.props[key]);
      } else if (key !== 'children') {
        element.setAttribute(key, vnode.props[key]);
      }
    });

    // Append children
    (vnode.children || []).forEach(child => {
      element.appendChild(createElement(child));
    });

    return element;
  }

  // Diff and patch algorithm
  function updateElement(parent, newNode, oldNode, index = 0) {
    if (!oldNode) {
      parent.appendChild(createElement(newNode));
      return;
    }

    const element = parent.childNodes[index];

    if (!newNode) {
      parent.removeChild(element);
      return;
    }

    if (hasChanged(newNode, oldNode)) {
      parent.replaceChild(createElement(newNode), element);
      return;
    }

    if (newNode.type) {
      updateProps(element, newNode.props, oldNode.props);

      const newLength = newNode.children.length;
      const oldLength = oldNode.children.length;

      for (let i = 0; i < newLength || i < oldLength; i++) {
        updateElement(
          element,
          newNode.children[i],
          oldNode.children[i],
          i
        );
      }
    }
  }

  function hasChanged(node1, node2) {
    return typeof node1 !== typeof node2 ||
           (typeof node1 === 'string' && node1 !== node2) ||
           node1.type !== node2.type;
  }

  function updateProps(element, newProps = {}, oldProps = {}) {
    // Remove old props
    Object.keys(oldProps).forEach(key => {
      if (!(key in newProps)) {
        if (key.startsWith('on')) {
          const eventName = key.substring(2).toLowerCase();
          element.removeEventListener(eventName, oldProps[key]);
        } else if (key === 'className') {
          element.className = '';
        } else if (key !== 'children') {
          element.removeAttribute(key);
        }
      }
    });

    // Set new props
    Object.keys(newProps).forEach(key => {
      if (oldProps[key] !== newProps[key]) {
        if (key.startsWith('on')) {
          const eventName = key.substring(2).toLowerCase();
          if (oldProps[key]) {
            element.removeEventListener(eventName, oldProps[key]);
          }
          element.addEventListener(eventName, newProps[key]);
        } else if (key === 'className') {
          element.className = newProps[key];
        } else if (key === 'style' && typeof newProps[key] === 'object') {
          Object.assign(element.style, newProps[key]);
        } else if (key !== 'children') {
          element.setAttribute(key, newProps[key]);
        }
      }
    });
  }

  // Component base class
  class Component {
    constructor(props = {}) {
      this.props = props;
      this.state = {};
      this._vdom = null;
      this._element = null;
      this._isMounted = false;
    }

    setState(newState) {
      if (typeof newState === 'function') {
        newState = newState(this.state);
      }

      this.state = { ...this.state, ...newState };

      if (this._isMounted) {
        this._update();
      }
    }

    _mount(container) {
      this.componentWillMount && this.componentWillMount();
      
      this._vdom = this.render();
      this._element = createElement(this._vdom);
      container.appendChild(this._element);
      
      this._isMounted = true;
      this.componentDidMount && this.componentDidMount();
    }

    _update() {
      this.componentWillUpdate && this.componentWillUpdate();
      
      const newVdom = this.render();
      const parent = this._element.parentNode;
      const index = Array.from(parent.childNodes).indexOf(this._element);
      
      updateElement(parent, newVdom, this._vdom, index);
      
      this._vdom = newVdom;
      this.componentDidUpdate && this.componentDidUpdate();
    }

    _unmount() {
      this.componentWillUnmount && this.componentWillUnmount();
      
      if (this._element && this._element.parentNode) {
        this._element.parentNode.removeChild(this._element);
      }
      
      this._isMounted = false;
    }

    render() {
      return h('div', {}, 'Override render method');
    }
  }

  // Render function
  function render(component, container) {
    if (typeof container === 'string') {
      container = document.querySelector(container);
    }

    if (component instanceof Component) {
      component._mount(container);
    } else if (typeof component === 'function') {
      const vdom = component();
      const element = createElement(vdom);
      container.innerHTML = '';
      container.appendChild(element);
    } else {
      const element = createElement(component);
      container.innerHTML = '';
      container.appendChild(element);
    }

    return component;
  }

  // Template literal helper for JSX-like syntax
  function html(strings, ...values) {
    let result = '';
    strings.forEach((string, i) => {
      result += string + (values[i] || '');
    });
    return result;
  }

  // State hook for functional components
  let currentComponent = null;
  let currentHookIndex = 0;
  const componentHooks = new WeakMap();

  function useState(initialValue) {
    if (!currentComponent) {
      throw new Error('useState can only be called inside a functional component');
    }

    if (!componentHooks.has(currentComponent)) {
      componentHooks.set(currentComponent, []);
    }

    const hooks = componentHooks.get(currentComponent);
    const hookIndex = currentHookIndex++;

    if (hooks.length === hookIndex) {
      hooks.push({
        state: typeof initialValue === 'function' ? initialValue() : initialValue
      });
    }

    const hook = hooks[hookIndex];

    const setState = (newValue) => {
      const nextState = typeof newValue === 'function' ? newValue(hook.state) : newValue;
      
      if (nextState !== hook.state) {
        hook.state = nextState;
        // Trigger re-render (simplified)
        if (currentComponent._update) {
          currentComponent._update();
        }
      }
    };

    return [hook.state, setState];
  }

  // Effect hook for side effects
  function useEffect(callback, dependencies) {
    if (!currentComponent) {
      throw new Error('useEffect can only be called inside a functional component');
    }

    if (!componentHooks.has(currentComponent)) {
      componentHooks.set(currentComponent, []);
    }

    const hooks = componentHooks.get(currentComponent);
    const hookIndex = currentHookIndex++;

    const hasNoDeps = !dependencies;
    const prevDeps = hooks[hookIndex] ? hooks[hookIndex].deps : undefined;
    const hasChangedDeps = prevDeps ? !dependencies.every((dep, i) => dep === prevDeps[i]) : true;

    if (hasNoDeps || hasChangedDeps) {
      if (hooks[hookIndex] && hooks[hookIndex].cleanup) {
        hooks[hookIndex].cleanup();
      }

      const cleanup = callback();
      hooks[hookIndex] = { deps: dependencies, cleanup };
    }
  }

  // Export public API
  const Reacto = {
    h,
    Component,
    render,
    createElement,
    html,
    useState,
    useEffect,
    version: '1.0.0'
  };

  // Export for different module systems
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Reacto;
  } else if (typeof define === 'function' && define.amd) {
    define(function() { return Reacto; });
  } else {
    global.Reacto = Reacto;
  }

})(typeof window !== 'undefined' ? window : global);
