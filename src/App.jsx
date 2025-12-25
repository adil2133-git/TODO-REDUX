
import { Provider } from 'react-redux'
import './App.css'
import { store } from './TODO/Store'
import TodoComponent from './Component/TodoComponent'

function App() {

  return (
      <Provider store={store}>
        <TodoComponent />
      </Provider>
  )
}

export default App
