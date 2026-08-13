# SafeVitals — App de Monitoreo de Salud (Ionic + Angular)

Proyecto académico · Desarrollo integral: hardware, firmware Arduino y aplicación móvil para monitoreo de frecuencia cardíaca y otros signos vitales en tiempo real.

## Descripción

SafeVitals es una app móvil híbrida orientada a personas mayores o pacientes que requieren seguimiento continuo de salud. Combina lectura de sensores (frecuencia cardíaca, saturación de oxígeno) con recordatorios de medicación y seguimiento de citas médicas, en una interfaz simple y accesible.

## Pantallas implementadas

- **Welcome:** pantalla de bienvenida con transición animada hacia el login.
- **Login:** vista de inicio de sesión / registro con toggle entre ambos modos.
- **Home:** panel principal con:
  - Resumen de salud en vivo: frecuencia cardíaca (BPM), SpO2 y conteo de pasos.
  - Notificaciones de recordatorios de medicación y citas médicas.
  - Menú de accesos rápidos: citas médicas, historial médico, seguimiento de tratamiento y configuración de notificaciones.
  - Navegación inferior por tabs (home, estadísticas, perfil, configuración).

## Stack tecnológico

- **Ionic 8 + Angular 18** — framework híbrido para app multiplataforma (Android/iOS) desde una sola base de código.
- **Capacitor** — puente nativo (app, haptics, keyboard, status bar).
- **Arduino** — firmware para lectura de sensores de frecuencia cardíaca en tiempo real (hardware complementario al proyecto).

## Cómo ejecutarlo

```bash
npm install
ionic serve
```

Para build nativo (requiere Capacitor configurado):

```bash
ionic build
npx cap sync
```

## Estado del proyecto

Prototipo funcional de UI/UX con datos de ejemplo. Próximos pasos: conectar la lectura en vivo del sensor Arduino vía Bluetooth/Web Serial y persistencia de datos de usuario.

## Autor

**Matías Oroz**
