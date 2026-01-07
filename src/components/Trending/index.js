import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {formatDistanceToNow} from 'date-fns'
import {FaFire} from 'react-icons/fa'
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

class Trending extends Component {
  state = {
    trendingVideos: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'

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
        const formattedData = data.videos.map(video => ({
          id: video.id,
          title: video.title,
          thumbnailUrl: video.thumbnail_url,
          channel: {
            name: video.channel.name,
            profileImageUrl: video.channel.profile_image_url,
          },
          viewCount: video.view_count,
          publishedAt: formatDistanceToNow(new Date(video.published_at)),
        }))
        this.setState({
          trendingVideos: formattedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatus: apiStatusConstants.failure})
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
      <S.RetryButton type="button" onClick={this.getTrendingVideos}>
        Retry
      </S.RetryButton>
    </S.FailureView>
  )

  renderTrendingVideos = () => {
    const {trendingVideos} = this.state
    const {backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    return (
      <>
        <S.TrendingHeader isDarkTheme={isDarkTheme}>
          <S.TrendingIconContainer isDarkTheme={isDarkTheme}>
            <FaFire className="trending-icon" />
          </S.TrendingIconContainer>
          <S.TrendingTitle>Trending</S.TrendingTitle>
        </S.TrendingHeader>

        <S.TrendingVideosList data-testid="videoItemList">
          {trendingVideos.map(video => (
            <S.TrendingVideoItem key={video.id}>
              <Link to={`/videos/${video.id}`} className="trending-video-link">
                <S.TrendingThumbnail
                  src={video.thumbnailUrl}
                  alt="video thumbnail"
                />
                <S.TrendingVideoDetails>
                  <S.TrendingVideoTitle>{video.title}</S.TrendingVideoTitle>
                  <S.TrendingChannelName>
                    {video.channel.name}
                  </S.TrendingChannelName>
                  <S.TrendingVideoStats>
                    <S.TrendingViewCount>
                      {video.viewCount} views
                    </S.TrendingViewCount>
                    <S.TrendingPublishedAt>
                      {video.publishedAt} ago
                    </S.TrendingPublishedAt>
                  </S.TrendingVideoStats>
                </S.TrendingVideoDetails>
              </Link>
            </S.TrendingVideoItem>
          ))}
        </S.TrendingVideosList>
      </>
    )
  }

  renderContent = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderTrendingVideos()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    return (
      <Layout>
        <S.TrendingContainer isDarkTheme={isDarkTheme}>
          {this.renderContent()}
        </S.TrendingContainer>
      </Layout>
    )
  }
}

Trending.contextType = AppContext

export default Trending
