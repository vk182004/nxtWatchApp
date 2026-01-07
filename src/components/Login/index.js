import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import * as S from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
    showPassword: false,
  }

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  togglePassword = () => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword,
    }))
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showSubmitError: true,
      errorMsg,
    })
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPasswordField = () => {
    const {password, showPassword} = this.state
    return (
      <>
        <S.InputLabel htmlFor="password">PASSWORD</S.InputLabel>
        <S.PasswordInputField
          type={showPassword ? 'text' : 'password'}
          value={password}
          id="password"
          onChange={this.onChangePassword}
          placeholder="Password"
        />
        <S.ShowPasswordContainer>
          <S.CheckboxInput
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={this.togglePassword}
          />
          <S.ShowPasswordLabel htmlFor="showPassword">
            Show Password
          </S.ShowPasswordLabel>
        </S.ShowPasswordContainer>
      </>
    )
  }

  renderUsernameField = () => {
    const {username} = this.state
    return (
      <>
        <S.InputLabel htmlFor="username">USERNAME</S.InputLabel>
        <S.UsernameInputField
          type="text"
          value={username}
          id="username"
          onChange={this.onChangeUsername}
          placeholder="Username"
        />
      </>
    )
  }

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <S.LoginFormContainer data-testid="login">
        <S.FormContainer onSubmit={this.submitForm}>
          <S.LoginWebsiteLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />
          <S.InputContainer>{this.renderUsernameField()}</S.InputContainer>
          <S.InputContainer>{this.renderPasswordField()}</S.InputContainer>
          <S.LoginButton type="submit">Login</S.LoginButton>
          {showSubmitError && <S.ErrorMessage>*{errorMsg}</S.ErrorMessage>}
        </S.FormContainer>
      </S.LoginFormContainer>
    )
  }
}

export default Login
