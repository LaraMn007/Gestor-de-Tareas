import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface Usuario {
  nombreCompleto: string;
  correo: string;
  contrasena: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) {}

  registrar(usuario: Usuario): boolean {
    const usuarios: Usuario[] = this.obtenerUsuarios();
    const existe = usuarios.find(u => u.correo === usuario.correo);
    if (existe) return false;
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    return true;
  }

  iniciarSesion(correo: string, contrasena: string): boolean {
    const usuarios: Usuario[] = this.obtenerUsuarios();
    const usuario = usuarios.find(
      u => u.correo === correo && u.contrasena === contrasena
    );
    if (usuario) {
      localStorage.setItem('usuarioActivo', JSON.stringify(usuario));
      return true;
    }
    return false;
  }

  cerrarSesion(): void {
    localStorage.removeItem('usuarioActivo');
    this.router.navigate(['/login']);
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('usuarioActivo');
  }

  obtenerUsuarioActivo(): Usuario | null {
    const data = localStorage.getItem('usuarioActivo');
    return data ? JSON.parse(data) : null;
  }

  private obtenerUsuarios(): Usuario[] {
    const data = localStorage.getItem('usuarios');
    return data ? JSON.parse(data) : [];
  }
}