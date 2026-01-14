import styled from 'styled-components'

export const Header = styled.header`
  background-color: #FFEBD9;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  color: #E66767;
  font-weight: bold;
`

export const Banner = styled.div`
  height: 280px;
  background: url('https://via.placeholder.com/1200x400') center/cover;
  display: flex;
  align-items: flex-end;
  padding: 24px;

  h2 {
    color: #FFFFFF;
    font-size: 32px;
  }
`

export const Container = styled.main`
  max-width: 1024px;
  margin: 0 auto;
  padding: 40px 16px;

  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
`

export const Product = styled.div`
  background-color: #FFFFFF;
  border: 1px solid #E66767;
  padding: 8px;

  img {
    width: 100%;
    margin-bottom: 8px;
  }

  h3 {
    color: #E66767;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    margin-bottom: 8px;
  }
`

export const Button = styled.button`
  width: 100%;
  background-color: #E66767;
  color: #FFEBD9;
  border: none;
  padding: 6px;
  cursor: pointer;
`
