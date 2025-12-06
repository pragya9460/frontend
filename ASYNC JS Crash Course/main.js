/*
    1. Timeouts and Intervals
    2. Callbacks
    3. Promises
    4. Async/Await
    5. Events and Event Loop

    1. Async JavaScript - What and Why?
    In its most basic form, JS is a synchronous, blocking, single-threaded language.
    Synchronous: 
        If we have two functions which log messages to the console, code executed top down, with only one line exectuting at any given time.
    Blocking:
        1. No matter how long a previous process takes, the subsequent processes won't kick off until the former is completed.
        2. If function A has to execute an intensive chunk of code, JavaScript has to finish that without moving on to function B. Even if that code taked 10 seconds or 1 minute.
        3. Web app runs in a browser and it executed an intensive chunk of code without returning control to the browser, the browser can appear to be frozen or unresponsive.
    Single-threaded:
        1. A thread is simply a process that your javascript program can use to run a task.
        2. Each thread can only do one task at a time.
        3. JavaScript has just the one thread called the main thread for executing any code.
    2. Problem with synchronous, blocking, single-threaded model of JS.
        1. fetchDataFromDB('endpoint') could take 1 second or event more
        2. During that 1 second, the entire JS engine is blocked waiting for that function to return data.
        3. JavaScript cannot do anything else during that time. If it simply proceeds to the next line without waiting, we have an error because data is not what we expect it to be.
        4. That's where we need a way to have asynchronous behaviour with JavaScript.
    3. Asynchronous JavaScript - How?
        1. Just JavaScript is not enough.
        2. We need new pieces which are outside of JavaScript to help us write asynchronous code which is where web browsers come into play.
        3. Web browsers define functions and APIs that allow us to register functions that should not be executed synchronously, and should instead be invoked asynchronously when some kind of event occurs.
        4. For example, that could be the passage of time (setTimeout or setInterval), the users's interaction with the mouse(addEventListener), or the arrival of data over the network (callbacks, Promises, async/await).
        5. You can let your code do several things at the same time without stopping or blocking your main thread.
    4. Timeouts and Intervals: The traditional method JS has available for running code asynchronously:     
        1. after a set time period elapsed (setTimeout()): 
            1. The setTimeout() function executes a particular block of code once after a specified time has elapsed.
            2. setTimeout(function, milliseconds(duration), param1, param2, ...)
            3. The first parameter is a function to run, or a reference to a function defined elsewhere/
            4. After the second parameter, you can pass in zero or more values that represent any parameters you want to pass to the function when it is run.
            5. Example:
                function greet() {
                    console.log('Hello');
                }
                setTimeout(greet, 2000); 
                // Logs 'Hello' after 2 seconds
            6. Example with parameters:
                function greet(name) {
                    console.log('Hello ' + name);
                }
                setTimeout(greet, 2000, 'Alice'); 
                // Logs 'Hello Alice' after 2 seconds
            7. To clear a timeout before it executes, you can use clearTimeout(timeoutID), where timeoutID is the value returned by setTimeout().
            Example:
                function greet() {
                    console.log('Hello');
                }
                const timeoutID = setTimeout(greet, 2000, 'Alice');
                clearTimeout(timeoutID); 
                // Cancels the timeout, 'Hello' will not be logged.
            8. A more practical scenario is clearing timeouts when the component is unmounting to free up resources and prevent code from incorrectly executing on an unmounted component.
        2. at regular intervals of time (setInterval())
            1. The setInterval() function repeatedly runs the same code over and over again at regular intervals.
            2. setInterval(function, milliseconds(duration), param1, param2, ...)
            3. The first paramter is a function to run.
            4. The second parameter is the time interval in milliseconds.
            5. After the second parameter, you can pass in zero or more values that represent any parameters you want to pass to the function when it is run.
            6. Example:
                function greet(name) {
                    console.log('Hello ' + name);
                }
                setInterval(greet, 2000, 'Alice'); 
                // Logs 'Hello Alice' every 2 seconds
            7. ** Intervals keep running a task forever so you should clear the interval when approriate using clearInterval(intervalID), where intervalID is the value returned by setInterval().
            Example:
                function greet(name) {
                    console.log('Hello ' + name);
                }
                const intervalID = setInterval(greet, 2000, 'Alice'); 
                // Logs 'Hello Alice' every 2 seconds
                clearInterval(intervalID); 
                // Cancels the interval, 'Hello Alice' will no longer be logged.
        3. NoteWorthy Points:
            1. Timers & intervals are not part of JavaScript itself. They are implemented by the browser and setTimeout and setInterval are basically names given to that functionality in JS.
            2. duration parameter is the minimum delay, not the gauanteed delay.
            example:
                function greet() {
                    console.log('Hello');
                }
                setTimeout(greet, 2000); 
                setTimeout(greet, 0);
                // Both of these don't guarantee that 'Hello' will be logged exactly after 2 seconds or immediately. It only guarantees that 'Hello' will not be logged before 2 seconds or immediately.
            3. It is possible to achieve the same effect as setInterval using recursive setTimeout calls.
                1. With setInterval:
                    1. example:
                        setInterval(function run() {
                            console.log('Hi');
                        }, 1000)
                    2. The duration interval includes the time taken to execute the code you want to run.
                    3. setInterval is always fixed interval duration
                    4. Doesn't wait for previous execution to finish (can overlap)
                2. With Recursive setTimeout:
                    1. example: 
                        setTimeout(function run() {
                            console.log('Hi);
                            setTimeout(run, 100);
                        }, 1000)
                    2. Duration is guaranteed between executions. Irrespective of how long the code takes to run, the interval will remain the same.
                    3. Schedule next run after finishing (no overlap)
                    4. you can calculate a different delay before running each iteration.
                    5. Great for API polling, animations, conditional loops
    5. Callbacks: In JavaScript, functions are first class objects:
        1. Just like an object, a function can be passed as an argument to a function
        2. A function can also be returned as values from other functions.
        3. Example:
            function greet(name) {
                console.log(`Hello ${name}`)
            }
            function higherOrderFn(callbackFn) {
                const name = 'Vishwas';
                callbackFn(name);
            }
            higherOrderFn(greet);
        3. Any function that is passed as an argument to another function is called a callback function in JS.
        4. The function which accepts a function as an argument or return a function is called higher order function.
    6. Why callbacks? 2 types:
        1. Syncronous callbacks:
            1. A callback which is executed immediately is called a synchronous callback.
            2. Example: 
                function greet(name) {
                    console.log(`Hello ${name}`)
                }
                function higherOrderFn(callbackFn) {
                    const name = 'Vishwas';
                    callbackFn(name);
                }
                higherOrderFn(greet);
            3. Example: sort(), map(), filter(), forEach(), reduce() … all of these are 100% synchronous functions because JS executes them immediately, in the same call stack, one step after another, without waiting, without using the event loop
        2. Asynchronous callbacks:
            1. An asynchronous callback is a callback that is often used to continue or resume code execution after an asynchronous operation has completed.
            2. Callback are used to delay the execution of a function until a particular time or event has occured.
            3. Data fetching takes time and we can only run the function we want to after the data has been fetched and not immediately.
            4. Example: 
                function greet(name) {
                    console.log(`Hi, ${name}`);
                }
                setTimeout(greet, 2000, 'Alice');
            5. Example:
                function callback() {
                    documment.getElementById("Demo").innerHTML = "Hello World"
                }
                document.getElementById("btn").addEventListener("click", callback);
            6. $.get("url", function(data) {
                    $(".result").html(data);
                    alert("Load was performed.");
                })
                Explained:
                    1. Send request -> (async)
                    2. Continue other code
                    3. When server responds:
                        - Put result inside .result element
                        - Show alert(Pop-up)
            7. Callback functions allow you to delay the execution of a function.
        3. Problem with the callbacks pattern:
            1. If you have multiple callback function where each level depends on the result obtained from the previous level, the nesting of functions becomes so deep that the code becomes difficult to read and maintain.
            2. Callback hell: Example:
                $.get("/api/user/1", function(user) {
                    console.log("User loaded:", user);

                    $.get(`/api/user/${user.id}/posts`, function(posts) {
                        console.log("Posts loaded:", posts);

                        $.get(`/api/post/${posts[0].id}/comments`, function(comments) {
                            console.log("Comments loaded:", comments);

                            $.get(`/api/comment/${comments[0].id}/likes`, function(likes) {
                                console.log("Likes loaded:", likes);

                                alert("All data loaded!");
                            });
                        });
                    });
                });
    7. Callbacks summary for interview:
        1. Callbacks are functions passed as arguments to other functions
        2. They can be synchronous if they execute immediately or they can be asynchronous where they get executed after some time has passed, some event has occurred or some data has been fetched.
        3. Callbacks were the go to pattern for asynchronously running code after fetching some data .
        4. As more and more requests had to be made based on the data obtained from the previous requests, developers started to encounter what is known as the callback hell.
        5. Callback hell makes the code difficult to reason about.
        6. An alternative and the recommended approach now is to use Promises.
    8. Promises: 
        1. Promise in layman terms - Dinner Scenario:
            1. Consider a scenario where you and your roommate want to have dinner at home.
            2. You want to prepare you special soup.
            3. At the same time, you feel like having tacos from the food truck outside.
            4. You ask you roommate, "Hey can you go down to the food truck and get us some tacos?"
            5. When he is about to leave, you tell him:
                1. "There is no point in me waiting till you are back to prepare the soup. So I'll start with the soup now but when you reach the place, can you promise that you'll text me so I can start setting up the dining table?"
                2. "Also let me know if something goes wrong. If you can't find the food truck or if they are out of tacos for the night. Let me know that you can't get the tacos and I'll start cooking some pasta instead."
            6. You friend says, "Sure I promise. I'll head out now and text you in some time."
            7. Now, you go about preparing your soup but the status of tacos? We can say that it is currently pending till you recieve that message from your roommate.
            8. When you get back a text message saying that he is getting the tacos, your desire to eat tacos has been fulfilled. You can then proceed to set up the dining table.
            9. If the text message says that he can't bring back any tacos, your desire to have tacos has been rejected. You can then proceed to cook some pasta instead.
        2. Now let's map this scenario to Promises in JavaScript:
            1. Your roommate => Promise
            2. While your roommate is on his way to the food truck, you know that it could take a while and you don't want to sit idle. So you start preparing your soup in the meantime. => Asynchronous Operation in JS (fetchTacos)
            3. When your friend texts you with "Can get tacos/can't get tacos" it answers your question on whether he is getting tacos or not. => Promise return value.
            4. Can get tacos => Promise is said to be fulfilled(resolved)
            5. Can't get tacos => Promise is said to be rejected
            6. Set up the dinning table => Success callback (.then())
            7. Cook some pasta instead => Failure callback (.catch())
        3. Promise - MDN Definition: A promise is a proxy for a value not necessarily known when the promise is created. It allows you to associate handlers with an asynchronous action's eventual success value or failure reason.
            1. A promise is a proxy for a value => Can or can't get tacos
            2. Not necessarily known when the promise is created => You don't know if he can/can't get tacos when he made his promise to you.
            3. Allows you to associate handlers with an asynchronous action's eventual success value or failure reason => Decide ahead of time what has to be done when the promise is eventually fulfilled or rejected. That is either setting up the dining table or cooking pasta.
        4. What? 
        A promise is simply an object in JS. A promise is always in one of the three states:
            1. Pending: Initial state, neither fulfilled nor rejected.
            2. Fulfilled: Meaning that the operation completed successfully.
            3. Rejected: Meaning that the operation failed.
        5. Why?
        Promised help us deal with asynchronous code in a far more simpler way compared to callbacks. Callback hell is avoided with promises.
        6. How?
        How to work with promises in JS?
        Dinner Scenario Vs JS Promises:
            1. Your friend => Promise
            2. Can get tacos/can't get tacos => Promise value
            3. Can get tacos => Fulfill promise
            4. Can't get tacos => Reject promise
            5. Set up the table => Success callback
            6. Cook pasta => Failure callback
        This leads to 3 things:
            1. How to create a promise? (1)
                1. We create instance of Promise using new Keyword.
                2. const promise = new Promise();
            2. How to fulfill/reject a promise? (3, 4)
                1. The Promise constructor takes a function as an argument which is called the executor function.
                2. const promise = new Promise(() => {
                    // executor function
                });
                3. The executor function takes two parameters: resolve and reject which are both functions.
                4. const promise = new Promise((resolve, reject) => {
                    // executor function
                });
                5. When the asynchronous operation completes successfully, we call the resolve function to fulfill the promise. =>
                    const promise = new Promise((resolve, reject) => {
                        // Change status from 
                        'pending' to 'fulfilled'
                        resolve();
                    }
                6. If the asynchronous operation fails, we call the reject function to reject the promise. => 
                    const promise = new Promise((resolve, reject) => {
                        // Change status from 
                        'pending' to 'rejected'
                        reject();
                    }
                7. ** Both these functions called after an asynchronous operation completes.
                    1. const promise = new Promise((resolve, reject) => { 
                        setTimeout(() => {
                            // food truck found
                            // Change status from 'pending' to 'fulfilled'
                            resolve();
                        }, 5000);
                    })
                    2. const promise = new Promise((resolve, reject) => { 
                        setTimeout(() => {
                            // food truck closed
                            // Change status from 'pending' to 'rejected'
                            reject();
                        }, 5000);
                    })
            3. How to execute callback functions based on wherether the promise is fulfilled or rejected? (5, 6)
                1. const onFulfillment = () => {
                    // resolve was called
                    console.log("Set up the table to eat tacos");
                }
                2. const onRejection = () => {
                    // reject was called
                    console.log("Cook pasta instead");
                }
                3. promise.then(onFulfillment)
                4. promise.catch(onRejection)
                5. Full Example:
                    const promise = new Promise((resolve, reject) => { 
                        setTimeout(() => {
                            // food truck found
                            // Change status from 'pending' to 'fulfilled'
                            resolve();
                        }, 5000);
                    })

                    const onFulfillment = () => {
                        // resolve was called
                        console.log("Set up the table to eat tacos");
                    }

                    const onRejection = () => {
                        // reject was called
                        console.log("Cook pasta instead");
                    }

                    promise.then(onFulfillment)
                    promise.catch(onRejection)
                4. .then() is used to specify what to do when the promise is fulfilled.
                5. .catch() is used to specify what to do when the promise is rejected.
                6. Room for improvement in above code, when we want to send some data when we fulfill/reject a promise. We can pass an argument to the resolve/reject functions.
                    1. Example:

                    const foodTruckOpen = false;

                    const promise = new Promise((resolve, reject) => {
                        setTimeout(() => {
                            if (foodTruckOpen) {
                                resolve("Tacos");
                            } else {
                                reject("Food truck is closed");
                            }
                        }, 5000);
                    });

                    const onFulfillment = (food) => {
                        // resolve was called
                        console.log(`Set up the table to eat ${food}`);
                    }

                    const onRejection = (error) => {
                        // reject was called
                        console.log(`Cook pasta instead because ${error}`);
                    }

                    promise.then(onFulfillment)
                    promise.catch(onRejection)

                    // Resolve Scenario
                    const promise = new Promise((resolve, reject) => { 
                        setTimeout(() => {
                            // food truck found
                            // Change status from 'pending' to 'fulfilled'
                            resolve("Tacos");
                        }, 5000);
                    })
                    
                    // Reject Scenario
                    const promise = new Promise((resolve, reject) => { 
                        setTimeout(() => {
                            // food truck closed
                            // Change status from 'pending' to 'rejected'
                            reject("Food truck is closed");
                        }, 5000);
                    })
                    2. Logs:
                        // Resolve Scenario:
                        Set up the table to eat Tacos
                        // Reject Scenario:
                        Cook pasta instead because Food truck is closed 
                    3. How do we access these strings of resolve & reject functions in our callback functions? => Promise actomatically passes these values to the callback functions specified in .then() and .catch()
        7. Summary for interview:
            1. Begin by explaing what is a promise.
            2. Don't have to give the technical definiton from MDN.
            3. Explain in your own words.
            4. How Promisses are used for async operations in JS.
            5. Give an analogy to a real world scenario and connect it back to JS.
            6. Talk about the three states that a promise can be in a namely pending, fulfilled and rejected.
            7. Talk about the function that is passed into the Promise constructor functions.
            8. Talk about the resolve and reject functions and how they change the state of the promise from pending to fulfilled or pending or rejected.
            9. Finally talk about the onFulfillment and onRejection callback function which let you decide what to run when a promise is fulfilled or rejected.
    9. Promised - Part 2:
        1. .then() function:
            1. Can be used to pass both onFulfillment and onRejection callback functions.
            2. Passing only onFulfillment, 
                1. example:
                    const promise = new Promise((resolve, reject) => {
                        resolve() or reject()
                    }
                    promise.then(onFulfillment);
                    promise.catch(onRejection);
                2. Encourages approach
                3. Even if your onFulfillment callabck throws and exception, it is caught and then you can handle that exception gracefully.
            3. Passing both onFulfillment and onRejection
                1. example:
                    const promise = new Promise((resolve, reject) => {
                        resolve() or reject()
                    }
                    promise.then(onFulfillment, onRejection);
                2. Not encouraged approach
                3. onRejection callback handles error from only the promise.
                4. If your callback functions itself throws and error or exception, there is no code to handle that.
        2. Chaining Promises: 
            1. Both .then() and .catch() return a new promise.
            2. This allows us to chain multiple .then() and .catch() calls one after another.
            3. Example:
                promise.then(onFulfillment).catch(onRejection)
            4. This chaining can be done as many times as needed. Which also simplifies the callback hell problem.
            5. Example: 
                const promise = $.get("/api/user/1");
                promise
                .then(user => {
                    return $.get(`/api/user/${user.id}/posts`);
                })
                .then(posts => {
                    return $.get(`/api/post/${posts[0].id}/comments`);
                })
                .then(comments => {
                    return $.get(`/api/comment/${comments[0].id}/likes`);
                })
                .then(likes => {
                    alert("All data loaded!");
                })
                .catch(err => {
                    console.error("Something went wrong:", err);
                });
        3. Promise static methods:
            1. Promise.all():
                1. Query multiple APIs and perform some actions but only after all the APIS have finished loading.
                2. Example:
                    const promise1 = Promise.resolve(3);
                    const promise2 = 42;
                    const promise3 = new Promise((resolve, reject) => {
                        setTimeout(resolve, 100, 'foo');
                    });
                    
                    Promise.all([promise1, promise2, promise3]).then((values) => {  
                        console.log(values); 
                        // [3, 42, "foo"]
                    });
                3. Promise.all() method takes an iterable of promises as an input and returns a single promise that resolved to an array of the results of the input promises.
                4. Returned promise will fulfill when all of the input's promises have fulfilled, or reject when any of the input's promises reject.
                5. It rejects immediately if any of the input promises reject or the non-promises throw an error, and will reject with this first rejection message/error.
            2. Promise.allSettled():
                1. Promis.allSettles() waits for all input promises to complete regardless of whether or not one of them is rejected.
                2. Example:
                    const promise1 = Promise.resolve(3);
                    const promise2 = new Promise((resolve, reject) => setTimeout(reject, 100, 'foo'));
                    const promise3 = new Promise((resolve, reject) => setTimeout(resolve, 100, 'bar'));
                    
                    Promise.allSettled([promise1, promise2, promise3])
                    .then(values) => {
                        console.log(values);
                        // [3, 42, "foo"]
                    });
            3. Promise.race():
                1. This Promise.race() method returns a promise that fulfills or rejects as soon as one of the input promises fulfils or rejects, with the value or reason from that promise.
                2. Example:
                    const promise1 = new Promise((resolve, reject) => {
                        setTimeout(resolve, 500, 'one');
                    });
                    
                    const promise2 = new Promise((resolve, reject) => {
                        setTimeout(resolve, 100, 'two');
                    });

                    Promise.race([promise1, promise2]).then((value) => {
                        console.log(value); // "two"
                    });
    10. Async/Await:
        1. Recap:
            1. Whatever is learned above, there is a way to improve it further.
            2. By using the async/await keywords introduced in ES2017(ES8).
            3. The async/await keywords allow us to write completely synchronous looking code while still maintaining the asynchronous behaviour of Promises, by performing asynchronous operations under the hood.
        2. async:
            1. The async keyword is used to declare an asynchronous function.
            2. Async functions are functions that are instances of the AsyncFunction constructor.
            3. Unlike normal functions,async functions always return a promise.
            4. Normal function:
                example:
                    function greet() {
                        return "Hello";
                    }
                    greet(); 
                    // "Hello"
            5. Async function:
                example:
                    async function greet() {
                        return "Hello";
                    }
                    greet(); 
                    // Promise {<fulfilled>: "Hello" }
            6. If you don't explicitly return a promise from an async function, the return value is automatically wrapped in a resolved promise.
            7. Now returning a promise:
                example:
                    async function greet() {
                        return Promise.resolve("Hello");
                    }
                    greet(); 
                    // Promise {<fulfilled>: "Hello" }
                But to get the actual value "Hello", we need to use .then() or await.
                example:
                    greet().then(value => {
                        console.log(value); 
                    });
                    // "Hello"
            8. But the real power of async functions comes from the await keyword.
        3. await:
            1. await keyword can be put infront of any async promise based function to pause your code until that promise settles and return its result.
            2. await only works inside async functions. Can't be used in normal functions or in the global scope.
            3. Example:
                async function greet() {
                    let promise = new Promise((resolve, reject) => {
                        setTimeout(() => resolve("Hello"), 1000);
                    });
                    let result = await promise; // wait until the promise resolves (*)
                    console.log(result); // "Hello"
                }
                greet();
            4. In above example, the code execution pauses at line marked (*) until the promise settles and then resumes with the resolved value assigned to result variable.
            5. This allows us to write code that looks synchronous but is actually asynchronous under the hood.
            6. Until the greet() is concerned it would continue only after 1 second when the promise resolves, but other code outside greet() can continue executing without being blocked.
        4. Chainging promises vs async/await:
            Example: 
                const promise = $.get("/api/user/1");
                async function loadData() {
                    try {
                        const user = await promise;
                        const posts = await $.get(`/api/user/${user.id}/posts`);
                        const comments = await $.get(`/api/post/${posts[0].id}/comments`);
                        const likes = await $.get(`/api/comment/${comments[0].id}/likes`);

                        alert("All data loaded!");
                    } catch (err) {
                        console.error("Something went wrong:", err);
                    }
                }
                loadData();
        5. *** Sequential vs concurrent vs parallel execution:
            1. It's very important as you might be unknowingly slowing down your code.
            2. Sequential execution:
                1. Each asynchronous operation waits for the previous one to complete before starting.
                2. Example:
                    function resolveHello() {
                        return new Promise((resolve) => {
                            setTimeout(() => resolve("Hello"), 2000);
                        });
                    }
                    function resolveWorld() {
                        return new Promise((resolve) => {
                            setTimeout(() => resolve("World"), 1000);
                        });
                    }
                    async function sequentialStart() {
                        const hello = await resolveHello();
                        console.log(hello); 
                        // "Hello" after 2 seconds
                        const world = await resolveWorld();
                        console.log(world); 
                        // "World" 1 second later
                    }
                    sequentialStart();
                3. Logs 'Hello World', Total time taken: 3 seconds.
            3. Concurrent execution:
                1. Asynchronous operations are started at the same time and we wait for all of them to complete.
                2. Example:
                    function resolveHello() {
                        return new Promise((resolve) => {
                            setTimeout(() => resolve("Hello"), 2000);
                        });
                    }
                    function resolveWorld() {
                        return new Promise((resolve) => {
                            setTimeout(() => resolve("World"), 1000);
                        });
                    }
                    async function concurrentStart() {
                        const helloPromise = resolveHello();
                        const worldPromise = resolveWorld();

                        const hello = await helloPromise;
                        console.log(hello); 
                        // "Hello" after 2 seconds
                        const world = await worldPromise;
                        console.log(world); 
                        // "World" at the same time as "Hello"
                    }
                    concurrentStart();
                3. Logs 'Hello World', Total time taken: 2 seconds.
                4. *** Now this is what we want to be doing when we load parts of a page, concurrently fire off all your requests and then display the UI as per your requirement by awaiting in the right order.
            4. Parallel execution:
                1. Similar to concurrent execution but uses multiple threads to execute asynchronous operations in parallel.
                2. JavaScript is single threaded so parallel execution is not natively possible.
                3. However, web workers can be used to achieve parallelism in JS.
                4. Example:
                    function parallel() {
                        Promise.all([
                            (async () => console.log(await resolveHello()))(), // Logs "Hello" after 2 seconds
                            (async () => console.log(await resolveWorld()))() // Logs "World" after 1 second
                        ]);
                    }
                    parallel();
                    => Logs 'World' 'Hello', 
                    => Total time taken: 2 seconds.
                5. If we want to await before Promise.all() then we can add await infront of Promise.all() call. Example:
                    async function parallel() {
                        await Promise.all([
                            (async () => console.log(await resolveHello()))(), // Logs "Hello" after 2 seconds
                            (async () => console.log(await resolveWorld()))() // Logs "World" after 1 second
                        ]);
                        console.log('All done');
                    }
                    parallel();
                    => Logs 'World' 'Hello' 'All done', 
                    => Total time taken: 2 seconds.
        6. Summary for interview:
            1. The async and await Keywords enable asynchronous, promise-based behaviours to be written in a cleaner style, avoiding the need to explicitly configure promise chains.
            2. async-await introduced in ES2017(ES8).
            3. async keyword - returns a promise.
            4. await keyword - pause execution till the promise is resolved or rejected. 
            5. sequential vs concurrent vs parallel execution.
    11. Events and Event Loop: 4 Lectures:
        1. L1: recap about async programming, different parts, synchronous code snippet
        2. L2: setTimeout
        3. L3: Promise
        4. L4: Combination of all the above.
        ==================================================================================
        1. Async JS recap:
            1. JS is synchronous, single threaded, blocking language.
            2. To make async programming possible, JS alone isn't enough. We also need a web browser. This entire model is known as the JavaScript Runtime Environment.
        2. JS runtime environment: It consists of:
            1. JS Engine
                1. Memory Heap: Whenever you declare variables, objects, functions etc, they are stored in the memory heap.
                2. Call Stack: Where the code is executed. It follows LIFO(Last In First Out) order.
                3. Example: Chrome's V8 engine
            2. Browser's web APIs: eg: DOM, AJAX, setTimeout, etc.
                1. These are APIs provided by the browser to perform certain tasks.
                2. These APIs are not part of JS itself. Browser provides these & JS has access to them.
                3. eg: DOM manipulation, making network requests, timers etc.
            3. Callback/Task/Message Queue:
                1. This is where the async callbacks are queued up to be executed.
                2. When async operations complete, their callbacks are added to this queue.
                3. FIFO(First In First Out) order.
            4. Event Loop:
                1. It has only one job, to check of call stack is empty and if there are any pending callbacks in the callback queue.
                2. If call stack is empty, it pushes the first callback from the callback queue to the call stack for execution.
                3. This process continues indefinitely.
        3. Synchronous code execution:
            1. Example:
                console.log("Start");
                console.log("Middle");
                console.log("End");
            2. The thread of executoin starts from the global scope and goes line by line. So global function is pushed to call stack first.
            3. Now, first line console.log("Start") is executed. This logs "Start" to the console. After this line is executed, it is popped off the call stack.
            4. Next line console.log("Middle") is executed. This logs "Middle" to the console. After this line is executed, it is popped off the call stack.
            5. Next line console.log("End") is executed. This logs "End" to the console. After this line is executed, it is popped off the call stack.
            6. Now the call stack is empty and there are no pending callbacks in the callback queue.
        4. Asynchronous code execution with setTimeout:
            1. Example: let's say log() take 1sec to execute
                console.log("Start");
                setTimeout(() => {
                    console.log("Middle");
                }  , 2000);
                console.log("End");
            2. The thread of executoin starts from the global scope and goes line by line. So global function is pushed to call stack first.
            3. Now, first line console.log("Start") is executed. This logs "Start" to the console. After this line is executed, it is popped off the call stack.
            4. Then setTimeout(callbackFn, 2000) is executed & entry is made in callback stack, since setTimeout is a web API provided by the browser it is offloaded to the browser's web API environment and popped off the call stack. The timer starts counting down from 2000ms.
            5. Next line console.log("End") is executed. This logs "End" to the console. After this line is executed, it is popped off the call stack.
            6. Now 2sec have passed, the timer is done. The callback function is added to the callback queue.
            7. Event loop checks if call stack is empty. It is empty, so it pushes the callback function from the callback queue to the call stack.
            8. The callback function is executed, which logs "Middle" to the console. After this line is executed, it is popped off the call stack.
            9. Now the call stack is empty and there are no pending callbacks in the callback queue.
            10 *** Web API don't/can't push callbacks to the call stack directly. They can only add them to the callback queue. It is the event loop that pushes callbacks from the callback queue to the call stack when the call stack is empty. As JS is single threaded, only one thing can happen at a time & if web API could push callbacks directly to the call stack, it could interrupt the currently executing code.
            11. Even though function reference is what callback queue holds, when event loop pushes it to call stack, it is invoked/executed.
            12. Logs:
                Start
                End
                Middle
        5. *** What happens when the timeout duration is 0ms? (Imp interview Qn)
            1. Example:
                console.log("Start");
                setTimeout(() => {
                    console.log("Middle");
                }, 0);
                console.log("End");
            2. Till log("First") logic is same as above example.
            3. When setTimeout(callbackFn, 0) is executed & entry is made in callback stack, since setTimeout is a web API provided by the browser it is offloaded to the browser's web API environment and popped off the call stack. The timer starts counting down from 0ms. So timer is done immediately & the callback function is added to the callback queue.
            4. When step 3 is happening, meanwhile flow goes to next line console.log("End") & it's sent to call stack.
            5. Now since call stack is not empty, event loop can't push the callback function from the callback queue to the call stack yet.
            6. After console.log("End") is executed, it is popped off the call stack.
            7. Now event loop sees that call stack is empty, so it pushes the callback function from the callback queue to the call stack.
            8. The callback function is executed, which logs "Middle" to the console. After this line is executed, it is popped off the call stack.
            9. Now the call stack is empty and there are no pending callbacks in the callback queue.
            10. As you see a timeout of 0ms doesn't mean the callback will be executed immediately. It will be executed only after the current synchronous code is executed completely and the call stack is empty. It has to wait for it's turn, & the timeout duration is the minimum time to wait before the callback can be added to the callback queue.
            11. Logs:
                Start
                End
                Middle
        6. Asynchronous code execution with Promises:
            1. Example:
                console.log("Start");
                const promise = fetch("https://api.example.com/data");
                promise.then(value => {
                    console.log("Middle, Promise value: ", value);
                });
                console.log("End");
            2. In above example, fetch() is a web API provided by the browser to make network requests(like, get post, put, delete, patch, options etc). It returns a promise.
            3. To understand promise-based code snippet, we also need 
                1. memory heap & 
                2. microtask queue.
            4. Knowing log() function takes 1ms to execute.
            5. The thread of executoin starts, global function is pushed to call stack first.
            6. Now, first line console.log("Start") is executed. This logs "Start" to the console. After this line is executed, it is popped off the call stack.
            7. Next line const promise = fetch("https://api.example.com/data") is executed. The fetch() web API is offloaded to the browser's web API environment to make the network request. 
            8. Fetch api has started in background, let say API takes 2000ms to fetch the data. Now unlike setTimeout, fetch() leaves behind a promise object in JS memory heap. The promise will have a promise value and we can attach success and failure callbacks to it using .then() and .catch() methods respectively.
            9. Fetch() api has consequences in both browser's web API environment and JS memory heap.
            10. While API call is being made, you can see that call stack is empty once again, means the thread of execution is now at next line.
            11. At 3ms, promise.then(cb) is pushed to call stack and it gets executed. .then() function has only one job, to push it's argument into the fulfillment array of the promise object in memory heap. So now fulfillment array of the promise object has one callback function.
            12. Now at 4ms, console.log("End") is pushed to call stack and it gets executed. This logs "End" to the console. After this line is executed, it is popped off the call stack.
            13. Now at 2004ms, the fetch() api call is complete. The promise is fulfilled with the fetched data as it's value, now api fetch will set that value as the promise value in memory heap in JS.
            14. ** Here is the cool thing, once the promise value is updated, JS will automatically execute all the callbacks in the fulfillment array of the promise object.
            15. Here is a thing, the callback function needs to be pushed to callaback stack for execution, but JS can't directly push the callback function to call stack as it would leave to chaos if it interrupts currently executing code. So JS uses microtask queue(Callback function passed to microtask queue along with promise value) to solve this problem. 
            16. Event loop checks if call stack is empty. It is empty, so it pushes the first callback from the microtask queue to the call stack for execution.
            17. The callback function is executed, which logs "Middle, Promise value ", value to the console. After this line is executed, it is popped off the call stack.
            18. Now the call stack is empty and there are no pending callbacks in the callback queue & microtask queue & memory is also garbage collected.
            19. Logs:
                Start
                End
                Middle, Promise value: fetchedValue
            20. Similar thing would have happend if the promise was rejected, but in that case the failure callback would have been added to the rejection array of the promise object.
        7. Why 2 Queues(Callback queue & Microtask queue)? Answered below.
        8. *** Async setTimeout + Promise code execution:
            1. Example:
                setTimeout(() => {
                    console.log("First");
                }, 0);

                const promise = fetch("https://api.example.com/data");
                promise.then(value => {
                    console.log("Second, Promise value: ", value);
                });

                while(let i = 0; i < 1e9; i++) {
                    // Simulating a blocking operation. Let say for 3 seconds
                }

                console.log("Third");
            2. Code execution starts, global function is pushed to call stack first.
            3. At 1ms, setTimeout(callbackFn, 0) is executed & entry is made in callback stack, since setTimeout is a web API provided by the browser it is offloaded to the browser's web API environment and popped off the call stack. The timer starts counting down from 0ms. So timer is done immediately & the callback function is added to the callback queue. Callback function thinks it will soon be added to call stack for execution, but it has to wait for it's turn as there are still statements to execute in the current synchronous code in global scope.
            4. At 2ms, const promise = fetch("https://api.example.com/data") is executed. The fetch() web API is offloaded to the browser's web API environment to make the network request. Fetch api has started in background, let say API takes 2000ms to fetch the data. Now unlike setTimeout, fetch() leaves behind a promise object in JS memory heap. The promise will have a promise value and we can attach success and failure callbacks to it using .then() and .catch() methods respectively. Fetch() api has consequences in both browser's web API environment and JS memory heap. While this is happening in backgroud, thread execution is at next line, so callback function has to wait for it's turn.
            5. At 3ms, promise.then(cb) is pushed to call stack and it gets executed. .then() function has only one job, to push it's argument into the fulfillment array of the promise object in memory heap. So now fulfillment array of the promise object has one callback function.
            6. Now at 4ms, while loop is pushed to call stack and it gets executed. This is a blocking operation which takes 3 seconds to complete. During this time, the API has fetched it's data and promise value is now updated in memory heap,  So now callback function in fulfillment array needs to be executed. The function needs to be pushed to call stack for execution, but as we know that JS can't directly push the callback function to call stack as it would leave to chaos if it interrupts currently executing code. So JS uses microtask queue(Callback function passed to microtask queue along with promise value). But since call stack is not empty yet(while loop running), event loop can't push the callback function from microtask queue to call stack yet.
            7. Now callback queue & microtask queue both have items to be pushed to call stack, however call stack is still not empty(since while loop is still running). So event loop is still waiting.
            8. At 3004ms, while loop execution is complete, it is popped off the call stack.
            9. Now can callback functions execute? NO. There is one more line to execute in the current synchronous code first.
            10. At 3005ms, console.log("Third") is pushed to call stack and it gets executed. This logs "Third" to the console. After this line is executed, it is popped off the call stack.
            11. Now finally we have no more code to execute & call stack is empty. Both queues have callback functions waiting to be pushed to call stack. Which means event loop can now push an item from the queue onto the stack.
            12. Now the question is which item to push first? Callback queue item or microtask queue item? If we think normally , setTimeout was called first, so it's callback should be pushed first, as it's waiting there for around 3000ms. But that's not how JS works.
            13. *** JS gives priority to microtask queue over callback queue. So event loop pushes the callback function from microtask queue to call stack first.
            14. The callback function is executed, which logs "Second, Promise value ", value to the console. After this line is executed, it is popped off the call stack.
            15. Now event loop sees that call stack is empty again, so it pushes the first callback from the callback queue to the call stack for execution.
            16. The callback function is executed, which logs "First" to the console. After this line is executed, it is popped off the call stack.
            17. Now the call stack is empty and there are no pending callbacks in the callback queue & microtask queue & memory is also garbage collected.
            18. Logs:
                Third
                Second, Promise value: fetchedValue
                First
            19. When comes to event loop it has 2 main tasks:
                1. Check if call stack is empty. If call stack is empty, push the first callback from the microtask queue to the call stack for execution.
                2. If microtask queue is also empty, push the first callback from the callback queue to the call stack for execution & repeat this forever.
            20. Microtask Queue always gets: Promises (then/catch/finally) and MutationObserver callbacks.
            21. Callback Queue gets: setTimeout, setInterval, DOM events, network callbacks, and all other asynchronous Web API callbacks.
*/

// async function greet() {
//     let promise = new Promise((resolve, reject) => {
//         setTimeout(() => resolve("Hello"), 5000);
//     });
//     let result = await promise; 
//     // wait until the promise resolves (*)
//     console.log(result); // "Hello"
// }
//  greet();
