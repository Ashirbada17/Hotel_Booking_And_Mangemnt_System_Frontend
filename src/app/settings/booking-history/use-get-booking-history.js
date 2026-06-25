import API_CONFIG from '@/config/api.config';
import useQuery from '@/lib/hooks/useQuery';

function useGetBookingHistory() {
  const { data, pending, error, refetchQuery } = useQuery({
    url: API_CONFIG.USER.BOOKING_HISTORY,
  });

  return { data, pending, error, refetchQuery };
}

export default useGetBookingHistory;
