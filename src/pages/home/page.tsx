import { Link } from 'react-router-dom';
import { Container, Section, Button, Heading, Text, Card } from '../../components/base';
import { ServiceCard, TeamCard, TestimonialCard } from '../../components/feature';
import { services } from '../../data/services';
import { team } from '../../data/team';
import { testimonials } from '../../data/testimonials';
import { clinicData, clinicInfo } from '../../data/clinic';

export default function HomePage() {
  const featuredServices = services.slice(0, 3);
  const featuredTeam = team.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <Section background="default" spacing="lg" className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Modern%20bright%20dental%20clinic%20interior%20with%20natural%20sunlight%2C%20clean%20minimalist%20white%20design%2C%20comfortable%20patient%20chair%2C%20professional%20medical%20equipment%2C%20fresh%20plants%2C%20calming%20atmosphere%2C%20contemporary%20architecture%2C%20large%20windows%20with%20soft%20lighting%2C%20welcoming%20healthcare%20environment%2C%20professional%20photography%20style&width=1920&height=1080&seq=hero-dental-modern-1&orientation=landscape"
            alt="Dental Clinic"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary-dark/90"></div>
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-semibold text-sm mb-4">
              ✨ Vrhunska stomatološka njega u Sarajevu
            </div>
            <Heading level={1} className="text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Vaš osmijeh je naša misija
            </Heading>
            <Text size="xl" className="text-white/95 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
              Specijalistička ordinacija sa najmodernijom opremom i iskusnim timom stručnjaka posvećenih vašem zdravlju
            </Text>
<div className="flex flex-col sm:flex-row gap-4 sm:gap-3 lg:gap-6 justify-center pt-6">

  <a
    href={`tel:${clinicInfo.contact.phone}`}
    className="w-full max-w-[320px] mx-auto sm:w-auto sm:max-w-none sm:mx-0"
  >
    <Button
      size="lg"
      variant="secondary"
      className="w-full sm:w-auto text-lg px-10 py-5 shadow-2xl hover:scale-105 transition-transform text-white"
    >
      <i className="ri-calendar-check-line mr-2 text-xl"></i>
      Zakažite pregled
    </Button>
  </a>

  <Link
    to="/usluge"
    className="w-full max-w-[320px] mx-auto sm:w-auto sm:max-w-none sm:mx-0"
  >
    <Button
      size="lg"
      variant="outline"
className="
  w-full sm:w-auto
  bg-white/10
  hover:bg-white/20
  backdrop-blur-sm
  border border-white/30
  text-white
  hover:text-primary-dark
  text-lg px-10 py-5
  shadow-xl
"
    >
      <i className="ri-service-line mr-2 text-xl"></i>
      Naše usluge
    </Button>
  </Link>

</div>


          </div>
        </Container>
      </Section>

      {/* About Section */}
      <Section background="surface" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-2">
                O nama
              </div>
              <Heading level={2} color="primary" className="text-4xl md:text-5xl font-bold">
                Dobrodošli u našu ordinaciju
              </Heading>
              <Text color="muted" size="lg" className="text-lg leading-relaxed">
                Sa više od {clinicData.stats.yearsOfExperience} godina iskustva, naša ordinacija pruža vrhunsku stomatološku njegu koristeći najnovije tehnologije i metode. Naš tim stručnjaka posvećen je vašem zdravlju i lijepom osmijehu.
              </Text>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <Card variant="bordered" padding="lg" className="text-center space-y-3 border-2 hover:border-primary hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 mx-auto flex items-center justify-center bg-primary/10 rounded-2xl">
                    <i className="ri-time-line text-3xl text-primary"></i>
                  </div>
                  <div className="text-4xl font-bold text-primary">{clinicData.stats.yearsOfExperience}+</div>
                  <Text size="sm" color="muted" className="font-semibold">Godina iskustva</Text>
                </Card>
                <Card variant="bordered" padding="lg" className="text-center space-y-3 border-2 hover:border-accent hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 mx-auto flex items-center justify-center bg-accent/10 rounded-2xl">
                    <i className="ri-user-smile-line text-3xl text-accent"></i>
                  </div>
                  <div className="text-4xl font-bold text-accent">{clinicData.stats.totalPatients}+</div>
                  <Text size="sm" color="muted" className="font-semibold">Zadovoljnih pacijenata</Text>
                </Card>
              </div>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20friendly%20dentist%20in%20modern%20white%20dental%20office%20examining%20smiling%20patient%2C%20bright%20clinical%20environment%20with%20natural%20lighting%2C%20state-of-the-art%20dental%20equipment%20visible%2C%20caring%20doctor-patient%20interaction%2C%20clean%20medical%20setting%2C%20professional%20healthcare%20atmosphere%2C%20contemporary%20dental%20chair%2C%20welcoming%20ambiance&width=800&height=1000&seq=about-dentist-patient-1&orientation=portrait"
                alt="Our Clinic"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Services Section */}
      <Section background="muted" spacing="lg">
        <Container>
          <div className="text-center space-y-4 mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-2">
              Naše usluge
            </div>
            <Heading level={2} color="primary" align="center" className="text-4xl md:text-5xl font-bold">
              Šta nudimo
            </Heading>
            <Text size="lg" color="muted" align="center" className="max-w-2xl mx-auto text-lg">
              Širok spektar stomatoloških usluga prilagođenih vašim potrebama
            </Text>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.name}
                description={service.shortDescription}
                icon={service.icon}
                slug={service.slug}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/usluge">
              <Button size="lg" variant="primary" className="shadow-xl hover:scale-105 transition-transform">
                <i className="ri-arrow-right-line mr-2"></i>
                Pogledajte sve usluge
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Team Section */}
      <Section background="surface" spacing="lg">
        <Container>
          <div className="text-center space-y-4 mb-16">
            <div className="inline-block px-4 py-1.5 bg-accent/10 rounded-full text-accent font-semibold text-sm mb-2">
              Naš tim
            </div>
            <Heading level={2} color="primary" align="center" className="text-4xl md:text-5xl font-bold">
              Upoznajte naš tim
            </Heading>
            <Text size="lg" color="muted" align="center" className="max-w-2xl mx-auto text-lg">
              Stručnjaci posvećeni vašem zdravlju i lijepom osmijehu
            </Text>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTeam.map((member) => (
              <TeamCard
                key={member.name}
                name={member.name}
                role={member.role}
                bio={member.bio}
                image={member.image}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/nas-tim">
              <Button size="lg" variant="outline" className="shadow-lg hover:scale-105 transition-transform">
                <i className="ri-team-line mr-2"></i>
                Upoznajte cijeli tim
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Testimonials Section */}
      <Section background="muted" spacing="lg">
        <Container>
          <div className="text-center space-y-4 mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-2">
              Recenzije
            </div>
            <Heading level={2} color="primary" align="center" className="text-4xl md:text-5xl font-bold">
              Šta kažu naši pacijenti
            </Heading>
            <Text size="lg" color="muted" align="center" className="max-w-2xl mx-auto text-lg">
              Vaše zadovoljstvo je naša najveća nagrada
            </Text>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                text={testimonial.text}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section background="default" spacing="lg" className="relative overflow-hidden">
        <Container className="relative z-10">
<div className="max-w-6xl mx-auto px-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-accent mb-10 text-center">
            Kako do nas & zakažite pregled
          </h2>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">


    {/* LEFT SIDE – tekst + CTA */}
            <div className="flex flex-col justify-center bg-gradient-to-br from-primary via-primary-light to-primary rounded-3xl p-8 sm:p-10 text-center shadow-xl">
      <Heading
        level={2}
        className="text-white text-3  xl md:text-3xl font-bold"
      >
        Spremni za lijep osmijeh?
      </Heading>

      <Text size="lg" className="text-white/95 text-xl mt-10">
        Zakažite svoj pregled danas i započnite put ka zdravim zubima
      </Text>

      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
        <a href={`tel:${clinicInfo.contact.phone}`}>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90 shadow-2xl hover:scale-105 transition-transform text-lg px-10 py-5"
          >
            <i className="ri-phone-line mr-2 text-xl"></i>
            Pozovite nas
          </Button>
        </a>

        {/* <Link to="/kontakt">
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary shadow-xl text-lg px-10 py-5"
          >
            <i className="ri-calendar-line mr-2 text-xl"></i>
            Online zakazivanje
          </Button>
        </Link> */}
      </div>
    </div>

    {/* RIGHT SIDE – mapa */}
    <Card variant="elevated" padding="none" className="overflow-hidden w-full h-full">
      <div className="aspect-[16/9] w-full">
        <iframe
          src={clinicData.mapEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokacija ordinacije"
        />
      </div>
    </Card>

  </div>
</div>


        </Container>
      </Section>
    </>
  );
}
