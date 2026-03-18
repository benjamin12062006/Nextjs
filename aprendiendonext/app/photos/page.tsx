import Image from 'next/image';
import dog1 from '../../public/img/dogs/dog1.png';
import dog2 from '../../public/img/dogs/dog2.png';
import dog3 from '../../public/img/dogs/dog3.png';
import dog4 from '../../public/img/dogs/dog4.png';
import H1 from '@/components/h1';
export default function PhotosPage() {
    return (
      <>
        <div>
          <H1>My Photos</H1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-60 overflow-hidden">
              <Image
                src={dog1}
                alt="Dog 1"
                sizes='(max-width: 768px) 100vw, 50vw' //significa que en pantallas pequeñas ocupará el 100% del ancho y en pantallas más grandes el 50%
                // Esto es útil para mejorar el rendimiento y la carga de imágenes en diferentes dispositivos.
                className="object-cover w-full h-full rounded-lg"
                priority={true}
                quality={60} // Asegura que la imagen se cargue con la mejor calidad posible
                placeholder='blur' // Añade un efecto de desenfoque mientras la imagen se carga
              />
            </div>
            <div className="h-60 overflow-hidden">
              <Image
                src={dog2}
                alt="Dog 2"
                sizes='(max-width: 768px) 100vw, 50vw'
                className="object-cover w-full h-full rounded-lg"
                priority={true}
                quality={100} 
              />
            </div>
            <div className="h-60 overflow-hidden">
              <Image
                src={dog3}
                alt="Dog 3"
                sizes='(max-width: 768px) 100vw, 50vw'
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
            <div className="h-60 overflow-hidden">
              <Image
                src={dog4}
                alt="Dog 4"
                sizes='(max-width: 768px) 100vw, 50vw'
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </>
    );
}