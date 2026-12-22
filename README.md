# Dev Stack Builder

Explore 12 web technologies and assemble a stack for a project.

## Run locally

Use Node.js 22.12+ and npm. From the extracted project directory run:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For production run `npm run build` and deploy the resulting `dist` folder at the site root. Use `npm run preview` to check it locally.

## Tools and features

React, Vite, JavaScript, CSS, JSON, React-Toastify, Lucide, Inter and local Devicon logos.

- Search by name and narrow results by category.
- Select technologies once and see a live count with toast feedback.
- Remove one selection or clear the entire stack.

Ratings are examples. Sign-in and sign-up are demonstration controls. Selections reset on refresh.

## React questions

### 1. What is JSX and why use it?
JSX lets me describe the interface alongside JavaScript logic. For example, I can put the technology name directly inside a heading.

### 2. How do props and state differ?
Props are inputs from a parent. State is data a component remembers and can update between renders.

### 3. Where does useState help?
It gives me a value and a setter. App uses it for the catalog, selected stack, loading status and filters. Navbar uses it for the menu.

### 4. Why use useEffect for JSON?
Fetching is a side effect. The empty dependency array schedules the fetch after mounting so typing in search doesn't repeat the request.

### 5. Why give each mapped item a key?
A stable ID helps React recognize the same card when filtering changes its position.

### 6. What is conditional rendering?
It chooses what to display based on data. StackSidebar shows an empty message when the stack length is zero.

### 7. How do components communicate?
App passes a technology and an onAdd callback as props. The card calls onAdd with that technology so App can update the stack.
