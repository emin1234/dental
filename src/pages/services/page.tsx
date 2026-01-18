import { Container, Section, Heading, Text } from '../../components/base';
import { ServiceCard } from '../../components/feature';
import { services } from '../../data/services';

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <Section background="default" spacing="md" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Modern%20dental%20clinic%20treatment%20room%20with%20advanced%20equipment%2C%20clean%20white%20surfaces%2C%20professional%20dental%20tools%20and%20technology%2C%20bright%20clinical%20lighting%2C%20sterile%20medical%20environment%2C%20state-of-the-art%20dental%20chair%2C%20minimalist%20design%2C%20professional%20healthcare%20setting&width=1920&height=600&seq=services-hero-1&orientation=landscape"
            alt="Dental Services"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/85"></div>
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Heading level={1} className="text-white">
              Naše usluge
            </Heading>
            <Text size="xl" className="text-white/90">
              Pružamo kompletan spektar stomatoloških usluga za cijelu porodicu
            </Text>
          </div>
        </Container>
      </Section>

      {/* Services Grid */}
      <Section background="surface" spacing="lg">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.name}
                description={service.shortDescription}
                icon={service.icon}
                slug={service.slug}
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
