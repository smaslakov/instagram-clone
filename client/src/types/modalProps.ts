import { PostProps } from '@/types/postProps';

export type ModalProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  post: PostProps;
};
