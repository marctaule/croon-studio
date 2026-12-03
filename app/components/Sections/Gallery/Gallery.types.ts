import type { GalleryBlock } from '#shared/types/content'

export interface ComponentProps {
  section: Pick<GalleryBlock, 'images' | 'caption'>
}
