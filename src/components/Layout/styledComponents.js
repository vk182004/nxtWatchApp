import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const MainContent = styled.div`
  display: flex;
  min-height: calc(100vh - 80px);

  @media (max-width: 767px) {
    flex-direction: column;
    min-height: calc(100vh - 60px);
  }
`

export const Content = styled.div`
  flex-grow: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  @media (max-width: 767px) {
    padding: 15px;
  }
`
