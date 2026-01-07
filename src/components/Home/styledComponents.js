import styled from 'styled-components'

export const HomeContainer = styled.div`
  min-height: 100vh;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const BannerContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  background-position: center;
  padding: 25px;
  margin-bottom: 25px;
  border-radius: 8px;
`

export const BannerContent = styled.div`
  flex: 1;
`

export const BannerLogo = styled.img`
  width: 150px;
  margin-bottom: 20px;
`

export const BannerText = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 15px;
  color: #212121;
`

export const GetItNowBtn = styled.button`
  padding: 10px 20px;
  background-color: transparent;
  border: 1px solid #212121;
  color: #212121;
  font-family: 'Roboto';
  font-weight: 600;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
  outline: none;
  transition: all 0.3s;

  &:hover {
    background-color: #212121;
    color: #ffffff;
  }
`

export const CloseBannerBtn = styled.button`
  background: transparent;
  border: none;
  font-size: 20px;
  font-weight: 500;
  cursor: pointer;
  color: #212121;
  padding: 0;
  margin-left: 15px;
  outline: none;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
`

export const SearchContainer = styled.div`
  margin-bottom: 25px;
`

export const SearchForm = styled.form`
  display: flex;
  max-width: 400px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  overflow: hidden;
`

export const SearchInput = styled.input`
  flex-grow: 1;
  padding: 10px 15px;
  border: none;
  font-family: 'Roboto';
  font-size: 14px;
  outline: none;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ffffff')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const SearchButton = styled.button`
  padding: 10px 25px;
  background-color: #f1f5f9;
  border: none;
  border-left: 1px solid #cbd5e1;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  color: #475569;
  cursor: pointer;
  outline: none;
  min-width: 80px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #e2e8f0;
  }
`

export const VideosList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;

  @media (max-width: 767px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
`

export const VideoItem = styled.li`
  margin-bottom: 20px;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`

export const ThumbnailImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
`

export const VideoDetails = styled.div`
  display: flex;
  padding: 15px 0;
`

export const ChannelLogo = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 15px;
  flex-shrink: 0;
`

export const VideoInfo = styled.div`
  flex: 1;
`

export const VideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 8px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

export const ChannelName = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0 0 8px 0;
`

export const VideoStats = styled.div`
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
`

export const ViewCount = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;
`

export const PublishedAt = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;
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

export const NoVideos = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  text-align: center;
  padding: 20px;
`

export const NoVideosImage = styled.img`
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

export const SocialIcons = styled.div`
  display: flex;
  justify-content: center;
  gap: 25px;
  margin-bottom: 25px;
`

export const SocialIcon = styled.img`
  width: 35px;
  height: 35px;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }
`

export const ContactUsText = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: #64748b;
  line-height: 1.5;
`
