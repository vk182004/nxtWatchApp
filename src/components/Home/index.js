import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {formatDistanceToNow} from 'date-fns'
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

class Home extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
    searchInput: '',
    showBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`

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
          videosList: formattedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  handleSearchChange = event => {
    this.setState({searchInput: event.target.value})
  }

  handleSearchSubmit = event => {
    event.preventDefault()
    this.getVideos()
  }

  closeBanner = () => {
    this.setState({showBanner: false})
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
      <p>We are having some trouble to complete your request.</p>
      <S.RetryButton type="button" onClick={this.getVideos}>
        Retry
      </S.RetryButton>
    </S.FailureView>
  )

  renderVideosView = () => {
    const {videosList} = this.state

    if (videosList.length === 0) {
      return (
        <S.NoVideos>
          <S.NoVideosImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
          />
          <h1>No Search results found</h1>
          <p>Try different key words or remove search filter</p>
          <S.RetryButton type="button" onClick={this.getVideos}>
            Retry
          </S.RetryButton>
        </S.NoVideos>
      )
    }

    return (
      <>
        <S.VideosList data-testid="videoItemList">
          {videosList.map(video => (
            <S.VideoItem key={video.id}>
              <Link to={`/videos/${video.id}`} className="video-link">
                <S.ThumbnailImage
                  src={video.thumbnailUrl}
                  alt="video thumbnail"
                />
                <S.VideoDetails>
                  <S.ChannelLogo
                    src={video.channel.profileImageUrl}
                    alt="channel logo"
                  />
                  <S.VideoInfo>
                    <S.VideoTitle>{video.title}</S.VideoTitle>
                    <S.ChannelName>{video.channel.name}</S.ChannelName>
                    <S.VideoStats>
                      <S.ViewCount>{video.viewCount} views</S.ViewCount>
                      <S.PublishedAt>{video.publishedAt} ago</S.PublishedAt>
                    </S.VideoStats>
                  </S.VideoInfo>
                </S.VideoDetails>
              </Link>
            </S.VideoItem>
          ))}
        </S.VideosList>
      </>
    )
  }

  renderContent = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideosView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {searchInput, showBanner} = this.state
    const {backgroundTheme} = this.context
    const isDarkTheme = backgroundTheme === 'dark'

    return (
      <Layout>
        <S.HomeContainer data-testid="home" isDarkTheme={isDarkTheme}>
          {showBanner && (
            <S.BannerContainer data-testid="banner">
              <S.BannerContent>
                <S.BannerLogo
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                  alt="nxt watch logo"
                />
                <S.BannerText>Buy Nxt Watch Premium</S.BannerText>
                <S.GetItNowBtn type="button">GET IT NOW</S.GetItNowBtn>
              </S.BannerContent>
              <S.CloseBannerBtn
                type="button"
                onClick={this.closeBanner}
                data-testid="close"
              >
                X
              </S.CloseBannerBtn>
            </S.BannerContainer>
          )}

          <S.SearchContainer>
            <S.SearchForm onSubmit={this.handleSearchSubmit}>
              <S.SearchInput
                type="search"
                value={searchInput}
                onChange={this.handleSearchChange}
                placeholder="Search"
                isDarkTheme={isDarkTheme}
              />
              <S.SearchButton
                type="button"
                onClick={this.handleSearchSubmit}
                data-testid="searchButton"
              >
                Search
              </S.SearchButton>
            </S.SearchForm>
          </S.SearchContainer>

          {this.renderContent()}
        </S.HomeContainer>
      </Layout>
    )
  }
}

Home.contextType = AppContext

export default Home
