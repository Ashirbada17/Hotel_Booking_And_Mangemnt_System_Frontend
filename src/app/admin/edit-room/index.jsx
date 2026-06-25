import BackNavigation from '@/components/back-navigate';
import { LoadingSpinner } from '@/components/ui/loader';
import useQuery from '@/lib/hooks/useQuery';
import React from 'react';
import { useParams } from 'react-router';
import EditRoomForm from './edit-room-form';

const EditRoom = () => {
  const { hotelId, roomId } = useParams();
  const { data, pending } = useQuery({
    url: `/admin/hotels/${hotelId}/rooms/${roomId}`,
  });

  if (pending) {
    return <LoadingSpinner containerClassName="min-h-[calc(100vh-56px)]" />;
  }

  return (
    <div className="container p-4 max-w-[1536px] space-y-8">
      <div className="space-y-4">
        <BackNavigation
          text="Back to rooms"
          href={`/admin/hotels/${hotelId}/rooms`}
        />
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold">Edit Room</h1>
          <p className="text-sm text-muted-foreground">
            Modify room information and save changes
          </p>
        </div>
      </div>

      <EditRoomForm data={data} />
    </div>
  );
};

export default EditRoom;
