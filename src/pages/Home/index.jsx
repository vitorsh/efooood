import Header from '../../components/Header'
import {
  Container,
  Card,
  Tag,
  CardImage,
  CardContent,
  Button
} from './styles'

export default function Home() {
  return (
    <>
      <Header />
      <Container>
        {[1, 2, 3, 4, 5, 6].map(item => (
          <Card key={item}>
            <Tag>Destaque</Tag>
            <CardImage src="https://via.placeholder.com/300x170" />
            <CardContent>
              <h3>La Dolce Vita Trattoria</h3>
              <p>
                A La Dolce Vita Trattoria traz para a mesa pratos clássicos
                italianos preparados com ingredientes frescos.
              </p>
              <Button>Saiba mais</Button>
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  )
}
