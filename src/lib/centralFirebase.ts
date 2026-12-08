import { initializeApp, getApps, type FirebaseApp } from "firebase/app"
import { initializeFirestore, type Firestore } from "firebase/firestore"
import { getStorage, type FirebaseStorage } from "firebase/storage"
import {
  getAuth,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from "firebase/auth"

// Secondary Firebase app configuration for Central de Anúncios (Database: anuncio)
const centralFirebaseConfig = {
  apiKey:
    import.meta.env.VITE_CENTRAL_FIREBASE_API_KEY ||
    "AIzaSyCRvd-eRCbbF7zV2SBCB_f79FV1vLeZYOo",
  authDomain:
    import.meta.env.VITE_CENTRAL_FIREBASE_AUTH_DOMAIN ||
    "central-de-anuncios-b62ca.firebaseapp.com",
  projectId:
    import.meta.env.VITE_CENTRAL_FIREBASE_PROJECT_ID ||
    "central-de-anuncios-b62ca",
  storageBucket:
    import.meta.env.VITE_CENTRAL_FIREBASE_STORAGE_BUCKET ||
    "central-de-anuncios-b62ca.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_CENTRAL_FIREBASE_MESSAGING_SENDER_ID ||
    "154895857005",
  appId:
    import.meta.env.VITE_CENTRAL_FIREBASE_APP_ID ||
    "1:154895857005:web:2078117b6db2cd0d001664",
}

// Check if the Central Firebase is configured with required keys
export const isCentralFirebaseConfigured = Boolean(
  centralFirebaseConfig.projectId && centralFirebaseConfig.apiKey,
)

let centralApp: FirebaseApp | null = null
let centralDb: Firestore | null = null
let centralAuth: Auth | null = null
let centralStorage: FirebaseStorage | null = null
const centralGoogleProvider = new GoogleAuthProvider()

if (isCentralFirebaseConfigured) {
  try {
    const existingApps = getApps()
    const centralAppExists = existingApps.find(
      (app) => app.name === "centralDeAnuncios",
    )

    if (centralAppExists) {
      centralApp = centralAppExists
    } else {
      centralApp = initializeApp(centralFirebaseConfig, "centralDeAnuncios")
    }

    // Connect to custom Firestore database "anuncio"
    centralDb = initializeFirestore(centralApp, {}, "anuncio")
    centralAuth = getAuth(centralApp)
    centralStorage = getStorage(centralApp)

  } catch (error) {
    console.warn("Central de Anúncios Firebase initialization warning:", error)
  }
} else {
  console.warn(
    "Central de Anúncios Firebase not configured. Set VITE_CENTRAL_FIREBASE_* environment variables.",
  )
}

/**
 * Retorna true quando a Central está conectada com uma conta Google
 * (as regras de segurança da Central recusam sessões anônimas).
 */
export function isCentralGoogleUser(user: User | null | undefined): boolean {
  return Boolean(user && !user.isAnonymous && user.email)
}

/** Espera a sessão salva da Central ser restaurada pelo navegador. */
export async function waitCentralAuthReady(): Promise<void> {
  if (centralAuth) await centralAuth.authStateReady()
}

/**
 * Garante que a Central está conectada com a conta Google do painel.
 * Lança um erro explicativo quando não está.
 */
export async function ensureCentralAuth(): Promise<string> {
  if (!centralAuth) throw new Error("Central de Anúncios não configurada.")
  await centralAuth.authStateReady()
  const user = centralAuth.currentUser
  if (user && isCentralGoogleUser(user)) return user.uid
  throw new Error(
    "A Central de Anúncios não está conectada à sua conta Google. Clique em \"Conectar Central\" e tente novamente.",
  )
}

/**
 * Conecta a Central reaproveitando o token Google obtido no login do painel
 * (sem abrir outra janela). Falha silenciosa: o botão "Conectar Central"
 * continua disponível como alternativa.
 */
export async function connectCentralWithAccessToken(
  accessToken: string,
): Promise<boolean> {
  if (!centralAuth) return false
  try {
    const credential = GoogleAuthProvider.credential(null, accessToken)
    await signInWithCredential(centralAuth, credential)
    return true
  } catch (e) {
    console.warn("Não foi possível conectar a Central automaticamente:", e)
    return false
  }
}

/** Conecta a Central com uma janela de login do Google (precisa de clique). */
export async function connectCentralWithPopup(): Promise<void> {
  if (!centralAuth) throw new Error("Central de Anúncios não configurada.")
  centralGoogleProvider.setCustomParameters({ prompt: "select_account" })
  await signInWithPopup(centralAuth, centralGoogleProvider)
}

/** Encerra a sessão da Central (usado no logout do painel). */
export async function disconnectCentral(): Promise<void> {
  if (centralAuth) await signOut(centralAuth)
}

export {
  centralApp,
  centralDb,
  centralAuth,
  centralStorage,
  centralGoogleProvider,
}
