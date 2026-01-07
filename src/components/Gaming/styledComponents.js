import styled from 'styled-components'

export const GamingContainer = styled.div`
  min-height: 100vh;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const GamingHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  margin-bottom: 25px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#f1f5f9')};
  border-radius: 8px;
`

export const GamingIconContainer = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${props => (props.isDarkTheme ? '#475569' : '#e2e8f0')};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
`

export const GamingTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 600;
  margin: 0;
`

export const GamingVideosList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;

  @media (max-width: 767px) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }
`

export const GamingVideoItem = styled.li`
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`

export const GamingThumbnail = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 15px;

  @media (max-width: 767px) {
    height: 200px;
  }
`

export const GamingVideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 10px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

export const GamingViews = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;
`

export {
  LoaderContainer,
  FailureView,
  FailureImage,
  RetryButton,
} from '../Home/styledComponents'
