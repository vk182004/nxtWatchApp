import {Component} from 'react'
import {Link} from 'react-router-dom'
import AppContext from '../../context/AppContext'
import * as S from './styledComponents'

class NotFound extends Component {
  render() {
    return (
      <AppContext.Consumer>
        {value => {
          const {backgroundTheme} = value
          const isDarkTheme = backgroundTheme === 'dark'

          return (
            <S.NotFoundContainer isDarkTheme={isDarkTheme}>
              <S.NotFoundImage
                src={
                  isDarkTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
                }
                alt="not found"
              />
              <S.NotFoundTitle>Page Not Found</S.NotFoundTitle>
              <S.NotFoundText>
                We are sorry, the page you requested could not be found.
              </S.NotFoundText>
              <Link to="/">
                <S.HomeButton type="button">Go to Home</S.HomeButton>
              </Link>
            </S.NotFoundContainer>
          )
        }}
      </AppContext.Consumer>
    )
  }
}

NotFound.contextType = AppContext

export default NotFound
