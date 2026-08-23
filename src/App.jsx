import { useEffect, useState } from 'react'
import {
  Button,
  Position,
  EditableText,
  InputGroup,
  Toaster
} from '@blueprintjs/core'

import './App.css'

const AppToaster = Toaster.create({
  position: Position.TOP
})

function App() {
  const [users, setUsers] = useState([])

  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newWebsite, setNewWebsite] = useState('')


  // =========================
  // EDIT EMAIL / WEBSITE
  // =========================

  function onChangeHandler(id, key, value) {

    setUsers((users) => {

      return users.map((user) => {

        return user.id === id
          ? { ...user, [key]: value }
          : user

      })

    })
  }


  // =========================
  // UPDATE USER
  // =========================

  function updateUser(id) {

    // Find the user we want to update
    const user = users.find((user) => user.id === id)

    if (!user) {
      return
    }

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: 'PUT',

      body: JSON.stringify(user),

      headers: {
        'Content-Type': 'application/json; charset=UTF-8'
      }
    })

      .then((response) => response.json())

      .then((data) => {

        // Replace the old user with updated user
        setUsers((users) => {

          return users.map((user) =>
            user.id === id ? data : user
          )

        })

        // Show popup
        AppToaster.show({
          message: 'User Updated',
          intent: 'success',
          timeout: 3000
        })

      })

      .catch((error) => {

        console.error(error)

        AppToaster.show({
          message: 'Failed to update user',
          intent: 'danger',
          timeout: 3000
        })

      })
  }


  // =========================
  // ADD USER
  // =========================

  function addUser() {

    const name = newName.trim()
    const email = newEmail.trim()
    const website = newWebsite.trim()

    if (name && email && website) {

      fetch('https://jsonplaceholder.typicode.com/users', {

        method: 'POST',

        body: JSON.stringify({
          name,
          email,
          website
        }),

        headers: {
          'Content-Type': 'application/json; charset=UTF-8'
        }

      })

        .then((response) => response.json())

        .then((data) => {

          // Add new user to existing users
          setUsers((users) => [...users, data])

          // Show popup
          AppToaster.show({
            message: 'User Added',
            intent: 'success',
            timeout: 3000
          })

          // Clear input fields
          setNewName('')
          setNewEmail('')
          setNewWebsite('')

        })

        .catch((error) => {

          console.error(error)

          AppToaster.show({
            message: 'Failed to add user',
            intent: 'danger',
            timeout: 3000
          })

        })
    }
  }


  // =========================
  // GET USERS
  // =========================

  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/users')

      .then((response) => response.json())

      .then((json) => {
        setUsers(json)
      })

  }, [])


  // =========================
  // UI
  // =========================

  return (

    <div className="App">

      <table className="bp4-html-table modifier">

        <thead>

          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>Email</th>
            <th>Website</th>
            <th>Action</th>
          </tr>

        </thead>


        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td>
                {user.id}
              </td>


              <td>
                {user.name}
              </td>


              <td>

                <EditableText
                  value={user.email}

                  onChange={(value) =>
                    onChangeHandler(
                      user.id,
                      'email',
                      value
                    )
                  }
                />

              </td>


              <td>

                <EditableText
                  value={user.website}

                  onChange={(value) =>
                    onChangeHandler(
                      user.id,
                      'website',
                      value
                    )
                  }
                />

              </td>


              <td>

                <Button
                  intent="primary"
                  onClick={() => updateUser(user.id)}
                >
                  UPDATE
                </Button>


                <Button
                  intent="danger"
                >
                  DELETE
                </Button>

              </td>

            </tr>

          ))}

        </tbody>


        <tfoot>

          <tr>

            <td>
            </td>


            <td>

              <InputGroup
                value={newName}

                onChange={(e) =>
                  setNewName(e.target.value)
                }

                placeholder="Enter Name...."
              />

            </td>


            <td>

              <InputGroup
                value={newEmail}

                onChange={(e) =>
                  setNewEmail(e.target.value)
                }

                placeholder="Enter Email...."
              />

            </td>


            <td>

              <InputGroup
                value={newWebsite}

                onChange={(e) =>
                  setNewWebsite(e.target.value)
                }

                placeholder="Enter Website...."
              />

            </td>


            <td>

              <Button
                intent="success"
                onClick={addUser}
              >
                Add User
              </Button>

            </td>

          </tr>

        </tfoot>

      </table>

    </div>

  )
}

export default App