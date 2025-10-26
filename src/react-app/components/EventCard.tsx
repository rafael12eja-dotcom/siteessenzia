import { Link } from 'react-router';

interface EventCardProps {
  title: string;
  image: string;
  link: string;
}

export default function EventCard({ title, image, link }: EventCardProps) {
  return (
    <Link 
      to={link}
      className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 group-hover:opacity-90 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-serif text-2xl text-white mb-2">{title}</h3>
        <span className="inline-block px-4 py-2 bg-[#D4AF37] text-white text-sm rounded-full group-hover:bg-white group-hover:text-[#D4AF37] transition-colors duration-300">
          Saiba Mais
        </span>
      </div>
    </Link>
  );
}
