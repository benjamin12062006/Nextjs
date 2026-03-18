# UI de Settings y Avatar

## Settings (perfil basico)
- app/dashboard/settings/page.js carga user_metadata y lo pasa al formulario.
- app/dashboard/settings/components/settings-form.js usa updateSettings (server action).
- updateSettings actualiza user_metadata (fullName, defaultView).
- defaultView se usa en el dashboard para el rango inicial.

## Avatar
- app/dashboard/settings/avatar/page.js sube un archivo con uploadAvatar.
- uploadAvatar valida size (max 5 MB) y sube a Storage bucket "avatars".
- components/avatar.js pide signed URL y muestra imagen o fallback.

## Diagrama del avatar
```mermaid
sequenceDiagram
  participant UI as "AvatarPage"
  participant Actions as "uploadAvatar"
  participant Storage as "Supabase Storage"
  participant Profile as "auth.updateUser"

  UI->>Actions: upload file
  Actions->>Storage: upload to bucket avatars
  Storage-->>Actions: ok
  Actions->>Profile: save avatar path in user_metadata
  Profile-->>Actions: ok
  Actions-->>UI: success
```

## Configuracion recomendada de Storage
- Bucket: avatars
- Max file size: 5 MB (coincide con la validacion en actions).
- MIME types: image/jpeg, image/png, image/webp
- Bucket privado + signed URLs

## Adaptacion a otro storage
- Mantener uploadAvatar como unica puerta de entrada.
- Reemplazar supabase.storage por S3, GCS o storage propio.
- Guardar la ruta/URL en user_metadata o en una tabla dedicada.
