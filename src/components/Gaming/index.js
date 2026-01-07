import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaGamepad} from 'react-icons/fa'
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

class Gaming extends Component {
  state = {
    gamingVideos: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'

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
          viewCount: video.view_count,
        }))
        this.setState({
          gamingVideos: formattedData,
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
      <S.RetryButton type="button" onClick={this.getGamingVideos}>
        Retry
      </S.RetryButton>
    </S.FailureView>
  )

  renderGamingVideos = () => {
    const {gamingVideos} = this.state
    const {backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    return (
      <>
        <S.GamingHeader isDarkTheme={isDarkTheme}>
          <S.GamingIconContainer isDarkTheme={isDarkTheme}>
            <FaGamepad className="gaming-icon" />
          </S.GamingIconContainer>
          <S.GamingTitle>Gaming</S.GamingTitle>
        </S.GamingHeader>

        <S.GamingVideosList data-testid="videoItemList">
          {gamingVideos.map(video => (
            <S.GamingVideoItem key={video.id}>
              <Link to={`/videos/${video.id}`} className="gaming-video-link">
                <S.GamingThumbnail
                  src={video.thumbnailUrl}
                  alt="video thumbnail"
                />
                <S.GamingVideoTitle>{video.title}</S.GamingVideoTitle>
                <S.GamingViews>
                  {video.viewCount} Watching Worldwide
                </S.GamingViews>
              </Link>
            </S.GamingVideoItem>
          ))}
        </S.GamingVideosList>
      </>
    )
  }

  renderContent = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderGamingVideos()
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
        <S.GamingContainer isDarkTheme={isDarkTheme}>
          {this.renderContent()}
        </S.GamingContainer>
      </Layout>
    )
  }
}

Gaming.contextType = AppContext

export default Gaming
