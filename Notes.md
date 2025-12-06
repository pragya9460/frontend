1. We can run js files using node.js by typing `node filename.js` in the terminal. Or simply `node filename` if the .js extension is implied. Inside that directory, make sure you have node.js installed, where you js file is located.
2. We can create a new react app using the command `npm create react-app app-name`, where `app-name` is the desired name of the application. One app is built you'll see this in logs:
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

Happy hacking!
    ```
3. To start the react app, navigate into the app directory using `cd app-name` and then run `npm start`. This will start the development server and open the app in your default web browser.
4. To install additional packages in a react app, we can use `npm install package-name`, where `package-name` is the name of the package we want to install.
5. To uninstall a package, use `npm uninstall package-name`.