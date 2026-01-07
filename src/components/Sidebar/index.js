import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import {AiFillHome, AiFillFire} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'
import AppContext from '../../context/AppContext'
import * as S from './styledComponents'

class Sidebar extends Component {
  render() {
    return (
      <AppContext.Consumer>
        {value => {
          const {backgroundTheme} = value
          const {location} = this.props
          const currentPath = location.pathname
          const isDarkTheme = backgroundTheme === 'dark'

          const navItems = [
            {id: 'HOME', path: '/', icon: <AiFillHome />, label: 'Home'},
            {
              id: 'TRENDING',
              path: '/trending',
              icon: <AiFillFire />,
              label: 'Trending',
            },
            {
              id: 'GAMING',
              path: '/gaming',
              icon: <SiYoutubegaming />,
              label: 'Gaming',
            },
            {
              id: 'SAVED',
              path: '/saved-videos',
              icon: <MdPlaylistAdd />,
              label: 'Saved Videos',
            },
          ]

          return (
            <S.SidebarContainer data-testid="sidebar" isDarkTheme={isDarkTheme}>
              <S.NavItemsList>
                {navItems.map(item => (
                  <S.NavItem key={item.id}>
                    <Link to={item.path} style={{textDecoration: 'none'}}>
                      <S.SidebarLink
                        isActive={currentPath === item.path}
                        isDarkTheme={isDarkTheme}
                      >
                        {item.icon}
                        <S.SidebarHeading>{item.label}</S.SidebarHeading>
                      </S.SidebarLink>
                    </Link>
                  </S.NavItem>
                ))}
              </S.NavItemsList>

              <S.ContactSection>
                <S.ContactTitle isDarkTheme={isDarkTheme}>
                  CONTACT US
                </S.ContactTitle>
                <S.ContactLogos>
                  <S.ContactLogo
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                  />
                  <S.ContactLogo
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                  />
                  <S.ContactLogo
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                  />
                </S.ContactLogos>
                <S.ContactText>
                  Enjoy! Now to see your channels and recommendations!
                </S.ContactText>
              </S.ContactSection>
            </S.SidebarContainer>
          )
        }}
      </AppContext.Consumer>
    )
  }
}

Sidebar.contextType = AppContext

export default withRouter(Sidebar)
