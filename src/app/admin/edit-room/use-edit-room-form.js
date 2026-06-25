import useMutation from '@/lib/hooks/useMutation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';

const EditRoomSchema = z.object({
  type: z.string().min(1, 'Room type is required'),
  basePrice: z.coerce.number().min(1, 'Base price is required'),
  photos: z.array(z.string()).nonempty('Room photos are required'),
  amenities: z.array(z.string()).nonempty('Amenities are required'),
  totalCount: z.coerce.number().min(1, 'Total count is required'),
  capacity: z.coerce.number().min(1, 'Capacity is required'),
});

export default function useEditRoomForm(room) {
  const { hotelId, roomId } = useParams();
  const { mutate, pending } = useMutation(
    `/admin/hotels/${hotelId}/rooms/${roomId}`,
    'PUT'
  );

  const form = useForm({
    resolver: zodResolver(EditRoomSchema),
    defaultValues: {
      type: room.type ?? '',
      basePrice: room.basePrice ?? 0,
      photos: room.photos ?? [],
      amenities: room.amenities ?? [],
      totalCount: room.totalCount ?? 0,
      capacity: room.capacity ?? 0,
    },
  });

  const updateRoomHandler = (data) => {
    mutate(data, {
      onSuccess: () => {
        toast.success('Room updated successfully');
      },
      onError: (error) => {
        toast.error(error.message || 'Something went wrong');
      },
    });
  };

  return { form, pending, updateRoomHandler };
}
