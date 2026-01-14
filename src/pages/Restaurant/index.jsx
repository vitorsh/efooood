import {
  Header,
  Banner,
  Container,
  Product,
  Button
} from './styles'

export default function Restaurant() {
  return (
    <>
      <Header>
        <span>Restaurantes</span>
        <h1>efood</h1>
        <span>0 produto(s) no carrinho</span>
      </Header>

      <Banner>
        <h2>La Dolce Vita Trattoria</h2>
      </Banner>

      <Container>
        {[1, 2, 3, 4, 5, 6].map(item => (
          <Product key={item}>
            <img src="https://via.placeholder.com/300x170" />
            <h3>Pizza Marguerita</h3>
            <p>
              A clássica pizza Marguerita: molho de tomate, mussarela e manjericão.
            </p>
            <Button>Adicionar ao carrinho</Button>
          </Product>
        ))}
      </Container>
    </>
  )
}
