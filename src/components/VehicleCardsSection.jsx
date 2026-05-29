import { ChevronRight } from "lucide-react";
import VehicleCard from "./VehicleCard";

const VehicleCardsSection = ({ bikes, liked, onToggleLike }) => {
  return (
    <>
      <div className="flex justify-between items-center mt-6 sm:mt-8 mb-3 sm:mb-4 gap-2">
        <h2 className="font-bold text-[16px] text-white leading-tight pr-2">
          Available Vehicles Near You
        </h2>
        <button
          type="button"
          className="text-green-500 flex items-center gap-1 shrink-0 whitespace-nowrap"
        >
          View all <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      <div className="overflow-x-auto pb-2 -mx-3 px-3 sm:-mx-4 sm:px-4 md:-mx-6 md:px-6 snap-x snap-mandatory scroll-smooth hide-scroll">
        <div className="flex gap-3 sm:gap-4 md:gap-5 w-max">
          {bikes.map((bike, index) => (
            <VehicleCard
              key={bike.name}
              bike={bike}
              isLiked={!!liked[index]}
              onToggleLike={() => onToggleLike(index)}
            />
          ))}
        </div>
      </div>     
    </>
  );
};

export default VehicleCardsSection;
