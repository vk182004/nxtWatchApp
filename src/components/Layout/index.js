import {Component} from 'react'
import Header from '../Header'
import Sidebar from '../Sidebar'
import AppContext from '../../context/AppContext'
import * as S from './styledComponents'

class Layout extends Component {
  render() {
    const {children} = this.props
    return (
      <AppContext.Consumer>
        {value => {
          const {backgroundTheme} = value
          const isDarkTheme = backgroundTheme === 'dark'

          return (
            <S.AppContainer isDarkTheme={isDarkTheme}>
              <Header />
              <S.MainContent>
                <Sidebar />
                <S.Content>{children}</S.Content>
              </S.MainContent>
            </S.AppContainer>
          )
        }}
      </AppContext.Consumer>
    )
  }
}

export default Layout
