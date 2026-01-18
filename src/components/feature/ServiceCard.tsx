import { Link } from 'react-router-dom';
import { Card, Heading, Text } from '../base';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  slug: string;
}

export const ServiceCard = ({ title, description, icon, slug }: ServiceCardProps) => {
  return (
    <Link to={`/usluge/${slug}`} className="block cursor-pointer group">
      <Card variant="elevated" padding="lg" hover className="h-full border-2 border-transparent group-hover:border-primary transition-all duration-300">
        <div className="flex flex-col items-center text-center space-y-5">
          <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-primary to-primary-light rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
            <i className={`${icon} text-4xl text-white`}></i>
          </div>
          <Heading level={4} color="primary" className="text-xl font-bold group-hover:text-primary-light transition-colors">
            {title}
          </Heading>
          <Text color="muted" className="line-clamp-3 leading-relaxed">
            {description}
          </Text>
          <div className="flex items-center space-x-2 text-accent font-semibold pt-2 group-hover:gap-3 transition-all">
            <span>Saznajte više</span>
            <i className="ri-arrow-right-line text-xl group-hover:translate-x-1 transition-transform"></i>
          </div>
        </div>
      </Card>
    </Link>
  );
};
