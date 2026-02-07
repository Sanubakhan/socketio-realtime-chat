import React, { useState } from 'react'
import JoinChat from './JoinChat'
import ChatUI from './Chat'

const App = () => {
  const [username, setUsername] = useState('')
  const [isJoined, setJoined] = useState(false)

  return (
    <div>
      {!isJoined ? (
        <JoinChat setUsername={setUsername} setJoined={setJoined} />
      ) : (
        <ChatUI username={username} />
      )}
    </div>
  )
}

export default App