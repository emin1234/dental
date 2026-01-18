import { useParams, Link, Navigate } from 'react-router-dom';
import { Container, Section, Button, Heading, Text, Card } from '../../components/base';
import { services } from '../../data/services';
import { clinicData } from '@/data/clinic';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/usluge" replace />;
  }

  return (
    <>
      {/* Hero Section */}
      <Section background="default" spacing="md" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/85"></div>
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="w-20 h-20 flex items-center justify-center bg-accent/20 rounded-full mx-auto mb-4">
              <i className={`${service.icon} text-5xl text-accent`}></i>
            </div>
            <Heading level={1} className="text-white">
              {service.name}
            </Heading>
            <Text size="xl" className="text-white/90">
              {service.shortDescription}
            </Text>
          </div>
        </Container>
      </Section>

      {/* Content Section */}
      <Section background="surface" spacing="lg">
        <Container size="md">
          <div className="space-y-12">
            {/* Description */}
            <div className="space-y-4">
              <Heading level={2} color="primary">
                O usluzi
              </Heading>
              <Text color="muted" size="lg">
                {service.fullDescription}
              </Text>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
              <Heading level={3} color="primary">
                Prednosti
              </Heading>
              <div className="grid md:grid-cols-2 gap-4">
                {service.benefits.map((benefit, index) => (
                  <Card key={index} variant="bordered" padding="md">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 flex items-center justify-center bg-accent/10 rounded-full flex-shrink-0 mt-1">
                        <i className="ri-check-line text-accent"></i>
                      </div>
                      <Text color="muted">{benefit}</Text>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* When Recommended */}
            <div className="space-y-6">
              <Heading level={3} color="primary">
                Kada je preporučeno
              </Heading>
              <Card variant="bordered" padding="lg" className="bg-background-muted">
                <ul className="space-y-3">
                  {service.recommendedFor.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 flex items-center justify-center bg-primary/10 rounded-full flex-shrink-0 mt-1">
                        <i className="ri-arrow-right-s-line text-primary"></i>
                      </div>
                      <Text color="muted">{item}</Text>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* CTA */}
            <Card variant="elevated" padding="lg" className="bg-gradient-to-r from-primary to-primary-light text-center">
              <div className="space-y-4">
                <Heading level={3} className="text-white">
                  Zainteresovani za ovu uslugu?
                </Heading>
                <Text className="text-white/90">
                  Zakažite pregled i saznajte više o tome kako vam možemo pomoći
                </Text>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
<a href={`tel:${clinicData.contact.phone}`}>
  <Button size="lg" variant="secondary">
    Zakažite pregled
  </Button>
</a>

                  <Link to="/usluge">
                    <Button size="lg" variant="outline" className="bg-background-surface/10 border-primary-foreground text-primary-foreground hover:bg-background-surface hover:text-primary">
                      Sve usluge
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
