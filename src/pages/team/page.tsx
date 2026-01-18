import { Container, Section, Heading, Text } from '../../components/base';
import { TeamCard } from '../../components/feature';
import { team } from '../../data/team';

export default function TeamPage() {
  return (
    <>
      {/* Hero Section */}
      <Section background="default" spacing="md" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Professional%20dental%20team%20in%20modern%20clinic%2C%20group%20of%20doctors%20and%20medical%20staff%2C%20clean%20white%20medical%20uniforms%2C%20friendly%20healthcare%20professionals%2C%20bright%20clinical%20environment%2C%20team%20collaboration%2C%20medical%20expertise%2C%20welcoming%20atmosphere%2C%20professional%20healthcare%20setting&width=1920&height=600&seq=team-hero-1&orientation=landscape"
            alt="Our Team"
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/85"></div>
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Heading level={1} className="text-white">
              Naš tim
            </Heading>
            <Text size="xl" className="text-white/90">
              Upoznajte naš tim stručnjaka posvećenih vašem zdravlju i lijepom osmijehu
            </Text>
          </div>
        </Container>
      </Section>

      {/* Team Grid */}
      <Section background="surface" spacing="lg">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <TeamCard
                key={member.name}
                name={member.name}
                role={member.role}
                bio={member.bio}
                image={member.image}
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
