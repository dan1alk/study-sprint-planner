# Study Sprint Planner

## Short Description
Study Sprint Planner is a React Single Page Application that helps students study in focused sprint sessions and manage tasks with categories, priorities, and time estimates.

## Features
- Sprint timer with selectable modes (25/5, 50/10, custom)
- Add tasks using a validated form (title, category, priority, minutes)
- Mark tasks as completed and delete tasks
- Search, filter (status/category), and sort tasks (newest/oldest/minutes)
- Dynamic statistics calculated from tasks (including reduce-based summaries)

## How to Run
1. Install dependencies: `npm install`
2. Start the development server: `npm start`
3. Open: http://localhost:3000

## Task 3 Update
Added 6 new JSX components (SprintModeSelector, SprintTimer, TaskForm, TaskList, StatsPanel, SectionTitle) and implemented multiple event listeners (onClick, onChange, onSubmit) to manage sprint settings and tasks.

## Project Proposal
Study Sprint Planner is a web application designed to help students study in focused time blocks (“sprints”) such as 25/5 or 50/10 minutes. Users can plan a short task, start a sprint, and later record whether the task was completed. The goal is to reduce procrastination by breaking learning into small, measurable sessions and by showing visible progress over time.

The target audience is students and self-learners who struggle with concentration and consistent planning. The app solves the problem of studying in a chaotic way without clear tracking of what was done. MVP features include a clean React structure (pages/components/assets), three functional UI components, basic styling, and a foundation for future sprint timer, task list, and sprint history features.

## SPA Theory Questions

### 1) What is a Single Page Application (SPA)?
A Single Page Application (SPA) is a web application that loads a single HTML page and updates content dynamically without reloading the entire page. After the initial load, most interactions happen on the client side. Data is commonly fetched through APIs and rendered in the browser. Navigation feels fast because the page does not fully refresh. Client-side routing can switch views while keeping the same document. This approach often provides smoother user experience for interactive apps.

### 2) How does SPA differ from traditional Multi-Page Applications (MPA)?
In a Multi-Page Application (MPA), each navigation typically triggers a full page reload and the server returns a new HTML document. In an SPA, the app loads once and then updates the UI using JavaScript. MPAs rely more on server-side rendering for each page, while SPAs rely more on client-side rendering and state management. SPAs can feel faster for navigation but may have a heavier initial load. MPAs can be simpler for SEO in some setups, while SPAs sometimes require additional SEO strategies.

### 3) What is the Virtual DOM?
The Virtual DOM is an in-memory representation of the real DOM used by React to optimize UI updates. When state changes, React creates a new virtual tree and compares it with the previous one. This comparison process determines the smallest set of changes needed. React then applies only those minimal updates to the real DOM. Because direct DOM operations are expensive, this approach improves performance. The Virtual DOM is a technique to update the UI efficiently, not a replacement for the real DOM.

### 4) Why does React use a component-based architecture?
React uses a component-based architecture to make UIs modular, reusable, and easier to maintain. Components encapsulate markup and logic, which reduces duplication and improves code organization. Applications become easier to scale because small components can be combined into larger features. Reuse also improves consistency across the interface. Components work naturally with state-driven rendering, updating only what needs to change. This architecture supports clean development workflows and easier debugging.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
