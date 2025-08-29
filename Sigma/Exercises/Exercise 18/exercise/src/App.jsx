import { useState, useEffect, useRef } from 'react'
import './App.css'
import logo from './assets/react.svg'

function App() {
  const [press, setpress] = useState(false)
  const [data, setdata] = useState([])
  const first = useRef(true)

  useEffect(() => {

    if (first.current) {
      first.current = false
      return
    }

    else {
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(ans => ans.json())
        .then(values => setdata(values))
        .then(() => console.log(data))
    }

  }, [press])

  return (
    <>

      <div className="nav">

        <img src={logo} alt="logo" />

        <ul>
          <li>Home</li>
          <li>Products</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>

        <div onClick={() => { setpress(true) }} className='btn'>Fetch Cards</div>

      </div>

      <div className="cardlist">

        {data.map(val => {
          return <div key={val.id} className="card">
            <img src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="user" />

            <div>
              <div> <span>ID :</span> {val.id}</div>
              <div> <span>User ID :</span> {val.userId}</div>
              <div> <span>Title :</span> {val.title}</div>
              <div> <span>Body :</span> {val.body}</div>
            </div>

          </div>
        })}

      </div>

    </>
  )
}

export default App
