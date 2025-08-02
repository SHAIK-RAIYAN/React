/*Forms in React
The standard way with Forms is to use Controlled Components. So we make React state to be
the "single source of truth". */

/*In HTML, form elements such as <input>, <textarea>, and typically maintain
their own state and update it based on user input. In React, mutable state is typically kept in
the state property of components, and only updated with setState() */
import './App.css'
import Form from './components/Form'
import MultipleInputForm from './components/MultipleInputForm'
import CommentsForm from './components/CommentsForm'
import Counter from './components/Counter'


function App() {

  return (
    <>
      {/* <Form/> */}
      {/* <MultipleInputForm/> */}
      {/* <CommentsForm/> */}

      <Counter/>

    </>
  )
}

export default App
