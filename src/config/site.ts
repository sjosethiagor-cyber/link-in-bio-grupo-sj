/**
 * Configurações centrais da plataforma Grupo SJ.
 *
 * Tudo que antes ficava repetido em vários arquivos (e-mail do dono,
 * domínio do site) mora aqui. As regras do Firestore/Storage e as Cloud
 * Functions não conseguem importar este arquivo: ao mudar o e-mail do dono,
 * atualize também `firestore.rules`, `firestore.central.rules`,
 * `storage.central.rules` e `functions/src/config.ts`.
 */

/** Conta Google do proprietário: acesso total ao painel e à Central. */
export const OWNER_EMAIL = "sjosethiago.r@gmail.com"

/** Endereço público do site, sem barra no final. */
export const SITE_URL = "https://www.somosgruposj.com.br"

/** Compara um e-mail com o do proprietário, ignorando maiúsculas e espaços. */
export function isOwnerEmail(email: string | null | undefined): boolean {
  return (email || "").trim().toLowerCase() === OWNER_EMAIL.toLowerCase()
}
