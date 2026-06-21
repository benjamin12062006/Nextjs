# template-clean-architecture Projects

Monorepo con dos proyectos Next.js.

## Proyectos

### aprendiendonext
Proyecto de aprendizaje de Next.js con TypeScript, MDX y Tailwind CSS.

```bash
cd aprendiendonext
npm install
npm run dev
```

### finance-app
App de finanzas personales con Supabase (backend-agnostic architecture).

```bash
cd finance-app
npm install
cp .env.local.example .env.local  # completar con tus credenciales
npm run dev
```

## Notas

- Los archivos `.env.local` contienen credenciales sensibles y NO se suben al repo.
- Ver `.gitignore` para archivos y carpetas ignoradas.
- Ambos proyectos usan Next.js con patrones modernos de React.
