import styled from 'styled-components'

export const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
  text-align: center;
  padding: 20px;
`

export const NotFoundImage = styled.img`
  width: 300px;
  margin-bottom: 30px;

  @media (max-width: 767px) {
    width: 250px;
  }
`

export const NotFoundTitle = styled.h1`
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 15px;
`

export const NotFoundText = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: #64748b;
  margin-bottom: 30px;
  line-height: 1.5;
`

export const HomeButton = styled.button`
  padding: 12px 30px;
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
