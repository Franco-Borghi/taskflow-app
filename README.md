# TaskFlow

App mobile de gestión de tareas desarrollada con **React Native** y **Expo** (Managed Workflow), como proyecto final del curso de Desarrollo de Aplicaciones de Coderhouse.

Cada usuario inicia sesión con su email (Firebase Authentication) y sus tareas se guardan en la nube (Cloud Firestore), separadas de las de los demás usuarios. En su perfil puede elegir una foto de la galería (`expo-image-picker`), que también se guarda en Firestore y se ve en toda la app.

## Probar la app en Expo

La app está publicada con **EAS Update** y se abre desde **Expo Go** (SDK 58).

- **Link de Expo:** `exp://u.expo.dev/2e94e21e-6257-41f6-866f-9f3b985818cd?channel-name=production`
- **Android:** escanear el QR con Expo Go o pegar el link en Expo Go → **Enter URL**. No hace falta cuenta de Expo.
- **iPhone:** Expo Go solo abre proyectos de cuentas de Expo a las que tenés acceso, así que hay que iniciar sesión en Expo Go con una cuenta invitada al proyecto.

<img src="docs/expo-go-qr.png" alt="QR para abrir TaskFlow en Expo Go" width="200" />

Después de abrirla, crear una cuenta desde la pantalla de registro.

## Capturas

Tomadas en el emulador de Android (Expo Go, SDK 58).

| Login                                | Registro                                   | Lista de tareas                                    |
| ------------------------------------ | ------------------------------------------ | -------------------------------------------------- |
| ![Login](docs/screenshots/login.png) | ![Registro](docs/screenshots/register.png) | ![Lista de tareas](docs/screenshots/task-list.png) |

| Detalle                                                   | Perfil sin foto                                        | Perfil con foto                                         |
| --------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| ![Detalle de una tarea](docs/screenshots/task-detail.png) | ![Perfil sin foto](docs/screenshots/profile-empty.png) | ![Perfil con foto](docs/screenshots/profile-avatar.png) |

## Cómo ejecutarlo localmente

Requisitos: [Node.js](https://nodejs.org/) (versión LTS) y la app **Expo Go** (SDK 58) en tu celular, o un emulador de Android o iOS.

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Franco-Borghi/taskflow-app.git
   cd taskflow-app
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear el `.env` a partir del ejemplo y completarlo con la configuración de una app web de Firebase (Consola de Firebase → Configuración del proyecto). El proyecto necesita Authentication con email y contraseña, y Firestore con las reglas de [`firestore.rules`](firestore.rules):

   ```bash
   cp .env.example .env
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npx expo start
   ```

5. Escanear el código QR con Expo Go (Android) o con la cámara (iOS). También podés presionar `a` para abrir el emulador de Android o `i` para el simulador de iOS.

6. Crear una cuenta desde la pantalla de registro.

Si no querés configurar Firebase, podés probar la versión publicada (ver [Probar la app en Expo](#probar-la-app-en-expo)).

## Publicar una versión nueva

Las variables de Firebase están cargadas en el entorno `production` de EAS (`npx eas-cli@latest env:push production --path .env`). Expo Go puede abrir la app porque solo usa módulos que Expo Go ya trae y el runtime está fijado a la versión del SDK (`"runtimeVersion": { "policy": "sdkVersion" }` en `app.json`).

```bash
npx eas-cli@latest update --channel production --environment production --message "Descripción del cambio"
```

## Scripts útiles

```bash
npx expo lint     # Revisar el código con ESLint y Prettier
npx tsc --noEmit  # Verificar los tipos de TypeScript
```

## Autor

Franco Borghi
