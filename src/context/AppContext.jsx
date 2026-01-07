import React from 'react'

const AppContext = React.createContext({
  backgroundTheme: 'light',
  changeBackgroundTheme: () => {},
  savedVideosList: [],
  addVideo: () => {},
  removeVideo: () => {},
})

export default AppContext
