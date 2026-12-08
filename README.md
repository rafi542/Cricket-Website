# React + Vite

## Firebase Authentication

Login and registration use Firebase Authentication with email and password.

1. Create a Firebase project and register a web app.
2. In Firebase Console, enable **Authentication > Sign-in method > Email/Password**.
3. Copy `.env.example` to `.env` and fill in the web app configuration values from **Project settings > Your apps**.
4. Restart the Vite development server after editing `.env`.

The Firebase web configuration is public client configuration; do not put service-account credentials in this file.

If Firebase settings are missing, the login and registration forms show a configuration message instead of attempting authentication.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
