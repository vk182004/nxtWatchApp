import styled from 'styled-components'

export const TrendingContainer = styled.div`
  min-height: 100vh;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const TrendingHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  margin-bottom: 25px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#f1f5f9')};
  border-radius: 8px;
`

export const TrendingIconContainer = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${props => (props.isDarkTheme ? '#475569' : '#e2e8f0')};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
`

export const TrendingTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 600;
  margin: 0;
`

export const TrendingVideosList = styled.ul`
  list-style-type: none;
  padding: 0;
`

export const TrendingVideoItem = styled.li`
  display: flex;
  margin-bottom: 25px;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;

  &:hover {
    transform: translateX(10px);
  }

  @media (max-width: 767px) {
    flex-direction: column;
  }
`

export const TrendingThumbnail = styled.img`
  width: 300px;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 20px;

  @media (max-width: 767px) {
    width: 100%;
    height: 200px;
    margin-right: 0;
    margin-bottom: 15px;
  }
`

export const TrendingVideoDetails = styled.div`
  flex: 1;
  padding: 10px 0;
`

export const TrendingVideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  margin: 0 0 10px 0;
  line-height: 1.4;
`

export const TrendingChannelName = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0 0 8px 0;
`

export const TrendingVideoStats = styled.div`
  display: flex;
  gap: 15px;
`

export const TrendingViewCount = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;
`

export const TrendingPublishedAt = styled.p`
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
