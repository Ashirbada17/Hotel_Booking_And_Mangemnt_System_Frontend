import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Icon from '@/components/ui/icon';
import { ERROR_FALLBACK } from '@/config/app.config';
import { PATHS } from '@/config/path.config';
import useMutation from '@/lib/hooks/useMutation';
import { useAdminContext } from '@/lib/providers/admin-context-provider';
import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';


const DeleteHotelConfirmationDialog = ({ openDialog, setOpenDialog }) => {
  const navigate = useNavigate();
  const { hotelId } = useParams();
  const { mutate, pending } = useMutation(`/admin/hotels/${hotelId}`, 'DELETE');
  const deleteHotelHandler = React.useCallback(() => {
    mutate(null, {
      onSuccess: () => {
        setOpenDialog(false);
        navigate(PATHS.ADMIN.LIST_HOTELS);
      },
      onError: (error) => {
        toast(error.message || ERROR_FALLBACK.TITLE, {
          type: 'error',
        });
      },
    });
  }, []);

  return (
    <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Hotel Hotel</AlertDialogTitle>
          <AlertDialogDescription className="leading-relaxed">
            Are you sure you want to delete this hotel? This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={deleteHotelHandler}
            disabled={pending}
          >
            Yes, Delete My Hotel
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

const HotelSettings = ({ active, onActivated }) => {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const { mutate: activateHotel, pending: activating } = useMutation(
    `/admin/hotels/${hotelId}/activate`,
    'PATCH'
  );

  const openDeleteConfirmationDialog = React.useCallback(() => {
    setOpenDialog(true);
    setDropdownOpen(false);
  }, [setDropdownOpen, setOpenDialog]);

  const handleActivate = React.useCallback(() => {
    setDropdownOpen(false);
    activateHotel(null, {
      onSuccess: () => {
        toast.success('Hotel activated successfully! Inventory has been initialized.');
        if (onActivated) onActivated();
      },
      onError: (error) => {
        toast.error(error.message || ERROR_FALLBACK.TITLE);
      },
    });
  }, [activateHotel, onActivated]);

  return (
    <React.Fragment>
      <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
        <DropdownMenuTrigger asChild>
          <Button size="icon" className="w-8 h-8" variant="ghost" disabled={activating}>
            <Icon icon="more" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          {!active && (
            <DropdownMenuItem onClick={handleActivate}>
              Activate Hotel
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onClick={() => navigate(`/admin/hotels/${hotelId}/edit`)}
          >
            Edit Hotel Details
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={openDeleteConfirmationDialog}
            className="text-destructive focus:text-destructive"
          >
            Delete Hotel
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteHotelConfirmationDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
      />
    </React.Fragment>
  );
};

const HotelMetaInfo = ({ name, address, photo, active }) => {
  const { hotel, refetchHotel } = useAdminContext();
  
  return (
    <article className="flex items-center justify-between p-4 border rounded-md">
      <div className="flex gap-4">
        <img
          src={photo}
          alt={name}
          width={150}
          height={100}
          className="rounded-md"
        />
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold leading-none">{name}</h2>
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${
                  active
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}
              >
                {active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-muted-foreground">{address}</p>
          </div>
        </div>
      </div>
      <HotelSettings active={active} onActivated={refetchHotel} />
    </article>
  );
};

export default HotelMetaInfo