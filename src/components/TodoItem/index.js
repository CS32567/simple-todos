import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  state = {
    isEditing: false,
    editedTitle: '',
  }

  onClickEdit = () => {
    const {todoDetails} = this.props

    this.setState({
      isEditing: true,
      editedTitle: todoDetails.title,
    })
  }

  onChangeEditedTitle = event => {
    this.setState({
      editedTitle: event.target.value,
    })
  }

  onClickSave = () => {
    const {todoDetails, updateTodoTitle} = this.props
    const {editedTitle} = this.state

    if (editedTitle.trim() !== '') {
      updateTodoTitle(todoDetails.id, editedTitle)
    }

    this.setState({
      isEditing: false,
    })
  }

  render() {
    const {todoDetails, deleteTodo, toggleTodoCompletion} = this.props

    const {id, title, isCompleted} = todoDetails
    const {isEditing, editedTitle} = this.state

    const titleClassName = isCompleted ? 'title completed-title' : 'title'

    return (
      <li className="todo-item">
        <div className="todo-content">
          <input
            type="checkbox"
            className="checkbox"
            checked={isCompleted}
            onChange={() => toggleTodoCompletion(id)}
          />

          {isEditing ? (
            <input
              type="text"
              className="edit-input"
              value={editedTitle}
              onChange={this.onChangeEditedTitle}
            />
          ) : (
            <p className={titleClassName}>{title}</p>
          )}
        </div>

        <div className="buttons-container">
          {isEditing ? (
            <button
              type="button"
              className="save-btn"
              onClick={this.onClickSave}
            >
              Save
            </button>
          ) : (
            <button
              type="button"
              className="edit-btn"
              onClick={this.onClickEdit}
            >
              Edit
            </button>
          )}

          <button
            type="button"
            className="delete-btn"
            onClick={() => deleteTodo(id)}
          >
            Delete
          </button>
        </div>
      </li>
    )
  }
}

export default TodoItem
