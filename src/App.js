import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import AppContext from './context/AppContext'

class App extends Component {
  state = {
    backgroundTheme: 'light',
    savedVideosList: [],
  }

  changeBackgroundTheme = () => {
    this.setState(prevState => ({
      backgroundTheme: prevState.backgroundTheme === 'light' ? 'dark' : 'light',
    }))
  }

  addVideo = video => {
    this.setState(prevState => ({
      savedVideosList: [...prevState.savedVideosList, video],
    }))
  }

  removeVideo = videoId => {
    this.setState(prevState => ({
      savedVideosList: prevState.savedVideosList.filter(
        video => video.id !== videoId,
      ),
    }))
  }

  render() {
    const {backgroundTheme, savedVideosList} = this.state
    return (
      <AppContext.Provider
        value={{
          backgroundTheme,
          changeBackgroundTheme: this.changeBackgroundTheme,
          savedVideosList,
          addVideo: this.addVideo,
          removeVideo: this.removeVideo,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </AppContext.Provider>
    )
  }
}

export default App
