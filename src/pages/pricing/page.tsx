import { Container, Section, Heading, Text, Card } from '../../components/base';
import { pricingCategories } from '../../data/pricing';

export default function PricingPage() {
  return (
    <>
      {/* Hero Section */}
      <Section background="default" spacing="md" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Modern%20dental%20clinic%20reception%20area%2C%20clean%20professional%20environment%2C%20bright%20white%20surfaces%2C%20minimalist%20design%2C%20welcoming%20atmosphere%2C%20contemporary%20furniture%2C%20natural%20lighting%2C%20professional%20medical%20setting%2C%20organized%20space%2C%20healthcare%20facility&width=1920&height=600&seq=pricing-hero-1&orientation=landscape"
            alt="Pricing"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/85"></div>
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Heading level={1} className="text-white">
              Cjenovnik
            </Heading>
            <Text size="xl" className="text-white/90">
              Transparentne cijene za sve naše usluge
            </Text>
          </div>
        </Container>
      </Section>

      {/* Pricing Content */}
      <Section background="surface" spacing="lg">
        <Container>
          <div className="space-y-12">
            {pricingCategories.map((category) => (
              <div key={category.name} className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-full">
                    <i className={`${category.icon} text-2xl text-accent`}></i>
                  </div>
                  <Heading level={3} color="primary">
                    {category.name}
                  </Heading>
                </div>
                
                <Card variant="bordered" padding="none">
                  <div className="divide-y divide-border">
                    {category.items.map((item, index) => (
                      <div
                        key={index}
                        className="p-4 md:p-6 hover:bg-background-muted transition-colors"
                      >
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                          <div className="flex-1">
                            <Text weight="semibold" color="primary">
                              {item.service}
                            </Text>
                            {item.note && (
                              <Text size="sm" color="muted" className="mt-1">
                                {item.note}
                              </Text>
                            )}
                          </div>
                          <div className="flex-shrink-0">
                            <Text weight="bold" color="primary" size="lg">
                              {item.price}
                            </Text>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Note */}
          <Card variant="bordered" padding="lg" className="mt-12 bg-background-muted">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 flex items-center justify-center bg-info/10 rounded-full flex-shrink-0 mt-1">
                <i className="ri-information-line text-info"></i>
              </div>
              <div className="space-y-2">
                <Text weight="semibold" color="primary">
                  Napomena
                </Text>
                <Text color="muted" size="sm">
                  Cijene su informativnog karaktera i mogu varirati u zavisnosti od složenosti zahvata. Za tačnu procjenu cijene, molimo zakažite besplatan pregled.
                </Text>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
