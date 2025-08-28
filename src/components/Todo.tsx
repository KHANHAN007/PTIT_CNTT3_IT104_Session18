import React from 'react'

type Job = {
    id: number,
    name: string,
    completed: boolean
}
function Todo() {
    const InitialState = {
        jobs: [
            {
                id: 1,
                name: 'Công việc 1',
                completed: false
            },
            {
                id: 2,
                name: 'Công việc 2',
                completed: false
            }
        ] as Job[],
        nameTask: ""
    }

    const todoReducer = (state: any, action: { type: string, payload?: any }) => {
        switch (action.type) {
            case "Add_Todo":
                return { jobs: [...state.jobs, action.payload] }
            case "Delete_Todo":
                return { jobs: [...state.jobs.filter((item: Job) => item.id !== action.payload)] }
            case "Edit_Todo":
                return { jobs: state.jobs.map((item: Job) => item.id === action.payload.id ? { ...item, name: action.payload.name } : item) }
        }
        return state;
    }
    
    const [state, dispatch] = React.useReducer(todoReducer, InitialState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        state.nameTask = e.target.value;
    }
    const addTodo = () => {
        dispatch({ type: "Add_Todo", payload: { name: state.nameTask, completed: false, id: Date.now() } })

    }

    const handleDelete = (id: number) => {
        dispatch({ type: "Delete_Todo", payload: id })
    }

    const handleEdit = (id: number) => { 
        
    }
    return (
        <div>
            <h1>Ứng dụng todo</h1>
            <input type="text" name="" id="" placeholder='Nhập tên công việc' onChange={handleChange} />
            <button onClick={addTodo}>Thêm công việc</button>

            <ul>
                {state.jobs.map((item:any, index:any) => {
                    return (
                        <li key={item.id}>
                            {item.name}
                            <button onClick={() => { handleDelete(item.id) }}>Xóa</button>
                            <button onClick={() => { }}>Sửa</button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Todo
