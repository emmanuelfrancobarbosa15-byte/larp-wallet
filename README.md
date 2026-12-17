# Larp Wallet

Interfaz de escritorio educativa para Windows 11.

## Incluye
- Dashboard de escritorio con Electron y navegación funcional entre secciones.
- Saldos ficticios de BTC, ETH, SOL y USDC con detalle individual en **Activos**.
- Historial de **Actividad** simulada con filtros por tipo y estado.
- Gráfico de rendimiento interactivo por rango (`7D`, `1M`, `3M`, `1Y`).
- **Ajustes** con tema claro/oscuro, idioma ES/EN y personalización de color de acento (persistentes en `localStorage`).
- **Larp AI** integrado de forma local y educativa (sin claves API expuestas en el frontend).
- Compilación de instalador Windows mediante GitHub Actions (`oneClick: false`, `--publish never`).

## Crear el instalador
1. Sube todos los archivos de este proyecto a la raíz del repositorio.
2. Abre la pestaña **Actions** en GitHub.
3. Selecciona **Build Windows installer** y pulsa **Run workflow** (o espera a que termine el flujo tras el commit).
4. Abre la ejecución terminada y descarga el artefacto **Larp-Wallet-Setup**.

## Seguridad y alcance
Esta versión es únicamente una demostración de interfaz. No se conecta a blockchains, no almacena activos, no genera ni importa frases de recuperación, no gestiona claves privadas y no firma transacciones. Los saldos y movimientos son ficticios. Nunca introduzcas frases semilla, claves privadas ni credenciales reales.
