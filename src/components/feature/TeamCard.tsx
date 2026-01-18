import { Card, Heading, Text } from '../base';

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const TeamCard = ({ name, role, bio, image }: TeamCardProps) => {
  return (
    <Card variant="elevated" padding="none" hover className="overflow-hidden group border-2 border-transparent hover:border-primary transition-all duration-300">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6 space-y-3 bg-gradient-to-b from-white to-background-surface">
        <Heading level={4} color="primary" className="text-xl font-bold">
          {name}
        </Heading>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 flex items-center justify-center bg-accent/10 rounded-lg">
            <i className="ri-stethoscope-line text-accent"></i>
          </div>
          <Text size="sm" color="muted" weight="medium" className="text-accent font-semibold">
            {role}
          </Text>
        </div>
        <Text size="sm" color="muted" className="line-clamp-10 leading-relaxed">
          {bio}
        </Text>
      </div>
    </Card>
  );
};
