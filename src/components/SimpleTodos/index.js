import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
    isCompleted: false,
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
    isCompleted: false,
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    isCompleted: false,
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
    isCompleted: false,
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
    isCompleted: false,
  },
  {
    id: 6,
    title: 'Fix the production issue',
    isCompleted: false,
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
    isCompleted: false,
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
    isCompleted: false,
  },
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    inputValue: '',
  }

  deleteTodo = id => {
    this.setState(prevState => ({
      todosList: prevState.todosList.filter(each => each.id !== id),
    }))
  }

  updateInputValue = event => {
    this.setState({
      inputValue: event.target.value,
    })
  }

  addTodo = () => {
    const {inputValue} = this.state
    const trimmedValue = inputValue.trim()

    if (trimmedValue === '') {
      return
    }

    const words = trimmedValue.split(' ')
    const lastWord = words[words.length - 1]
    const numberOfTodos = parseInt(lastWord, 10)

    let title = trimmedValue
    let count = 1

    if (!Number.isNaN(numberOfTodos) && numberOfTodos > 0) {
      title = words
        .slice(0, words.length - 1)
        .join(' ')
        .trim()
      count = numberOfTodos
    }

    if (title === '') {
      return
    }

    const newTodos = Array.from({length: count}, (_, index) => ({
      id: Date.now() + index,
      title,
      isCompleted: false,
    }))

    this.setState(prevState => ({
      todosList: [...prevState.todosList, ...newTodos],
      inputValue: '',
    }))
  }

  updateTodoTitle = (id, updatedTitle) => {
    this.setState(prevState => ({
      todosList: prevState.todosList.map(eachTodo => {
        if (eachTodo.id === id) {
          return {
            ...eachTodo,
            title: updatedTitle,
          }
        }

        return eachTodo
      }),
    }))
  }

  toggleTodoCompletion = id => {
    this.setState(prevState => ({
      todosList: prevState.todosList.map(eachTodo => {
        if (eachTodo.id === id) {
          return {
            ...eachTodo,
            isCompleted: !eachTodo.isCompleted,
          }
        }

        return eachTodo
      }),
    }))
  }

  render() {
    const {todosList, inputValue} = this.state

    return (
      <div className="app-container">
        <div className="todos-container">
          <h1 className="heading">Simple Todos</h1>

          <div className="add-todo-container">
            <input
              type="text"
              className="todo-input"
              value={inputValue}
              onChange={this.updateInputValue}
              placeholder="Enter todo title"
            />

            <button type="button" className="add-btn" onClick={this.addTodo}>
              Add
            </button>
          </div>

          <ul className="todos-list">
            {todosList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                deleteTodo={this.deleteTodo}
                updateTodoTitle={this.updateTodoTitle}
                toggleTodoCompletion={this.toggleTodoCompletion}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
