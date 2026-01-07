import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {formatDistanceToNow} from 'date-fns'
import ReactPlayer from 'react-player'
import {BiLike, BiDislike, BiListPlus} from 'react-icons/bi'
import Loader from 'react-loader-spinner'
import Layout from '../Layout'
import AppContext from '../../context/AppContext'
import * as S from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    videoDetails: null,
    apiStatus: apiStatusConstants.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(apiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const video = data.video_details
        const formattedData = {
          id: video.id,
          title: video.title,
          videoUrl: video.video_url,
          thumbnailUrl: video.thumbnail_url,
          channel: {
            name: video.channel.name,
            profileImageUrl: video.channel.profile_image_url,
            subscriberCount: video.channel.subscriber_count,
          },
          viewCount: video.view_count,
          publishedAt: formatDistanceToNow(new Date(video.published_at)),
          description: video.description,
        }
        this.setState({
          videoDetails: formattedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  handleLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: false,
    }))
  }

  handleDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: false,
    }))
  }

  handleSave = () => {
    const {videoDetails} = this.state
    const {savedVideosList, addVideo, removeVideo} = this.context

    if (videoDetails) {
      const isAlreadySaved = savedVideosList.some(
        video => video.id === videoDetails.id,
      )

      if (isAlreadySaved) {
        removeVideo(videoDetails.id)
      } else {
        addVideo(videoDetails)
      }
    }
  }

  renderLoadingView = () => (
    <S.LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height={50} width={50} />
    </S.LoaderContainer>
  )

  renderFailureView = () => (
    <S.FailureView>
      <S.FailureImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We are having some trouble</p>
      <S.RetryButton type="button" onClick={this.getVideoDetails}>
        Retry
      </S.RetryButton>
    </S.FailureView>
  )

  renderVideoDetails = () => {
    const {videoDetails, isLiked, isDisliked} = this.state
    const {savedVideosList, backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    if (!videoDetails) return null

    const isSaved = savedVideosList.some(video => video.id === videoDetails.id)

    return (
      <S.VideoPlayerContainer>
        <S.VideoPlayerWrapper>
          <ReactPlayer
            url={videoDetails.videoUrl}
            controls
            width="100%"
            height="100%"
            style={{display: 'block'}}
          />
        </S.VideoPlayerWrapper>

        <S.VideoInfoContainer>
          <S.VideoTitle>{videoDetails.title}</S.VideoTitle>
          <S.VideoStatsContainer>
            <S.VideoMetrics>
              <p>{videoDetails.viewCount} views</p>
              <p>• {videoDetails.publishedAt} ago</p>
            </S.VideoMetrics>

            <S.VideoActions>
              <S.ActionButton
                type="button"
                onClick={this.handleLike}
                isLiked={isLiked}
                isDarkTheme={isDarkTheme}
              >
                <BiLike /> Like
              </S.ActionButton>

              <S.ActionButton
                type="button"
                onClick={this.handleDislike}
                isDisliked={isDisliked}
                isDarkTheme={isDarkTheme}
              >
                <BiDislike /> Dislike
              </S.ActionButton>

              <S.ActionButton
                type="button"
                onClick={this.handleSave}
                isSaved={isSaved}
                isDarkTheme={isDarkTheme}
              >
                <BiListPlus /> {isSaved ? 'Saved' : 'Save'}
              </S.ActionButton>
            </S.VideoActions>
          </S.VideoStatsContainer>
          <S.Divider isDarkTheme={isDarkTheme} />
          <S.ChannelInfo>
            <S.ChannelLogo
              src={videoDetails.channel.profileImageUrl}
              alt="channel logo"
            />
            <S.ChannelDetails>
              <S.ChannelName>{videoDetails.channel.name}</S.ChannelName>
              <S.Subscribers>
                {videoDetails.channel.subscriberCount} subscribers
              </S.Subscribers>
              <S.VideoDescription>
                {videoDetails.description}
              </S.VideoDescription>
            </S.ChannelDetails>
          </S.ChannelInfo>
        </S.VideoInfoContainer>
      </S.VideoPlayerContainer>
    )
  }

  render() {
    const {apiStatus} = this.state
    const {backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    return (
      <Layout>
        <S.VideoDetailsContainer isDarkTheme={isDarkTheme}>
          {apiStatus === apiStatusConstants.inProgress &&
            this.renderLoadingView()}
          {apiStatus === apiStatusConstants.failure && this.renderFailureView()}
          {apiStatus === apiStatusConstants.success &&
            this.renderVideoDetails()}
        </S.VideoDetailsContainer>
      </Layout>
    )
  }
}

VideoItemDetails.contextType = AppContext

export default withRouter(VideoItemDetails)
