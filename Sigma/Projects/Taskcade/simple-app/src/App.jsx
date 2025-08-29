import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { FaCheck } from "react-icons/fa6";
import Navbar from './components/Navbar'
import Button from './components/Button'
import Card from './components/Card';

function App() {

  const [task, setTask] = useState('')
  const [list, setList] = useState([])
  const [show, setShow] = useState(true)



  useEffect(() => {
    let listData = localStorage.getItem('taskList')
    if (listData) {
      let newList = JSON.parse(listData)
      setList(newList)
    }
  }, [])

  useEffect(() => {
    if (list.length > 0) localStorage.setItem('taskList', JSON.stringify(list))
  }, [list])



  const handleChange = (e) => {
    setTask(e.target.value)
  }

  const handleAdd = () => {
    const newTask = { id: uuidv4(), task, isDone: false }
    setList([...list, newTask])
    setTask('')
  }

  const toggleDone = () => {
    setShow(!show)
  }



  return (
    <>

      <div className="h-screen bg-indigo-300">

        <Navbar />

        <div className='w-[90%] md:w-2/5 h-[85%] mx-auto my-5 md:my-4 rounded-xl bg-indigo-200'>

          <h1 className='pt-3 pb-2 text-center text-2xl font-semibold text-indigo-600'>Taskcade - Level up your productivity</h1>



          <h2 className='px-5 text-lg font-semibold'>Add New Task</h2>

          <div className="flex gap-3 justify-center py-3">

            <input type="text" value={task} onChange={handleChange} className='w-3/4 h-8 px-2 rounded-lg bg-indigo-100' />

            <Button text={<FaCheck />} action={handleAdd} current={task} />

          </div>



          <div className='flex items-center mt-1 mb-3'>

            <input type="checkbox" id='finish' onChange={toggleDone} checked={show} className='ml-5 mr-3 cursor-pointer' />

            <label htmlFor="finish" className='cursor-pointer'>Show Completed Tasks</label>

          </div>



          <div className="w-[90%] h-[2px] mx-auto bg-indigo-300"></div>



          <h2 className='my-3 px-5 text-lg font-semibold'>Your Task List</h2>

          <div className="flex flex-col gap-4 md:gap-2.5 w-[90%] h-[64%] md:h-[52%] mx-auto py-2 overflow-y-scroll rounded-lg bg-indigo-100">

            {list.length == 0 && <div className='flex justify-center items-center w-full h-full text-indigo-300'>No tasks to complete. You're all caught up!</div>}

            {list.map(item => {
              return (show || !item.isDone) && <Card key={item.id} current={item} task={task} setTask={setTask} list={list} setList={setList} />
            })}

          </div>

        </div>

      </div>

    </>
  )
}

export default App
