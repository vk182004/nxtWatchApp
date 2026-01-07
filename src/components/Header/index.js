import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {FiSun, FiMoon} from 'react-icons/fi'
import AppContext from '../../context/AppContext'
import * as S from './styledComponents'

const Header = props => {
  const onConfirmLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <AppContext.Consumer>
      {value => {
        const {backgroundTheme, changeBackgroundTheme} = value
        const isDarkTheme = backgroundTheme === 'dark'

        const websiteLogo =
          backgroundTheme === 'light'
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'

        return (
          <S.NavHeader isDarkTheme={isDarkTheme}>
            <S.NavContent>
              <Link to="/">
                <S.WebsiteLogo src={websiteLogo} alt="website logo" />
              </Link>

              <S.HeaderRightSection>
                <S.ThemeButton
                  type="button"
                  data-testid="theme"
                  onClick={changeBackgroundTheme}
                  isDarkTheme={isDarkTheme}
                >
                  {isDarkTheme ? <FiSun size={24} /> : <FiMoon size={24} />}
                </S.ThemeButton>

                <S.ProfileImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />

                <Popup
                  modal
                  trigger={
                    <S.LogoutButton type="button" isDarkTheme={isDarkTheme}>
                      Logout
                    </S.LogoutButton>
                  }
                  className="popup-content"
                >
                  {close => (
                    <S.LogoutPopupContainer>
                      <S.PopupText>
                        Are you sure, you want to logout?
                      </S.PopupText>

                      <S.PopupButtons>
                        <S.CancelButton type="button" onClick={() => close()}>
                          Cancel
                        </S.CancelButton>

                        <S.ConfirmButton
                          type="button"
                          onClick={onConfirmLogout}
                        >
                          Confirm
                        </S.ConfirmButton>
                      </S.PopupButtons>
                    </S.LogoutPopupContainer>
                  )}
                </Popup>
              </S.HeaderRightSection>
            </S.NavContent>
          </S.NavHeader>
        )
      }}
    </AppContext.Consumer>
  )
}

export default withRouter(Header)
