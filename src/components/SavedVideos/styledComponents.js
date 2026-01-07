import styled from 'styled-components'

export const SavedVideosContainer = styled.div`
  min-height: 100vh;
  padding: 20px;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
`

export const SavedVideosHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  margin-bottom: 25px;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#f1f5f9')};
  border-radius: 8px;
`

export const SavedIconContainer = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${props => (props.isDarkTheme ? '#475569' : '#e2e8f0')};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
`

export const SavedTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 600;
  margin: 0;
`

export const SavedVideosList = styled.ul`
  list-style-type: none;
  padding: 0;
`

export const SavedVideoItem = styled.li`
  display: flex;
  margin-bottom: 25px;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;
  align-items: flex-start;

  &:hover {
    transform: translateX(10px);
  }

  @media (max-width: 767px) {
    flex-direction: column;
  }
`

export const SavedThumbnail = styled.img`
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

export const SavedVideoDetails = styled.div`
  flex: 1;
  padding: 10px 0;
`

export const SavedVideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  margin: 0 0 10px 0;
  line-height: 1.4;
`

export const SavedChannelName = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0 0 8px 0;
`

export const SavedVideoStats = styled.div`
  display: flex;
  gap: 15px;
`

export const SavedViewCount = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;
`

export const SavedPublishedAt = styled.p`
  font-family: 'Roboto';
  font-size: 14px;
  color: #64748b;
  margin: 0;
`

export const RemoveSavedBtn = styled.button`
  margin-left: 15px;
  padding: 8px 16px;
  background-color: #ef4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.3s;
  flex-shrink: 0;

  &:hover {
    background-color: #dc2626;
  }
`

export const NoSavedVideos = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  text-align: center;
  padding: 20px;
`

export const NoSavedImage = styled.img`
  width: 300px;
  margin-bottom: 20px;
`

export const ExploreButton = styled.button`
  padding: 10px 25px;
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  outline: none;
  transition: background-color 0.3s;

  &:hover {
    background-color: #2563eb;
  }
`
