import styled from 'styled-components'

export const SidebarContainer = styled.nav`
  width: 250px;
  min-height: calc(100vh - 80px);
  padding: 25px 0;
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  border-right: 1px solid ${props =>
    props.isDarkTheme ? '#475569' : '#e2e8f0'};

  @media (max-width: 767px) {
    width: 100%;
    min-height: auto;
    padding: 15px 0;
    flex-direction: row;
    border-right: none;
    border-bottom: 1px solid ${props =>
      props.isDarkTheme ? '#475569' : '#e2e8f0'};
  }
`

export const NavItemsList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;

  @media (max-width: 767px) {
    display: flex;
    width: 100%;
    justify-content: space-around;
  }
`

export const NavItem = styled.li`
  margin-bottom: 10px;
  width: 100%;

  @media (max-width: 767px) {
    margin-bottom: 0;
    flex: 1;
  }
`

export const SidebarLink = styled.div`
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 12px 25px;
  transition: background-color 0.2s;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
  font-weight: ${props => (props.isActive ? '600' : '400')};

  ${props => {
    if (props.isActive) {
      return props.isDarkTheme
        ? 'background-color: #475569;'
        : 'background-color: #e2e8f0;'
    }
    return 'background-color: transparent;'
  }}

  &:hover {
    ${props => {
      if (props.isActive) {
        return props.isDarkTheme
          ? 'background-color: #475569;'
          : 'background-color: #e2e8f0;'
      }
      return props.isDarkTheme
        ? 'background-color: #475569;'
        : 'background-color: #f1f5f9;'
    }}
  }

  @media (max-width: 767px) {
    flex-direction: column;
    padding: 8px 5px;
    text-align: center;
  }
`

export const SidebarHeading = styled.span`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;

  @media (max-width: 767px) {
    font-size: 12px;
  }
`

export const ContactSection = styled.div`
  margin-top: 30px;

  @media (max-width: 767px) {
    display: none;
  }
`

export const ContactTitle = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const ContactLogos = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
`

export const ContactLogo = styled.img`
  width: 30px;
  height: 30px;
`

export const ContactText = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  line-height: 1.5;
`
