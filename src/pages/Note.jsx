import React, { useState } from 'react'
import Card from '../components/Card'
import Navbar from '../components/Navbar'

const Note = () => {

    const [taskTitle, setTaskTitle] = useState('')
    const [taskArray, setTaskArray] = useState([])

    const deleteNote = (idx) => {
        const copyArray = [...taskArray]
        copyArray.splice(idx, 1)
        setTaskArray(copyArray)
    }

    return (
        <div>
            <Navbar />
            <div className='flex bg-black h-screen overflow-y-hidden border-t-2'>
            <div className='w-1/2 m-10 '>
                <h1 className='text-5xl font-bold'>Add your task</h1>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    const copyArray = [...taskArray]
                    if (!taskArray.includes(taskTitle)) {
                        copyArray.push(taskTitle)
                    }
                    if (taskArray.includes(taskTitle)) {
                        alert('!! Task already exists !!')
                    }
                    setTaskArray(copyArray)
                    console.log(taskArray)
                }} className='mt-10 flex flex-col gap-5'>
                    <p className='text-2xl font-semibold'>Enter Task</p>
                    <input value={taskTitle} onChange={(e) => {
                        setTaskTitle(e.target.value)
                    }} className='border-2 rounded w-full px-5 py-3' type="text" />
                    <button className='bg-gray-600 w-fit px-4 py-2 text-xl font-semibold rounded active:scale-95 transition'>Add Task</button>
                </form>
            </div>
            <div className='w-1/2 border-l-2 p-10 '>
                <h1 className='text-5xl font-bold'>Your Tasks</h1>
                <div className='flex flex-wrap gap-10 overflow-auto h-full mt-10 '>
                    {taskArray.length != 0 ? taskArray.map((elem, idx) => {
                        return <Card title={elem} idx={idx} deleteNote={deleteNote} />
                    }) : <p className='text-2xl !text-red-400 font-semibold'>No Tasks Available</p>}
                </div>
            </div>
        </div>
        </div>
    )
}

export default Note