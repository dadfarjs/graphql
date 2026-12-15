import { useState, useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {gql} from "@apollo/client"
import {useMutation, useQuery} from "@apollo/client/react"

const GET_USERS = gql`
query GetUsers {
  getUsers {
    id
    name
    age
    isMarried
  }
}
`
const GET_USER_BY_ID = gql`
query GetUserById($id: ID!) {
  getUserById(id: $id) {
    id
    name
    age
    isMarried
  }
}
`
const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      name
    }
  }
`

function App() {
  const {data: getUsersData, error: getUsersError, loading: getUserLoading, refetch } = useQuery(GET_USERS)
  const {data: getUserByIdData, error: getUserByIdError, loading: getUserByIdLoading} = useQuery(
    GET_USER_BY_ID, {variables: {id: '2'}})
  const [createUser ] = useMutation(CREATE_USER)
  let userDataMap = getUsersData?.getUsers

  const [count, setCount] = useState(0)
  const [isMarried, setIsMarried] = useState(true)


  const refName = useRef('')
  const refAge = useRef('')

  const handleCreateUser = async () => {
    const newUser = {
      name: refName.current?.value,
      age: Number(refAge.current?.value),
      isMarried: Boolean(isMarried)
    }

    try {
      await createUser({ variables: newUser })
      await refetch()
    } catch (error) {
      console.error('Failed to create user:', error)
    }
  }

  if (getUserLoading) return <p>Data loading...</p>

  if(getUsersError) return <p>Error: {getUsersError.message}</p>
  if(getUserByIdError) return <p>Error Id: {getUserByIdError.message}</p>


  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>

          <div style={{display: 'flex', 'flex-direction': 'column', gap: '.6rem', 'margin-top': '1rem', 'margin-bottom': '1rem'}}>
            <div style={{display: 'flex', 'align-item': 'center', gap: '.8rem'}}>
              <label htmlFor="form-name">Name:</label>
            <input type="input" id="form-name" name="name" ref={refName} />
            </div>
            <div style={{display: 'flex', 'align-item': 'center', gap: '.8rem'}}>
              <label htmlFor="form-age">Age:</label>
            <input type="input" id="form-age" name="age" ref={refAge} />
            </div>
            <div style={{display: 'flex', 'align-item': 'center', gap: '.8rem'}}>
              <label>Married: <input type="radio" name="isMarried" checked={isMarried} onChange={()=>setIsMarried(true)} /></label>
              <label>Single: <input type="radio" name="isMarried" checked={!isMarried} onChange={()=>setIsMarried(false)} /></label>
            </div>
            
        <button
          type="button"
          className="counter"
          onClick={() => handleCreateUser()}
        >
          Create User
        </button>
          </div>

          <h2>User</h2>
          <div>
          {
            getUserByIdLoading ? (<p>Loading user</p>): (<>
            <p>{getUserByIdData?.getUserById?.name}</p>
            <p>{getUserByIdData?.getUserById?.age}</p>
            </>)
          }
          </div>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
      <h1>Users</h1>
      <div>
        {userDataMap?.map((user, key)=> {
          return (
            <div key={key}>
              <p>Name: {user.name}</p>
              <p>Age: {user.age}</p>
              <p>Is this user married: {user.isMarried ? 'Yes' : 'No'}</p>
            </div>
          )
        })}
      </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
