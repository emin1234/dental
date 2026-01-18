import { Card, Text } from '../base';

interface TestimonialCardProps {
  name: string;
  text: string;
  rating: number;
}

export const TestimonialCard = ({ name, text, rating }: TestimonialCardProps) => {
  return (
    <Card variant="elevated" padding="lg" hover className="h-full border-2 border-transparent hover:border-accent transition-all duration-300">
      <div className="flex flex-col space-y-4">
        {/* Quote Icon */}
        <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-accent to-accent-light rounded-xl shadow-md">
          <i className="ri-double-quotes-l text-2xl text-white"></i>
        </div>
        
        {/* Rating */}
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <i
              key={i}
              className={`${
                i < rating ? 'ri-star-fill text-accent' : 'ri-star-line text-border-dark'
              } text-lg`}
            ></i>
          ))}
        </div>
        
        {/* Testimonial Text */}
        <Text color="muted" className="flex-1 leading-relaxed italic">
          "{text}"
        </Text>
        
        {/* Author */}
        <div className="flex items-center space-x-3 pt-4 border-t border-border">
          <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-full">
            <i className="ri-user-smile-line text-2xl text-primary"></i>
          </div>
          <div>
            <Text weight="medium" className="font-bold text-text">
              {name}
            </Text>
            <Text size="sm" color="muted" className="text-text-light">
              Pacijent
            </Text>
          </div>
        </div>
      </div>
    </Card>
  );
};
