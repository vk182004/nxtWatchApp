import styled from 'styled-components'

export const LoginFormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8fafc;
  padding: 20px;

  @media (max-width: 767px) {
    padding: 10px;
  }
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0px 4px 16px rgba(126, 133, 142, 0.16);
  width: 100%;
  max-width: 400px;
`

export const LoginWebsiteLogo = styled.img`
  width: 150px;
  margin-bottom: 30px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
  width: 100%;
`

export const InputLabel = styled.label`
  font-family: 'Roboto';
  font-weight: 600;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.01em;
  text-transform: uppercase;
  color: #7e858e;
  margin-bottom: 8px;
`

export const UsernameInputField = styled.input`
  height: 40px;
  border: 1px solid #d7dfe9;
  background-color: #ffffff;
  border-radius: 2px;
  padding: 8px 16px;
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 24px;
  color: #171f46;
  outline: none;

  &:focus {
    border-color: #3b82f6;
  }
`

export const PasswordInputField = styled.input`
  height: 40px;
  border: 1px solid #d7dfe9;
  background-color: #ffffff;
  border-radius: 2px;
  padding: 8px 16px;
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 24px;
  color: #171f46;
  outline: none;

  &:focus {
    border-color: #3b82f6;
  }
`

export const ShowPasswordContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 10px;
`

export const CheckboxInput = styled.input`
  width: 16px;
  height: 16px;
  margin-right: 8px;
  cursor: pointer;
`

export const ShowPasswordLabel = styled.label`
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 24px;
  color: #171f46;
  cursor: pointer;
`

export const LoginButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: #3b82f6;
  border-radius: 8px;
  border: none;
  font-family: 'Roboto';
  font-weight: 600;
  font-size: 14px;
  line-height: 24px;
  color: #ffffff;
  cursor: pointer;
  margin-top: 20px;
  outline: none;
  transition: background-color 0.3s;

  &:hover {
    background-color: #2563eb;
  }
`

export const ErrorMessage = styled.p`
  align-self: flex-start;
  font-family: 'Roboto';
  font-size: 12px;
  line-height: 16px;
  color: #ef4444;
  margin-top: 10px;
`
