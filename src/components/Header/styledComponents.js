import styled from 'styled-components'

export const NavHeader = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80px;
  padding: 0 25px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
  box-shadow: 0px 1px 10px rgba(0, 0, 0, 0.1);
`

export const NavContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
`

export const WebsiteLogo = styled.img`
  width: 130px;
  height: 32px;
`

export const HeaderRightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
`

export const ProfileImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`

export const ThemeButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  outline: none;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${props => (props.isDarkTheme ? '#475569' : '#f1f5f9')};
  }
`

export const LogoutButton = styled.button`
  padding: 8px 20px;
  border-radius: 4px;
  font-family: 'Roboto';
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid;
  outline: none;
  background-color: transparent;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#3b82f6')};
  border-color: ${props => (props.isDarkTheme ? '#ffffff' : '#3b82f6')};
  transition: all 0.3s;

  &:hover {
    background-color: ${props => (props.isDarkTheme ? '#ffffff' : '#3b82f6')};
    color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  }
`

export const LogoutPopupContainer = styled.div`
  padding: 30px;
  background-color: #ffffff;
  border-radius: 8px;
  text-align: center;
  min-width: 350px;
`

export const PopupText = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: #212121;
  margin-bottom: 30px;
`

export const PopupButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
`

export const CancelButton = styled.button`
  padding: 10px 25px;
  border-radius: 4px;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  min-width: 100px;
  border: none;
  outline: none;
  background-color: #e2e8f0;
  color: #475569;
  transition: background-color 0.3s;

  &:hover {
    background-color: #cbd5e1;
  }
`

export const ConfirmButton = styled.button`
  padding: 10px 25px;
  border-radius: 4px;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  min-width: 100px;
  border: none;
  outline: none;
  background-color: #3b82f6;
  color: #ffffff;
  transition: background-color 0.3s;

  &:hover {
    background-color: #2563eb;
  }
`
