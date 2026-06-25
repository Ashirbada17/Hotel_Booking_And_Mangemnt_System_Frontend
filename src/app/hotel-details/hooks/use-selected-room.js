import { SEARCH_PARAMS_KEYS } from "@/config/app.config";
import dayjs from "dayjs";
import { useSearchParams } from "react-router";

function useGetSelectedRoomDetails(rooms=[]) {
  const [searchParams] = useSearchParams();

  const details = {
    totalPrice: 0,
    displayPrice: 0,
    discountPercentage: 0,
    selectedRoom: {}
  }

  const checkInDate = dayjs(searchParams.get(SEARCH_PARAMS_KEYS.CHECKIN));
  const checkOutDate = dayjs(searchParams.get(SEARCH_PARAMS_KEYS.CHECKOUT));
  const daysCount = checkOutDate.diff(checkInDate, 'day');
  const roomsCount = Number(searchParams.get(SEARCH_PARAMS_KEYS.ROOMS)) || 1;

  const selectedRoomId = Number(searchParams.get(SEARCH_PARAMS_KEYS.SELECTED_ROOM));

  if(!rooms || rooms.length ==0) return details;

  const room = rooms.find(item => item.id === selectedRoomId) ?? rooms[0];

  details.selectedRoom = room;
  details.discountPercentage = room.discountPercentage ?? 0;

  // displayPrice is the original (crossed-out) price before discount
  details.displayPrice = room.price * roomsCount * daysCount;
  // totalPrice is what the user actually pays after discount
  details.totalPrice = details.displayPrice * (1 - details.discountPercentage / 100);

  return details;
}

export default useGetSelectedRoomDetails;