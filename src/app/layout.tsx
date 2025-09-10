import Navbar from '../components/navbar';
import './globals.css';
import{ReactNode} from 'react';
//TODO: CREAR EL ARCHIVO CON ESTILOS PREDETERMINADOS PARA EL PROYECTO

export const metadata = {
  title: 'Clave listas y renderizado',
  description: 'Aprendiendo React con Next.js',
};

// opcion 1: tipar el children
interface RootLayoutProps{
  children: ReactNode;
}

export default function RootLayout({children}: RootLayoutProps){
return (
  <html lang="es">
    <body>
      <Navbar />
      {children}
    </body>
  </html>
)

}


  

