import { Link } from 'react-router-dom';
import { Container, Section, Button, Heading, Text } from '../components/base';

export default function NotFound() {
  return (
    <Section background="surface" spacing="lg">
      <Container>
        <div className="max-w-2xl mx-auto text-center space-y-6 py-12">
          <div className="w-24 h-24 flex items-center justify-center bg-accent/10 rounded-full mx-auto">
            <i className="ri-error-warning-line text-6xl text-accent"></i>
          </div>
          <Heading level={1} color="primary" align="center">
            404
          </Heading>
          <Heading level={3} color="muted" align="center">
            Stranica nije pronađena
          </Heading>
          <Text color="muted" align="center" size="lg">
            Žao nam je, stranica koju tražite ne postoji ili je premještena.
          </Text>
          <div className="pt-4">
            <Link to="/">
              <Button size="lg" variant="primary">
                <i className="ri-home-line mr-2"></i>
                Povratak na početnu
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
