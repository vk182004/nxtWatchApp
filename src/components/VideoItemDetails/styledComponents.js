import styled from 'styled-components'

export const VideoDetailsContainer = styled.div`
  min-height: 100vh;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const VideoPlayerContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

export const VideoPlayerWrapper = styled.div`
  width: 100%;
  height: 500px; /* Fixed height or use aspect ratio */
  margin-bottom: 25px;
  border-radius: 8px;
  overflow: hidden;
  background-color: #000;

  @media (max-width: 767px) {
    height: 300px; /* Smaller on mobile */
  }
`

export const VideoInfoContainer = styled.div`
  padding: 20px 0;
`

export const VideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 15px;
  line-height: 1.4;
`

export const VideoStatsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 20px;

  @media (max-width: 767px) {
    flex-direction: column;
    align-items: flex-start;
  }
`

export const VideoMetrics = styled.div`
  font-family: 'Roboto';
  color: #64748b;
  font-size: 15px;
  display: flex;
  gap: 15px;
`

export const VideoActions = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 10px;

  @media (max-width: 767px) {
    margin-top: 15px;
    flex-wrap: wrap;
  }
`

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: none;
  background: transparent;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 15px;
  cursor: pointer;
  border-radius: 4px;
  outline: none;
  color: ${props => {
    if (props.isLiked || props.isDisliked || props.isSaved) {
      return '#2563eb'
    }
    return '#64748b'
  }};
  transition: background-color 0.3s;

  &:hover {
    background-color: ${props => (props.isDarkTheme ? '#475569' : '#f1f5f9')};
  }
`

export const Divider = styled.hr`
  border: none;
  height: 1px;
  background-color: ${props => (props.isDarkTheme ? '#475569' : '#e2e8f0')};
  margin: 25px 0;
`

export const ChannelInfo = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;

  @media (max-width: 767px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`

export const ChannelLogo = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 50%;
`

export const ChannelDetails = styled.div`
  flex: 1;
`

export const ChannelName = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 8px;
`

export const Subscribers = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin-bottom: 15px;
`

export const VideoDescription = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  line-height: 1.6;
  color: #64748b;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
`

export const FailureView = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  text-align: center;
  padding: 20px;
`

export const FailureImage = styled.img`
  width: 300px;
  margin-bottom: 20px;
`

export const RetryButton = styled.button`
  padding: 10px 25px;
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  outline: none;
  transition: background-color 0.3s;

  &:hover {
    background-color: #2563eb;
  }
`
