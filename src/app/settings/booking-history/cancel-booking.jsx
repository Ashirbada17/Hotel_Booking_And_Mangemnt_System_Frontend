import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import useMutation from '@/lib/hooks/useMutation';
import React from 'react';
import { toast } from 'sonner';

const CancelBooking = ({ bookingId, onCancelled }) => {
  const [open, setOpen] = React.useState(false);
  const { mutate, pending } = useMutation(
    `/bookings/${bookingId}/cancel`,
    'POST'
  );

  const cancelHandler = React.useCallback(() => {
    mutate(null, {
      onSuccess: () => {
        toast.success('Booking cancelled successfully');
        setOpen(false);
        if (onCancelled) onCancelled();
      },
      onError: (error) => {
        toast.error(error.message || 'Failed to cancel booking');
      },
    });
  }, [mutate, onCancelled]);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Cancel Booking
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
          <AlertDialogDescription className="leading-relaxed">
            Are you sure you want to cancel this booking? This action cannot be
            undone and a refund will be initiated as per the cancellation policy.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Keep Booking</AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={cancelHandler}
            disabled={pending}
            isLoading={pending}
          >
            Yes, Cancel Booking
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CancelBooking;
