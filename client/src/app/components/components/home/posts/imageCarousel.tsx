import * as React from 'react';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/app/components/ui/carousel';
import Image from 'next/image';

interface ImageCarouselProps {
  fileUrls: string[];
}

export function ImageCarousel({ fileUrls }: ImageCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const handleDotClick = (index: number) => {
    if (api) {
      api.scrollTo(index);
    }
  };

  const hasMultipleImages = fileUrls.length > 1;

  return (
    <Carousel
      setApi={setApi}
      className="relative w-full min-w-md bg-gray-100 rounded-lg overflow-hidden"
    >
      {/* Carousel Content */}
      <CarouselContent>
        {fileUrls.map((fileUrl, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <CarouselItem key={index}>
            <div className="p-1">
              <Image
                src={fileUrl}
                alt={`Post photo ${index + 1}`}
                width={400}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Navigation Arrows */}
      {hasMultipleImages && (
        <>
          <CarouselPrevious
            className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10 text-white bg-gray-500 border-gray-500 rounded-full p-2"
            aria-label="Previous Slide"
          />
          <CarouselNext
            className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10 text-white bg-gray-500 border-gray-500 rounded-full p-2"
            aria-label="Next Slide"
          />
        </>
      )}

      {/* Pagination Bar */}
      {hasMultipleImages && current !== 1 && (
        <div className="absolute bottom-5 left-0 right-0">
          <div
            className={`flex justify-center transition-opacity duration-300 ${
              hasMultipleImages
                ? 'opacity-100'
                : 'opacity-0 pointer-events-none'
            }`}
          >
            {fileUrls.map((_, index) => (
              <button
                type="button"
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                className={`inline-block w-2 h-2 mx-1 rounded-full ${
                  index === current - 1 ? 'bg-gray-400' : 'bg-gray-200'
                }`}
                onClick={() => handleDotClick(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleDotClick(index);
                  }
                }}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === current - 1 ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>
      )}
    </Carousel>
  );
}
