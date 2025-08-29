import React from 'react'
import Button from './Button'
import { MdEdit } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";

const Card = ({ current, task, setTask, list, setList }) => {

    const handleCheck = () => {
        let index = list.findIndex(item => {
            return item.id === current.id
        })
        let newList = [...list]
        newList[index].isDone = !newList[index].isDone
        setList(newList)
    }

    const handleEdit = () => {
        if (task.length == 0) {
            setTask(current.task)
            let newList = list.filter(items => {
                return items.id !== current.id
            })
            if (newList.length == 0) localStorage.setItem('taskList', JSON.stringify([]))
            setList(newList)
        }
    }

    const handleDelete = () => {
        let newList = list.filter(items => {
            return items.id !== current.id
        })
        if (newList.length == 0) localStorage.setItem('taskList', JSON.stringify([]))
        setList(newList)
    }



    return (
        <div className='flex justify-between items-center h-fit mx-2 '>

            <div>

                <input type="checkbox" checked={current.isDone} onChange={handleCheck} className='mr-2 cursor-pointer' />

                <label htmlFor={current.id} className={`${current.isDone ? 'line-through' : ''} text-[15px] cursor-pointer`}> {current.task} </label>

            </div>

            <div className='flex gap-2'>

                <Button text={<MdEdit />} action={handleEdit} />

                <Button text={<AiFillDelete />} action={handleDelete} />

            </div>

        </div>
    )
}

export default Card
