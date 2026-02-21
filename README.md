# 3D Furniture Configurator

A frontend-only Next.js 14 app for configuring and previewing furniture in 3D using React Three Fiber and Drei.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Three Fiber** + **Drei**
- **Zustand** (state)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If `npm install` fails on Windows with `EPERM` or `ENOTEMPTY`, close other apps using the project folder and run `npm install` again, or use an empty folder and re-clone.

## Structure

- `app/` – App Router pages and layout
- `components/3d/` – R3F scene, canvas container, scene content
- `components/ui/` – Navbar and shared UI
- `lib/` – Zustand store and utilities
- `public/models/` – Place GLTF/GLB models here (e.g. `sofa.glb` for `SofaViewer`)

## Adding a model

1. Put your `.glb` or `.gltf` in `public/models/`. The **SofaViewer** component expects `public/models/sofa.glb`.
2. Use the reusable `SofaViewer` from `@/components/3d` for a full viewer (OrbitControls, HDRI, error handling). For custom scenes, use Drei’s `useGLTF` in `SceneContent.tsx` and drive state from `useConfiguratorStore()` in `lib/store.ts`.

## Build

```bash
npm run build
npm start
```
