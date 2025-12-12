import { Component } from '@angular/core';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css',
  standalone: false
})
export class ServiciosComponent {
  servicios = [
    {
      nombre: 'Corte Clásico',
      descripcion: 'Corte tradicional con tijera y navaja. Perfecto para un look elegante y profesional.',
      precio: 'Bs. 50',
      icono: '✂️',
      color: '#1e3a5f'
    },
    {
      nombre: 'Afeitado',
      descripcion: 'Afeitado clásico con navaja caliente y toalla caliente. Experiencia relajante y premium.',
      precio: 'Bs. 30',
      icono: '🪒',
      color: '#2c4a6b'
    },
    {
      nombre: 'Tintura',
      descripcion: 'Coloración profesional para cubrir canas o cambiar tu look. Productos de alta calidad.',
      precio: 'Bs. 80',
      icono: '🎨',
      color: '#1e3a5f'
    },
    {
      nombre: 'Corte + Barba',
      descripcion: 'Combo completo: corte de cabello y arreglo de barba. El paquete más completo.',
      precio: 'Bs. 70',
      icono: '💈',
      color: '#2c4a6b'
    },
    {
      nombre: 'Tratamiento Capilar',
      descripcion: 'Hidratación y cuidado profundo para tu cabello. Productos naturales y nutritivos.',
      precio: 'Bs. 60',
      icono: '✨',
      color: '#1e3a5f'
    },
    {
      nombre: 'Cejas y Bigote',
      descripcion: 'Arreglo profesional de cejas y bigote. Detalles que marcan la diferencia.',
      precio: 'Bs. 25',
      icono: '👨',
      color: '#2c4a6b'
    }
  ];
}
