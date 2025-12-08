# Project Notes

## JavaScript

1.  We can run js files using node.js by typing `node filename.js` in the terminal. Or simply `node filename` if the .js extension is implied. Inside that directory, make sure you have node.js installed, where you js file is located.

## React

1.  We can create a new react app using the command `npm create react-app app-name`, where `app-name` is the desired name of the application. One app is built you'll see this in logs:

    ```bash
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

    Happy hacking!
    ```

2.  To start the react app, navigate into the app directory using `cd app-name` and then run `npm start`. This will start the development server and open the app in your default web browser.
3.  To install additional packages in a react app, we can use `npm install package-name`, where `package-name` is the name of the package we want to install.
4.  To uninstall a package, use `npm uninstall package-name`

## API

1.  We can use [https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) to get dummy json data for testing purposes. It's a free fake API for testing and prototyping.

## Performance

1.  To check on the performance of the react app, we can use the built-in React Developer Tools, in performance tab. It provides insights into component rendering times and helps identify performance bottlenecks. We can set throttling to simulate slower network conditions and see how our app performs under those conditions.

    ![React Performance](./perf.png)
