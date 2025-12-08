import './App.css';
import './appStyles.css';
import NAMES from './components/data.json';
import { useState, useTransition } from 'react';
// import { PostForm } from './components/PostForm';
// import { PostList } from './components/PostList';
// import styles from './appStyles.module.css';
// import { Form } from './components/Form';
// import Greet from './components/Greet';
// import { Message } from './components/Message';
// import { ClickHandler } from './components/ClickHandler';
// import { ParentComponent } from './components/ParentComponent';
// import { UserGreeting } from './components/UserGreeting';
// import { NameList } from './components/NameList';
// import { StyleSheet } from './components/StyleSheet';
// import { Inline } from './components/Inline';

function App() {

  // Create a state variable to manage the text input value
  const [query, setQuery] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [isPending, startTransition] = useTransition();
  
  // const changeHandler = (event) => {
  //   setQuery(event.target.value);
  // }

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
    <div className="App">
      {/* <Greet name="Pragya" heroName="Batman" />
      <Greet name="John" heroName="Superman" >
        <button onClick={() => alert('Action clicked!')}>Action</button>
      </Greet>
      <Greet name="Alice" heroName="Wonder Woman"> 
        <p>This is children props!</p>
      </Greet> */}
      {/* <Message /> */}
      {/* <ClickHandler /> */}
      {/* <ParentComponent /> */}
      {/* <UserGreeting /> */}
      {/* <NameList /> */}
      {/* <StyleSheet /> */}
      {/* <Inline />
      <h1 className='error'>Error</h1>
      <h1 className={styles.success}>Success</h1> */}
      {/* <Form /> */}
      {/* <PostList /> */}
      {/* <PostForm /> */}

      {/* {NAMES.map((item) => (
        <p key={item.id}>{item.first_name} {item.last_name}</p>
      ))} */}

      {/* Now apply filter on the names */}
      <input 
        type="text" 
        placeholder="Search names..." 
        value={query}
        onChange={changeHandler}
      />
      {isPending && <h2>Loading list...</h2>}
      {filteredNames.map((item) => (
        <p key={item.id}>{item.first_name} {item.last_name}</p>
      ))}
    </div>
  );
}

export default App;
