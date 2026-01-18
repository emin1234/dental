
import { Link } from 'react-router-dom';
import { Container, Text } from '../base';
import { clinicData, clinicInfo } from '../../data/clinic';
import dentalClinicLogo2 from '../../public/assets/dentalClinicLogo2.jpg'

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Container>
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* About */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
  {clinicData.haveLogo && <img
    src={clinicData.logo}
    alt="Dental Clinic Logo"
    className="h-10 md:h-12 w-auto transition-transform duration-300 group-hover:scale-105"
  />}
                <div>
                  <div className="text-lg font-bold">{clinicData.doctorName}</div>
                  <div className="text-sm text-white/70">Stomatološka ordinacija</div>
                </div>
              </div>
              <Text className="text-white/80 leading-relaxed">
                Vrhunska stomatološka njega sa više od {clinicData.stats.yearsOfExperience} godina iskustva u Sarajevu.
              </Text>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Brzi linkovi</h3>
              <nav className="flex flex-col space-y-3">
                <Link to="/" className="text-white/80 hover:text-primary transition-colors cursor-pointer flex items-center space-x-2 group">
                  <i className="ri-arrow-right-s-line group-hover:translate-x-1 transition-transform"></i>
                  <span>Početna</span>
                </Link>
                <Link to="/usluge" className="text-white/80 hover:text-primary transition-colors cursor-pointer flex items-center space-x-2 group">
                  <i className="ri-arrow-right-s-line group-hover:translate-x-1 transition-transform"></i>
                  <span>Naše usluge</span>
                </Link>
                <Link to="/nas-tim" className="text-white/80 hover:text-primary transition-colors cursor-pointer flex items-center space-x-2 group">
                  <i className="ri-arrow-right-s-line group-hover:translate-x-1 transition-transform"></i>
                  <span>Naš tim</span>
                </Link>
                <Link to="/cjenovnik" className="text-white/80 hover:text-primary transition-colors cursor-pointer flex items-center space-x-2 group">
                  <i className="ri-arrow-right-s-line group-hover:translate-x-1 transition-transform"></i>
                  <span>Cjenovnik</span>
                </Link>
                <Link to="/kontakt" className="text-white/80 hover:text-primary transition-colors cursor-pointer flex items-center space-x-2 group">
                  <i className="ri-arrow-right-s-line group-hover:translate-x-1 transition-transform"></i>
                  <span>Kontakt</span>
                </Link>
              </nav>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Kontakt</h3>
              <div className="space-y-3">
                <a
                  href={`tel:${clinicInfo.contact.phone}`}
                  className="flex items-start space-x-3 text-white/80 hover:text-primary transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <i className="ri-phone-line text-xl"></i>
                  </div>
                  <div>
                    <div className="text-sm text-white/60">Telefon</div>
                    <div className="font-semibold">{clinicInfo.contact.phone}</div>
                  </div>
                </a>
                <a
                  href={`mailto:${clinicInfo.contact.email}`}
                  className="flex items-start space-x-3 text-white/80 hover:text-primary transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <i className="ri-mail-line text-xl"></i>
                  </div>
                  <div>
                    <div className="text-sm text-white/60">Email</div>
                    <div className="font-semibold">{clinicInfo.contact.email}</div>
                  </div>
                </a>
                <div className="flex items-start space-x-3 text-white/80">
                  <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg">
                    <i className="ri-map-pin-line text-xl"></i>
                  </div>
                  <div>
                    <div className="text-sm text-white/60">Adresa</div>
                    <div className="font-semibold">{clinicInfo.address.full}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Radno vrijeme</h3>
              <div className="space-y-2">
                {clinicInfo.workingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-white/70">{schedule.day}:</span>
                    <span className="font-semibold text-white">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
      </Container>
    </footer>
  );
};
