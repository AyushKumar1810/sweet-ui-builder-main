import { ArrowRight, MapPin, Star } from "lucide-react";
import { Button } from "./ui/button";
import temple1 from "@/assets/temple-1.jpg";
import temple2 from "@/assets/temple-2.jpg";
import temple3 from "@/assets/temple-3.jpg";

const places = [
  {
    id: 1,
    image: temple1,
    title: "Adi Badri Temples",
    location: "Chamoli",
    description: "Group of ancient temples built by Adi Shankaracharya, part of the Panch Badri circuit.",
    tags: ["Temple", "Charming"],
  },
  {
    id: 2,
    image: temple2,
    title: "Adi Badri Temples",
    location: "Chamoli",
    description: "Group of ancient temples built by Adi Shankaracharya, part of the Panch Badri circuit.",
    tags: ["Temple", "Charming"],
    featured: true,
  },
  {
    id: 3,
    image: temple3,
    title: "Adi Badri Temples",
    location: "Chamoli",
    description: "Group of ancient temples built by Adi Shankaracharya, part of the Panch Badri circuit.",
    tags: ["Temple", "Charming"],
  },
];

const PlacesSection = () => {
  return (
    <section id="destinations" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-foreground mb-10 lg:mb-14">
          Must Visit Places
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {places.map((place, index) => (
            <div
              key={place.id}
              className="card-travel animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={place.image}
                  alt={place.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {place.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span>{place.title}</span>
                </div>

                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{place.location}</span>
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {place.description}
                </p>

                <Button variant="explore" className="w-full">
                  Explore Now
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlacesSection;
