import React from 'react'
import Message from './components/Message'
import Notification from './components/Notification'
import StyledComponent from './components/StyledComponent'


const App = () => {
  const ModifiedMessage = StyledComponent(Message)
  const ModifiedNotification = StyledComponent(Notification)
  return (
    <>
      <ModifiedMessage />
      <ModifiedNotification />
    </>
  )
}

export default App
