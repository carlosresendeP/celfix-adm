import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import type { FirebaseWebConfig } from "../types";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

function readEnvConfig(): FirebaseWebConfig | null {
  const env = import.meta.env;
  const apiKey = env.VITE_FIREBASE_API_KEY;
  const authDomain = env.VITE_FIREBASE_AUTH_DOMAIN;
  const projectId = env.VITE_FIREBASE_PROJECT_ID;
  if (!apiKey || !authDomain || !projectId) return null;
  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || undefined,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || undefined,
    appId: env.VITE_FIREBASE_APP_ID || undefined,
  };
}

function initFirebase(config: FirebaseWebConfig) {
  if (getApps().length) {
    app = getApps()[0]!;
  } else {
    app = initializeApp({
      apiKey: config.apiKey,
      authDomain: config.authDomain,
      projectId: config.projectId,
      storageBucket: config.storageBucket || undefined,
      messagingSenderId: config.messagingSenderId || undefined,
      appId: config.appId || undefined,
    });
  }
  auth = getAuth(app);
  db = getFirestore(app);
  return { app, auth, db };
}

export function getFirebase() {
  if (!app || !auth || !db) {
    const config = readEnvConfig();
    if (config) return initFirebase(config);
    return { app: null, auth: null, db: null };
  }
  return { app, auth, db };
}

export function firebaseReady() {
  return Boolean(getFirebase().auth && getFirebase().db);
}

export function authErrorMessage(code: string): string {
  const map: Record<string, string> = {
    "auth/invalid-email": "E-mail inválido.",
    "auth/user-disabled": "Esta conta foi desativada.",
    "auth/user-not-found": "Usuário não encontrado.",
    "auth/wrong-password": "Senha incorreta.",
    "auth/invalid-credential": "E-mail ou senha incorretos.",
    "auth/email-already-in-use": "Este e-mail já está em uso.",
    "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
    "auth/too-many-requests": "Muitas tentativas. Aguarde um momento.",
    "auth/network-request-failed": "Falha de rede. Verifique sua conexão.",
    "auth/operation-not-allowed": "Login por e-mail não está disponível no momento.",
    "auth/invalid-api-key": "Configuração de acesso inválida.",
    "auth/unauthorized-domain": "Este domínio não está autorizado para login.",
  };
  return map[code] || "Não foi possível entrar. Confira e-mail e senha.";
}
