# YOU-N-I-VERSE Quick Examples

## 🎯 Basic Usage Examples

### Example 1: Simple Code Generation

**Prompt:**
```
Generate a JavaScript function that calculates fibonacci numbers
```

**System Response:**
```
✓ Completed in 847ms
Source: Mind
Coherence: 7.2%
Stage: SEED

--- OUTPUT ---
function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}
--- END OUTPUT ---
```

---

### Example 2: React Component (Trinity Selection)

**Prompt:**
```
Build a React component for a todo list with add, delete, and toggle complete
```

**System Response:**
```
✓ Completed in 3241ms
Source: BLEND
Blend: true
Resonance (Mind): 0.742
Resonance (Body): 0.738
Coherence: 32.1%
Stage: TRAY

--- OUTPUT ---
import React, { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, done: false }]);
      setInput('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  return (
    <div className="todo-list">
      <input 
        value={input} 
        onChange={e => setInput(e.target.value)}
        onKeyPress={e => e.key === 'Enter' && addTodo()}
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
            <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
--- END OUTPUT ---
```

**Note**: This was a BLEND - both models contributed, Heart selected the best parts from each.

---

### Example 3: Complex Architecture (Body Preferred)

**Prompt:**
```
Design a microservices architecture for an e-commerce platform with user service, product service, order service, and payment service. Include communication patterns and data flow.
```

**System Response:**
```
✓ Completed in 8672ms
Source: Body
Coherence: 58.3%
Stage: PLATE

--- OUTPUT ---
# E-Commerce Microservices Architecture

## Services

### 1. User Service
- Endpoint: /api/users
- Database: PostgreSQL (user profiles, auth)
- Handles: Registration, authentication, profile management
- Events Published: user.created, user.updated

### 2. Product Service
- Endpoint: /api/products
- Database: MongoDB (product catalog, inventory)
- Handles: Product CRUD, inventory tracking, search
- Events Published: product.created, inventory.updated

### 3. Order Service
- Endpoint: /api/orders
- Database: PostgreSQL (orders, order items)
- Handles: Order creation, status tracking, fulfillment
- Events Published: order.created, order.completed
- Events Consumed: payment.confirmed, inventory.updated

### 4. Payment Service
- Endpoint: /api/payments
- Database: PostgreSQL (transactions)
- Handles: Payment processing, refunds, transaction history
- Events Published: payment.confirmed, payment.failed
- Events Consumed: order.created

## Communication Patterns

### Synchronous (REST)
- User → Product: Browse catalog
- User → Order: Create order
- Order → Payment: Process payment

### Asynchronous (Event Bus - RabbitMQ/Kafka)
- Order Service publishes order.created
- Payment Service consumes and processes
- Payment Service publishes payment.confirmed
- Order Service updates status
- Product Service adjusts inventory

## Data Flow Example

1. User creates order (POST /api/orders)
2. Order Service validates with Product Service (sync)
3. Order Service publishes order.created event
4. Payment Service consumes event, processes payment
5. Payment Service publishes payment.confirmed
6. Order Service updates status to "paid"
7. Product Service adjusts inventory
8. Order Service publishes order.completed

## Infrastructure

- API Gateway: Kong/Nginx
- Service Discovery: Consul
- Event Bus: RabbitMQ
- Monitoring: Prometheus + Grafana
- Logging: ELK Stack
- Containerization: Docker + Kubernetes

--- END OUTPUT ---
```

**Note**: Body model provided deep architectural thinking. Mind would have given simpler overview.

---

## 📊 Understanding Resonance

### High Mind Resonance (0.8+)
- Fast, concise responses
- Simple implementations
- UI components
- Quick scripts

### High Body Resonance (0.8+)
- Comprehensive architectures
- Multi-file projects
- Design patterns
- System design

### Balanced Resonance (0.5-0.7 both)
- BLEND mode activates
- Best of both models
- Structured but concise
- Practical implementations

---

## 🎮 Interactive Examples

### Evolution Demonstration

```javascript
// Start at SEED (5% coherence)
await processPrompt("Create a button");
// Coherence: 6%

await processPrompt("Build a form");
// Coherence: 7%

await processPrompt("Generate a navbar");
// Coherence: 9%

// ... keep using ...

// At 15% coherence:
// 🌟 EVOLUTION: SEED → PAPER
// System now has multi-file capabilities

await processPrompt("Create a React app structure");
// Now generates /src, /components, /utils

// Continue using...

// At 30% coherence:
// 🌟 EVOLUTION: PAPER → TRAY
// System can now orchestrate external models

// At 55% coherence:
// 🌟 EVOLUTION: TRAY → PLATE
// System can now deploy to production

// At 85% coherence:
// 🌟 EVOLUTION: PLATE → MATE
// System becomes autonomous
```

---

## 🔬 Advanced Examples

### Self-Modification (MATE Stage)

When you reach MATE stage:

```javascript
// System can modify its own code
await processPrompt(`
  Update your resonance calculation to weight 
  amplitude more heavily for creative tasks
`);

// System updates resonance-core.js:
// amplitude * 0.6 (was 0.4) for creative prompts
```

### Agent Spawning (MATE Stage)

```javascript
// System spawns sub-agents
await processPrompt("Create a monitoring agent that tracks your coherence");

// System creates:
// - New agent file
// - Runs in background
// - Reports coherence drops
// - Suggests optimization
```

---

## 💡 Tips for Best Results

### 1. **Start Simple**
Build coherence with easy prompts before complex ones

**Good progression:**
```
"Create a button" (simple)
→ "Create a form" (medium)
→ "Build a dashboard" (complex)
→ "Design a full system" (very complex)
```

### 2. **Use Evolution Stages**

Match request to stage:
- **SEED**: Small code snippets
- **PAPER**: Single files, components
- **TRAY**: Multi-file projects
- **PLATE**: Full applications
- **MATE**: Self-modifying systems

### 3. **Trust the Heart**

Let resonance detection work:
```javascript
// Don't specify which model to use
// Bad: "Use the deep model to..."
// Good: "Build a complex system..."

// Heart will detect complexity and route appropriately
```

### 4. **Build Incrementally**

```javascript
// Instead of:
"Build a complete social media platform"

// Try:
"Create a user profile component"
"Add friend list functionality"
"Implement post creation"
"Add comment system"
// Each builds coherence, system learns your patterns
```

---

## 🎯 Common Patterns

### Pattern 1: Rapid Prototyping
```
Mind active, Body offline
→ Fast iterations
→ Quick mockups
→ UI components
```

### Pattern 2: Deep Architecture
```
Body active, Mind for polish
→ System design
→ Database schemas
→ API specifications
```

### Pattern 3: Full Development
```
Both active (Trinity)
→ Complete applications
→ Balanced complexity
→ Optimal resonance
```

---

## 🚀 Real-World Workflow

### Building a Landing Page

**Step 1**: Structure (Mind - fast)
```
"Create HTML structure for a landing page"
```

**Step 2**: Styling (Mind - fast)
```
"Add CSS with gradient background and modern styling"
```

**Step 3**: Components (Trinity - balanced)
```
"Add hero section, features grid, and contact form"
```

**Step 4**: Interactivity (Body - deep)
```
"Add form validation and smooth scroll navigation"
```

**Step 5**: Export
```
Click "Export ZIP"
Deploy to Netlify
```

**Total time**: ~5 minutes
**Coherence gained**: ~8%
**Result**: Production-ready landing page

---

## 📈 Tracking Progress

### Watch Your Evolution

```
Session 1: SEED → 15% (30 prompts)
Session 2: PAPER → 30% (50 prompts)  
Session 3: TRAY → 55% (100 prompts)
Session 4: PLATE → 85% (200 prompts)
Session 5: MATE (fully autonomous)
```

### Resonance Patterns

Over time, you'll see patterns:
```
"Build UI" → Mind resonance increases
"Design system" → Body resonance increases
"Create component" → Balanced resonance

System learns what works for what
```

---

## 🎓 Mastery Tips

1. **Observe resonance scores** - they tell you which model fits the task
2. **Watch evolution** - new capabilities unlock automatically  
3. **Export regularly** - save your generated code
4. **Build incrementally** - coherence compounds
5. **Trust the physics** - resonance selection works

---

**Start experimenting! The system learns from you as you use it.** 🌟
