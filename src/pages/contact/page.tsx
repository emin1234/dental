import { useState } from 'react';
import { Container, Section, Button, Heading, Text, Card } from '../../components/base';
import { clinicData, clinicInfo } from '../../data/clinic';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      {/* Hero Section */}
      <Section background="default" spacing="md" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Modern%20dental%20clinic%20entrance%20and%20reception%2C%20welcoming%20professional%20environment%2C%20clean%20white%20surfaces%2C%20bright%20natural%20lighting%2C%20contemporary%20design%2C%20friendly%20atmosphere%2C%20medical%20facility%2C%20professional%20healthcare%20setting%2C%20organized%20space&width=1920&height=600&seq=contact-hero-1&orientation=landscape"
            alt="Contact Us"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/85"></div>
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Heading level={1} className="text-white">
              Kontaktirajte nas
            </Heading>
            <Text size="xl" className="text-white/90">
              Tu smo da odgovorimo na sva vaša pitanja i zakažemo vaš pregled
            </Text>
          </div>
        </Container>
      </Section>

      {/* Contact Content */}
      <Section background="surface" spacing="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            {/* <div>
              <Card variant="elevated" padding="lg">
                <div className="space-y-6">
                  <div>
                    <Heading level={3} color="primary">
                      Pošaljite nam poruku
                    </Heading>
                    <Text color="muted" className="mt-2">
                      Popunite formu i javićemo vam se u najkraćem roku
                    </Text>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                        Ime i prezime *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm bg-background-surface text-text"
                        placeholder="Vaše ime i prezime"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm bg-background-surface text-text"
                        placeholder="vas@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm bg-background-surface text-text"
                        placeholder="+387 XX XXX XXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                        Poruka *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        maxLength={500}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm bg-background-surface text-text resize-none"
                        placeholder="Vaša poruka..."
                      />
                      <Text size="xs" color="muted" className="mt-1">
                        Maksimalno 500 karaktera
                      </Text>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? 'Šalje se...' : 'Pošalji poruku'}
                    </Button>

                    {status === 'success' && (
                      <Card variant="bordered" padding="md" className="bg-success-light">
                        <div className="flex items-center space-x-2 text-success-dark">
                          <i className="ri-check-line"></i>
                          <Text size="sm" className="text-success-dark">
                            Poruka uspješno poslata!
                          </Text>
                        </div>
                      </Card>
                    )}
                  </form>
                </div>
              </Card>
            </div> */}

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Info Cards */}
              <Card variant="bordered" padding="lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-full flex-shrink-0">
                    <i className="ri-map-pin-line text-2xl text-accent"></i>
                  </div>
                  <div>
                    <Heading level={5} color="primary">
                      Adresa
                    </Heading>
                    <Text color="muted" className="mt-2">
                      {clinicInfo.address.full}
                    </Text>
                  </div>
                </div>
              </Card>

              <Card variant="bordered" padding="lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-full flex-shrink-0">
                    <i className="ri-phone-line text-2xl text-accent"></i>
                  </div>
                  <div>
                    <Heading level={5} color="primary">
                      Telefon
                    </Heading>
                    <a
                      href={`tel:${clinicInfo.contact.phone}`}
                      className="text-text-muted hover:text-accent transition-colors cursor-pointer mt-2 block"
                    >
                      {clinicInfo.contact.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card variant="bordered" padding="lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-full flex-shrink-0">
                    <i className="ri-mail-line text-2xl text-accent"></i>
                  </div>
                  <div>
                    <Heading level={5} color="primary">
                      Email
                    </Heading>
                    <a
                      href={`mailto:${clinicInfo.contact.email}`}
                      className="text-text-muted hover:text-accent transition-colors cursor-pointer mt-2 block"
                    >
                      {clinicInfo.contact.email}
                    </a>
                  </div>
                </div>
              </Card>

              {/* Working Hours */}
              <Card variant="bordered" padding="lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 rounded-full flex-shrink-0">
                    <i className="ri-time-line text-2xl text-accent"></i>
                  </div>
                  <div className="flex-1">
                    <Heading level={5} color="primary" className="mb-4">
                      Radno vrijeme
                    </Heading>
                    <div className="space-y-2">
                      {clinicInfo.workingHours.map((schedule) => (
                        <div key={schedule.day} className="flex justify-between text-sm">
                          <Text color="muted">{schedule.day}:</Text>
                          <Text weight="medium">{schedule.hours}</Text>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
              
            </div>

                      <div>
            <Card variant="elevated" padding="none" className="overflow-hidden">
              <div className="aspect-[21/9] w-full">
                <iframe
                  src={clinicData.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Clinic Location"
                ></iframe>
              </div>
            </Card>
          </div>
          </div>

          {/* Map */}

        </Container>
      </Section>
    </>
  );
}
