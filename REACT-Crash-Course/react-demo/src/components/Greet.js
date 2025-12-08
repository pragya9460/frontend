// function Greet() {
//     return <h1>Hello Pragya!</h1>;
// }

// using arrow function
// const Greet = () => <h1>Hello Pragya!</h1>;
const Greet = (props) => {

    // props.name = "Test"; // This will not change the value of name prop as props are read only & will throw error in strict mode.

    // This one will not work as props is an object & inside jsx we need to use {} to embed js expressions.
    // return <h1>Hello props.name!</h1>;
    // Correct way to use props inside jsx
    return ( 
        <div>
            <h1>
                Hello {props.name}! Your hero name is {props.heroName}.
            </h1>   
            {props.children}
        </div>
    );
}

export default Greet;