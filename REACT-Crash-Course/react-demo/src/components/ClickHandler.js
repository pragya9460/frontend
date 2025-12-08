export const ClickHandler = () => {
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