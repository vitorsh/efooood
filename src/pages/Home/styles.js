import styled from 'styled-components'

export const Container = styled.main`
  max-width: 1024px;
  margin: 0 auto;
  padding: 40px 16px;

  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
`

export const Card = styled.div`
  position: relative;
  background-color: #FFFFFF;
  border: 1px solid #E66767;
`

export const Tag = styled.span`
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: #E66767;
  color: #FFEBD9;
  font-size: 12px;
  font-weight: bold;
  padding: 4px 8px;
`

export const CardImage = styled.img`
  width: 100%;
  height: 170px;
  object-fit: cover;
`

export const CardContent = styled.div`
  padding: 16px;

  h3 {
    color: #E66767;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    margin-bottom: 16px;
  }
`

export const Button = styled.button`
  background-color: #E66767;
  color: #FFEBD9;
  border: none;
  padding: 6px 12px;
  font-size: 14px;
  cursor: pointer;
`
