
# React Crash Course Notes

## 1. What is react?
1. React is an open-source JavaScript library used for building user interfaces.
2. React is a JS library not a framework. It does a job and does it really well.
3. Focuses on building user interfaces (UI).
4. React has a rich ecosystem and plays really well with other libraries and is more than capable if building enterprise scale applications.

## 2. Why React?
1. One is the most popular UI libraries and is well know is the job market.
2. React has a great community behind it and is maintained by Facebook.
3. React has a component-based architecture that promotes reusability and maintainability of code. Reusability is a great plus for large scale applications.
4. React is declarative. Means you basically have to just tell react what you want through code and react with it's react DOM library will build the actual UI for you. React will abstract the difficult part & make it painless for you to make complex UIs. You don't have to worry about how the UI is built.
5. ReactDOM is a library that provides DOM-specific methods that let React interact with the browser's actual DOM.
6. DOM is a structured tree representation of your webpage that JavaScript can read and manipulate.

## 3. Creating & understanding react app:
### 1. Creation:
We can create a new react app using the command `npm create react-app app-name`, where `app-name` is the desired name of the application. One app is built you'll see this in logs:
```
Success! Created react-demo at /Users/pgupta/Desktop/Project/REACT Crash Course/react-demo
Inside that directory, you can run several commands:

npm start
    Starts the development server.

npm run build
    Bundles the app into static files for production.

npm test
    Starts the test runner.

npm run eject
    Removes this tool and copies build dependencies, configuration files
    and scripts into the app directory. If you do this, you can’t go back!

We suggest that you begin by typing:

cd react-demo
npm start
```
### 2. Understanding app folder structure:
1. At root level we have 3 folders:
    1. node_modules: This folder contains all the npm packages that are installed for the project. It is generated when you run the command 'npm create react-app app-name' or 'npm install'.
    2. public: This folder contains the static files for the application like index.html, favicon, manifest etc. It contain 6 files:
        1. facicon.ico: The icon that appears in the browser tab.
        2. index.html:
            1. The main & only HTML file for the application. This file is used as a template by React to inject the JavaScript code into the DOM.
            2. We are building single page application hence only one HTML file is needed.
            3. UI might dynamically change but the HTML file remains same & get served to the browser.
            4. Typically, you won't need to modify this file unless you want to add some meta tags or link to external stylesheets or scripts, but will be mainly on head tag & not in body tag.
            5. We want react to take control of the body tag & dynamically inject the UI components there.
            6. *** For react to handle the body tag, there is a div with id 'root' in the body tag. React will inject all the components inside this div at runtime.
        3. logo192.png: The logo image used in the app.
        4. logo512.png: The logo image used in the app.
        5. manifest.json: This file is used to provide metadata for the web application when it is installed on a device.
        6. robots.txt: Needed for seach engine crawlers, for SEO purposes and nothing to do with react directly.
    3. src:
        1. This folder contains all the source code for the application. This is where we will be working most of the time.
        2. Starting point for the application is index.js. This file is responsible for rendering the App component into the DOM which will be controlled by React. The dom element in our example is an element with id 'root' in index.html file.
        3. For the Hello world application, the app componentt is rendered inside the root dom node.
        4. App component is defined in App.js file & is responsible for the html displays in the browser, in other words app component represent the view which is shown in the browser, the UI.
        5. With create react app, app.css file is also created which contains the styles for the app component & app.test.js file which contains the test cases for the app component.
        6. We also have index.css file which contains the global styles for the application. Which is also imported in index.js file.
        7. We have logo.svg file which contains the react logo in svg format, which is refreenced in app.js file. &
        8. reportWebVitals.js file which is used to measure the performance of the application. &
        9. setupTests.js file which is used to set up the testing environment for the application.
2. & at root level we have 4 files:
    1. .gitignore: This file tells git which files to ignore when committing code.
    2. package.json: This file contains the metadata for the project like name, version, dependencies, scripts, configuration, list of compatible browsers etc. required to run the project.
    3. package-lock.json: This file is automatically generated for any operations where npm modifies either the node_modules tree or package.json. It describes the exact tree that was generated, such that subsequent installs are able to generate identical trees, regardless of intermediate dependency updates. Basically this file ensures consistent installation of your dependencies & don't really have to worry about it.
    4. README.md: This file contains the documentation for the project. The standard readme file.
### 3. What is component?
1. In react a component represents a part of the user interface. It is a reusable piece of code that defines how a certain part of the UI should look and behave.
2. Eg: Our tradional web page can be broken down into smaller components like header, footer, sidebar, main content area etc. Each of these components can be defined as a separate react component. All components can be combined together to build a complete web page.
3. This components can be reused, eg: sideNav component can be used & left side & right side nav of a web page, where UI remains same but data is different.
4. ![components.png](./components.png)
### 4. How does component translate to code in our app?
1. The component code is usually written in JavaScript files with .js or .jsx extension.
2. But what does code for a component look like? There are 2 types of components in react:
    1. Functional components: These are the most common type of components in react. They are simply JavaScript functions that return JSX (JavaScript XML) code which describes the UI for that component.
    2. Class components: These are the older type of components in react. They are defined using ES6 classes and have more features than functional components like state management, lifecycle methods etc. But with the introduction of hooks in react 16.8, functional components can now also manage state and have lifecycle methods, making class components less commonly used.
3. Lately Functional components are the most preferred way to write components in react because they are simpler, easier to read and maintain.
### 5. Functional components are literally just JavaScript functions, that may accecpt some input properties called props, and return html code written in JSX syntax which describes the UI for that component.
1. ![components1.png](./components1.png)
2. The app.js file is a JS file which has app function that returns some html code, this file is then exported & the imported in index.js file.
3. 'npm create react-app app-name' just created a small react app with a single component called App component defined in app.js file. But in real world we can have multiple components.
4. Facebook app is a good example of a complex react app with multiple components like header, sidebar, feed, chat etc. Each of these components can be further broken down into smaller components. It has supposedly more than 30,000 components.
5. More complex the app, more the components.
### 6. Creating a new component:
1. Create a new file in src/components folder called Greet.js (we can create components folder inside src to keep all components organized in one place). This compnent need to be imported in app.js file to be used.
2. We specify the component as a custom html tag:
    ```html
    <Greet></Greet>
    ```
3. Alternatively, we can also use self-closing tag if there are no children or no content between the tags
    ```html
    <Greet />
    ```
4. It is also possible to create functional components using arrow functions:
    ```javascript
    const Greet = () => {
        return <h1>Hello Pragya!</h1>;
    }
    ```
5. We can use named or default exports to export the component from the file.
### 7. JSX:
1. In above example we see H1 tag, this is not regular JavaScript code, or HTML code, it is JSX code.
JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows us to write HTML-like code in our JavaScript files.
2. JSX makes it easier to write and understand the structure of the UI components.
3. JSX code is not valid JavaScript code, so it needs to be transpiled (converted) into regular JavaScript code using a tool like Babel before it can be executed by the browser.
4. Under the hood, JSX is just syntactic sugar for React.createElement() function calls.
5. JSX allows us to embed JavaScript expressions inside curly braces {} within the JSX code. JS comes with full power of JavaScript.
6. JSX also supports conditional rendering and looping through arrays to generate dynamic UI components.
7. JSX makes it easier to visualize the structure of the UI components and how they relate to each other.
### 8. JSX differences from HTML:
1. In JSX, we use className instead of class to define CSS classes for elements, because class is a reserved keyword in JavaScript.
2. In JSX, we use htmlFor instead of for to associate labels with form elements, because for is a reserved keyword in JavaScript.
3. In JSX, all self-closing tags must end with a slash (/), even if they don't have any attributes or children. For example, `<img />` instead of `<img>`.
4. In JSX, we can use curly braces {} to embed JavaScript expressions within the markup. This allows us to dynamically generate content based on variables or functions.
5. In JSX, we need to use camelCase syntax for event handlers and attributes. For example, onClick instead of onclick, and tabIndex instead of tabindex.
6. In JSX, we need to wrap multiple elements in a single parent element, such as a div or a React.Fragment, because JSX expressions must have one root element.
### 9. *** Props:
1. Props is short for properties. They are used to pass data from one component to another component.
2. Props are read-only, which means that a component cannot modify its own props. Instead, it can only use them to render its UI.
3. Props are passed to a component as an object, where each key-value pair represents a prop name and its corresponding value.
4. In functional components, props are passed as an argument to the function.
5. Props allow us to create reusable components that can be customized based on the data that is passed to them.
6. Example:
    ```javascript
    const Greet = (props) => {
        return <h1>Hello {props.name}!</h1>;
    }
    // Using the Greet component with different props
    <Greet name="Pragya" />
    <Greet name="John" />
    <Greet name="Alice" />
    ```
7. In the above example, we have modified the Greet component to accept a prop called name. When we use the Greet component, we can pass different values for the name prop to customize the greeting message.
8. Children props:
    1. In addition to passing data through props, React also provides a special prop called children.
    2. The children prop allows us to pass nested elements or components as children of a parent component.
    3. This is useful when we want to create components that can wrap other components or elements.
    4. Example:
        ```javascript
        const Greet = (props) => {
            return (
                <div>
                    <h1>Hello {props.name}!</h1>
                    {props.children}
                </div>
            );
        }
        // Using the Greet component with children props
        <Greet name="Alice">
            <p>This is children props!</p>
        </Greet>
        ```
    5. In the above example, we have modified the Greet component to render any children that are passed to it using the props.children syntax. When we use the Greet component, we can pass any nested elements or components as children, which will be rendered inside the Greet component.
    6. It is very useful when you have to compose new components from existing components.
9. Summary:
    1. When specifiying a component you can include additional attributes, where react is going to bundle all such attributes into an object, which is called props.
    2. In component definition, we can access any attribute we want to & render it dynamically.
    3. Props are used to pass data from parent component to child component.
    4. Props are read-only.One strict rule with props is that Props are immutable, which means that a component cannot modify its own props. Instead, it can only use them to render its UI.
    5. Great feature in react to create reusable components. But if props are immutable, how do we create dynamic components that can change based on user interaction or other events? That is where state comes into picture.
### 10. State:
1. We can influence what is rendered by a component using state.
2. State is a built-in object that allows components to manage and track changes to their own data over time.
3. Unlike props, which are passed from parent to child components and are read-only, state is managed within the component itself and can be modified using the setState() method.
4. When the state of a component changes, React automatically re-renders the component to reflect the updated state in the UI.
5. State is typically used to manage data that can change over time, such as user input, form data, or application status.
6. Example:
    ```javascript
    import React, { useState } from 'react';

    const Counter = () => {
        const [count, setCount] = useState(0);

        const increment = () => {
            setCount(count + 1);
        };

        return (
            <div>
                <h1>Count: {count}</h1>
                <button onClick={increment}>Increment</button>
            </div>
        );
    }

    export default Counter;
    ```
7. In the above example, we have created a Counter component that uses state to track the current count value. We use the useState hook to initialize the count state variable to 0, and we define an increment function that updates the count state using the setCount method. When the button is clicked, the increment function is called, which updates the count state and triggers a re-render of the component to display the updated count value.
### 11. Props vs State:
props:
    1. props get passed to the component
    2. Analogy could be like function parameters
    3. props are immutable
    4. used using props keyword
state:
    1. state is managed within the component
    2. Analogy could be like variables declared inside a function body
    3. state is mutable, can be changed using setState() method
    4. used using this.state in class components or useState hook in functional components
### 12. Hooks:
0. A hook is a special function that lets you "hook into" React features.
1. Hooks are special functions that allow us to use state and other React features in functional components.
2. Before hooks, only class components could have state and lifecycle methods. But with hooks, we can now use these features in functional components as well.
3. The most commonly used hook is the useState hook, which allows us to add react state to functional components.
4. Other commonly used hooks include
    1, useEffect (for side effects),
    2. useContext (for context API),
    3. useRef (for referencing DOM elements),
    4. useReducer (for state management),
    5. useMemo
    6. useCallback
    7. useTransition
    8. useDeferredValue etc.
5. Hooks make it easier to write and manage stateful logic in functional components, and they promote code reusability and separation of concerns.
6. Example of useState hook:
    counterApplication
### 13. Event handling in React:
1. In React, we can handle events using event handlers, which are functions that are called when a specific event occurs.
2. Event handlers are typically defined as methods within a component and are passed as props to the relevant HTML elements.
3. React uses a synthetic event system that is similar to the native DOM event system, but with some differences.
4. In React, we use camelCase syntax for event handlers, such as onClick instead of onclick.
5. We can also pass additional arguments to event handlers using arrow functions or by binding the function to the component instance.
6. Example:
    ```javascript
    const ClickHandler = () => {
        const clickHandler = (event, cnt = 1) => {
            console.log("Button clicked!", cnt, event);
        }
        return (
            <div>
                <button onClick={clickHandler}>Click</button>
                <button onClick={(event) => clickHandler(event, 5)}>Click Me Too</button>
            </div>
        );
    }
    ```
7. In the above example, we have created a ClickHandler component that defines a clickHandler function to handle button click events. We pass the clickHandler function as an onClick prop to the first button, and we use an arrow function to pass an additional argument to the clickHandler function for the second button. When either button is clicked, the clickHandler function is called, and the event object and count value are logged to the console.
### 14. Parent & child component communication:
1. From parent to child:
    1. This is done using props. Parent component can pass data to child component using props.
2. From child to parent:
    1. We still use props for this, but in a different way.
    2. We pass in a reference to a function as a prop from parent to child.
    3. Child component can call this function to pass data back to parent component.
    4. Example:
        ```javascript
        // ParentComponent.js
        import { ChildComponent } from "./ChildComponent";

        export const ParentComponent = () => {
            const greetParent = () => {
                alert(`Hello Parent!`);
            }

            return <ChildComponent greetHandler={greetParent} />
        }

        // ChildComponent.js
        export const ChildComponent = (props) => {
            return (
                <div>
                    <button onClick={props.greetHandler}>Greet Parent</button>
                </div>
            )
        }
        ```
    5. Passing function parameter from while calling parent component from child component:
        1. Arrow function are simplest way to pass parameters to the function.
        2. Example:
            ```javascript
            // ParentComponent.js
            import { ChildComponent } from "./ChildComponent";

            export const ParentComponent = () => {
                const greetParent = (childName) => {
                    alert(`Hello Parent! Greetings from ${childName}`);
                }

                return <ChildComponent greetHandler={greetParent} />
            }

            // ChildComponent.js
            export const ChildComponent = (props) => {
                return (
                    <div>
                        <button onClick={() => props.greetHandler('Child')}>Greet Parent</button>
                    </div>
                )
            }
            ```
### 15. Conditional rendering:
1. In React, we can conditionally render components or elements based on certain conditions using JavaScript conditional statements.
2. This allows us to create dynamic UIs that can change based on user interactions or other events.
3. We can use if-else statements, ternary operators, or logical && operator to conditionally render components or elements.
4. Example using ternary operator:
    ```javascript
    export const UserGreeting = () => {
        const isLoggedIn = true;
        return (
            <div>
                Welcome {isLoggedIn ? 'Pragya' : 'Guest'}!
            </div>
        );
    }
    ```
4. Short-circuit operator approach: A specific case of ternary operator where we want to render something only when the condition is true.
Example:
    ```javascript
    export const UserGreeting = () => {
        const isLoggedIn = false;
        return (
            <div>
                {/* Welcome {isLoggedIn ? 'Pragya' : 'Guest'}! */}
                Welcome {isLoggedIn && 'Pragya'}!
            </div>
        );
    }
    ```
5. In above eg. if isLoggedIn is true, then 'Pragya' which is a JSX expression will be evaluated & rendered. If isLoggedIn is false, then the expression after && will not be evaluated & nothing will be rendered.
### 16. List Rendering:
1. In React, we can render lists of data using the map() method to iterate over an array and generate a list of components or elements.
2. Each item in the array is transformed into a component or element using JSX syntax.
3. When rendering lists in React, it is important to provide a unique key prop for each item in the list to help React efficiently update and re-render the list when the data changes.
4. Example:
    ```javascript
    export const NameList = () => {
        const names = ['Bruce', 'Clark', 'Diana'];
        return (
            <div>
                {
                    names.map((name) =>
                        <h2 key={name}>{name}</h2>
                    )
                }
            </div>
        );
    }
    ```
5. In the above example, we have created a NameList component that defines an array of names and uses the map() method to generate a list of h2 elements for each name in the array. We provide a unique key prop for each h2 element using the name value to help React efficiently update and re-render the list when the data changes.
### 17. Styling react components:
1. CSS Stylesheets:
    1. We can create a separate CSS file and import it into the component file.
    2. We can then use className attribute to apply CSS classes to the elements in the component.
    3. Example:
        ```javascript
        import './myStyles.css';

        export const StyleSheet = () => {
            return (
                <div>
                    <h1 className="primary">StyleSheet</h1>
                </div>
            );
        }
        ```
    4. In the above example, we have created a StyleSheet component that imports a CSS file called myStyles.css and applies a CSS class called primary to the h1 element using the className attribute.
2. Inline styling:
    1. We can also apply styles directly to the elements in the component using the style attribute.
    2. The style attribute takes an object with camelCase property names and values as strings.
    3. Example:
        ```javascript
        export const Inline = () => {
            const heading = {
                fontSize: '72px',
                color: 'red'
            }
            return (
                <div>
                    <h1 style = {heading}>Inline</h1>
                </div>
            );
        }
        ```
3. CSS Modules:
    1. CSS Modules allow us to write CSS that is scoped to a specific component, preventing naming conflicts and making it easier to manage styles in large applications.
    2. We can create a CSS file with a .module.css extension and import it into the component file.
    3. We can then use the imported styles object to apply CSS classes to the elements in the component.
    4. Example:
        ```javascript
        import styles from './appStyles.module.css';

        export const StyleSheet = () => {
            return (
                <div>
                    <h1 className={styles.success}>Success</h1>
                </div>
            );
        }
        ```
4. CSS in JS libraries:
    1. Styled-components
    2. Tailwind CSS
### 18. Forms:
1. In React, we can create forms using controlled components, where the form elements are bound to the component's state.
2. This allows us to manage the form data and handle user input in a more efficient way.
3. We can use the onChange event handler to update the component's state whenever the user types into a form element.
4. Example:
    ```javascript
    import React, { useState } from 'react';

    export const Form = () => {
        const [name, setName] = useState('');
        const [email, setEmail] = useState('');
        const [description, setDescription] = useState('');
        const [country, setCountry] = useState('usa');

        const handleSubmit = (event) => {
            event.preventDefault();
            alert(`Form data Name: ${name}, Email: ${email}, Description: ${description}, Country: ${country}`);
        }

        return (
            <div>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Name:</label>
                        <input type="text" name="name" value={name} onChange={(event) => setName(event.target.value)} />
                    </div>
                    <div>
                        <label>Email:</label>
                        <input type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} />
                    </div>
                    <div>
                        <label>Description:</label>
                        <textarea name="description" value={description} onChange={(event) => setDescription(event.target.value)}></textarea>
                    </div>
                    <div>
                        <label>Country:</label>
                        <select name="country" value={country} onChange={(event) => setCountry(event.target.value)}>
                            <option value="usa">USA</option>
                            <option value="canada">Canada</option>
                            <option value="uk">UK</option>
                        </select>
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
    ```
5. In the above example, we have created a Form component that defines state variables for each form element using the useState hook. We use the onChange event handler to update the state variables whenever the user types into a form element. When the form is submitted, we prevent the default behavior using event.preventDefault() and display an alert with the form data.
### 19. HTTPS requests in React:
1. We can make HTTP requests in React using the fetch API or third-party libraries like Axios. Get, Post, Put, Delete, Options, patch requests can be made to interact with backend services or APIs.
2. GET Request:
    1. UseEffect hook is used to make HTTP requests when the component mounts.
    2. Example:
        ```javascript
        import { useState, useEffect } from "react"

        export const PostList = () => {
            const [posts, setPosts] = useState([]);

            useEffect(() => {
                fetch('https://jsonplaceholder.typicode.com/posts')
                    .then(response => response.json())
                    .then(data => setPosts(data))
                    .catch(error => {
                        console.error('Error fetching posts:', error)
                    });
            }, []);

            return (
                <div>
                    <h2>Posts</h2>
                    <ul>
                        {posts.map(post => (
                            <li key={post.id}>
                                <h3>{post.title}</h3>
                                <p>{post.body}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }
        ```
    3. UseEffect hook takes 2 parameters:
        1. A function that contains the code to be executed when the component mounts or updates.
        2. An array of dependencies that determine when the effect should be re-run. If the array is empty, the effect will only run once when the component mounts.
    4. In the above example, we have created a PostList component that uses the useEffect hook to make a GET request to the JSONPlaceholder API to fetch a list of posts. We use the fetch API to make the request and update the posts state variable with the response data using the setPosts method. We also handle any errors that may occur during the request using a catch block.
3. POST Request:
    1. Example:
        ```javascript
        import { useState } from "react"

        export const CreatePost = () => {
            const [title, setTitle] = useState('');
            const [body, setBody] = useState('');

            const handleSubmit = (event) => {
                event.preventDefault();
                const postData = { title, body };

                fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(postData)
                })
                .then(response => response.json())
                .then(data => {
                    console.log('Post created:', data);
                })
                .catch(error => {
                    console.error('Error creating post:', error);
                });
            }

            return (
                <div>
                    <h2>Create Post</h2>
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label>Title:</label>
                            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                        </div>
                        <div>
                            <label>Body:</label>
                            <textarea value={body} onChange={(e) => setBody(e.target.value)}></textarea>
                        </div>
                        <button type="submit">Create Post</button>
                    </form>
                </div>
            );
        }
        ```
    2. In the above example, we have created a CreatePost component that defines state variables for the title and body of the post using the useState hook. We use the onChange event handler to update the state variables whenever the user types into the form elements. When the form is submitted, we prevent the default behavior using event.preventDefault() and make a POST request to the JSONPlaceholder API to create a new post using the fetch API. We include the post data in the request body as a JSON string and handle the response data using a then block. We also handle any errors that may occur during the request using a catch block.
### 20. useTransition hook:
1. The useTransition hook is a built-in React hook that allows us to manage the transition of UI states in a more efficient way. It was introduced in React 18 to help improve the performance of applications that have complex UI transitions, rather than core functionality.
2. When we have let say 1000 items to render on the screen, and we want to filter them based on user input, it can be a heavy operation that can cause the UI to become unresponsive or laggy. This is where useTransition hook comes in.
3. As react app behaves all task as urgent task, so when we type in the input box, react tries to re-render the entire list of 1000 items immediately, which can cause a delay in rendering and make the UI feel unresponsive. It calculates the filtered list on every keystroke.
4. With useTransition hook, we can mark the filtering operation as a non-urgent task, which allows React to prioritize other urgent tasks like updating the input box value. This way, the UI remains responsive and the filtering operation is performed in the background without blocking the main thread to improve percieved performance.
5. Example:
    ```javascript
    import { useState, useTransition } from 'react';
    import NAMES from './data.json';

    export const App = () => {
        const [query, setQuery] = useState('');
        const [inputValue, setInputValue] = useState('');
        const [isPending, startTransition] = useTransition();

        const changeHandler = (event) => {
            setInputValue(event.target.value);
            startTransition(() => {
                setQuery(event.target.value);
            });
        }

        const filteredNames = NAMES.filter((item) => {
            return item.first_name.toLowerCase().includes(query.toLowerCase()) ||
                   item.last_name.toLowerCase().includes(query.toLowerCase());
        });

        return (
            <div>
                <input
                    type="text"
                    placeholder="Search names..."
                    value={inputValue}
                    onChange={changeHandler}
                />
                {isPending && <h2>Loading list...</h2>}
                {filteredNames.map((item) => (
                    <p key={item.id}>{item.first_name} {item.last_name}</p>
                ))}
            </div>
        );
    }
    ```
6. In the above example, we have created an App component that uses the useTransition hook to manage the filtering of a list of names based on user input. We define two state variables: query to store the filtered query and inputValue to store the current value of the input box. We also define a changeHandler function that updates the inputValue state variable immediately and uses the startTransition function to update the query state variable in a non-urgent way. We then filter the list of names based on the query state variable and render the filtered list in the UI. We also display a loading message using the isPending variable while the filtering operation is in progress.
### 21. React Router:
1. React Router is a popular library for handling routing in React applications. It allows us to create single-page applications (SPAs) with multiple views or pages, without the need for full page reloads.
2. With React Router, we can define different routes for our application and map them to specific components that should be rendered when the user navigates to those routes.
3. React Router provides several components for defining routes, including BrowserRouter, Route, Switch, Link, NavLink, Redirect etc.
4. Example:
    ```javascript
    import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';

    const Home = () => <h2>Home</h2>;
    const About = () => <h2>About</h2>;
    const Contact = () => <h2>Contact</h2>;

    export const App = () => {
        return (
            <Router>
                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>
                <Switch>
                    <Route exact path="/" component={Home} />
                    <Route path="/about" component={About} />
                    <Route path="/contact" component={Contact} />
                </Switch>
            </Router>
        );
    }
    ```
5. In the above example, we have created an App component that uses React Router to define three routes: Home, About, and Contact. We use the BrowserRouter component to wrap the entire application and provide routing functionality. We define a navigation menu using the Link component to allow users to navigate between the different routes. We then use the Switch and Route components to map each route to its corresponding component that should be rendered when the user navigates to that route.
