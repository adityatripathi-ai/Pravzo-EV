import { Gauge, Heart, Zap } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import Booking from "./Booking";

const VehicleCard = ({ bike, isLiked, onToggleLike }) => {
  return (
    <div className="bg-[#0f0f0f] text-[16px] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 border border-[#1f1f1f] hover:border-green-500/30 transition-colors min-w-[260px] sm:min-w-[280px] shrink-0 snap-start">
      <div className="flex justify-between items-start text-[16px] mb-3">
        <span
          className={`text-[16px] font-medium px-2 py-1 rounded-lg ${bike.badgeColor}`}
        >
          {bike.badge}
        </span>
        <button
          type="button"
          onClick={onToggleLike}
          className="p-1.5 rounded-full hover:bg-[#1a1a1a]"
          aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`w-4 h-4 ${
              isLiked ? "fill-green-500 text-green-500" : " text-white"
            }`}
          />
        </button>
      </div>

      <img
        src={bike.image}
        alt={bike.name}
        className={`h-[120px] min-[480px]:h-[130px] sm:h-[150px] text-[16px] rounded-lg sm:rounded-xl w-full object-cover ${bike.imagePosition ?? "object-center"}`}
      />

      <h3 className="mt-4 text-[16px] font-bold">{bike.name}</h3>

      <div className="flex gap-4 mt-2 text-[16px]">
        <span className="flex items-center gap-1">
          <Gauge className="w-3.5 h-3.5 text-[16px] text-green-500" />
          {bike.range}
        </span>
        <span className="flex text-[16px] items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-green-500" />
          {bike.speed}
        </span>
      </div>

      <div className="flex justify-between items-center text-[16px] mt-4">
        <h3 className="font-bold text-green-500">{bike.price}</h3>
        <span className=" text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
          Available
        </span>
      </div>


      <NavLink to="/bookNow">
   <button
        type="button"
        className="w-full bg-green-500 hover:bg-green-400 text-[16px] rounded-xl py-2.5 mt-4 text-black font-bold transition-colors"
      >
        Book Now
      </button>
      </NavLink>
    </div>
  );
};

export default VehicleCard;
