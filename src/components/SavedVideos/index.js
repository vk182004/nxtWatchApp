import {Component} from 'react'
import {Link} from 'react-router-dom'
import {MdPlaylistAdd} from 'react-icons/md'
import Layout from '../Layout'
import AppContext from '../../context/AppContext'
import * as S from './styledComponents'

class SavedVideos extends Component {
  renderNoSavedVideos = () => (
    <S.NoSavedVideos>
      <S.NoSavedImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
      />
      <h1>No saved videos found</h1>
      <p>You can save your videos while watching them</p>
      <Link to="/">
        <S.ExploreButton type="button">Explore Videos</S.ExploreButton>
      </Link>
    </S.NoSavedVideos>
  )

  renderSavedVideos = () => {
    const {savedVideosList, backgroundTheme, removeVideo} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    if (savedVideosList.length === 0) {
      return this.renderNoSavedVideos()
    }

    return (
      <>
        <S.SavedVideosHeader isDarkTheme={isDarkTheme}>
          <S.SavedIconContainer isDarkTheme={isDarkTheme}>
            <MdPlaylistAdd className="saved-icon" />
          </S.SavedIconContainer>
          <S.SavedTitle>Saved Videos</S.SavedTitle>
        </S.SavedVideosHeader>

        <S.SavedVideosList data-testid="videoItemList">
          {savedVideosList.map(video => (
            <S.SavedVideoItem key={video.id}>
              <Link to={`/videos/${video.id}`} className="saved-video-link">
                <S.SavedThumbnail
                  src={video.thumbnailUrl}
                  alt="video thumbnail"
                />
                <S.SavedVideoDetails>
                  <S.SavedVideoTitle>{video.title}</S.SavedVideoTitle>
                  <S.SavedChannelName>
                    {video.channel?.name || 'Unknown Channel'}
                  </S.SavedChannelName>
                  <S.SavedVideoStats>
                    <S.SavedViewCount>
                      {video.viewCount || 0} views
                    </S.SavedViewCount>
                    <S.SavedPublishedAt>
                      {video.publishedAt || 'Some time'} ago
                    </S.SavedPublishedAt>
                  </S.SavedVideoStats>
                </S.SavedVideoDetails>
              </Link>
              <S.RemoveSavedBtn
                type="button"
                onClick={() => removeVideo(video.id)}
                data-testid="removeButton"
              >
                Remove
              </S.RemoveSavedBtn>
            </S.SavedVideoItem>
          ))}
        </S.SavedVideosList>
      </>
    )
  }

  render() {
    const {backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    return (
      <Layout>
        <S.SavedVideosContainer isDarkTheme={isDarkTheme}>
          {this.renderSavedVideos()}
        </S.SavedVideosContainer>
      </Layout>
    )
  }
}

SavedVideos.contextType = AppContext

export default SavedVideos
