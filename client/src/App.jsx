import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {gql} from "@apollo/client"
import {useQuery} from "@apollo/client/react"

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

function App() {
  const {data: getUsersData, error: getUsersError, loading: getUserLoading} = useQuery(GET_USERS)
  const {data: getUserByIdData, error: getUserByIdError, loading: getUserByIdLoading} = useQuery(
    GET_USER_BY_ID, {variables: {id: '2'}})
  const [count, setCount] = useState(0)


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
        {getUsersData?.getUsers?.map((user, key)=> {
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
