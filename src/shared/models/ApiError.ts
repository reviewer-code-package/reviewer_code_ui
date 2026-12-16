/** Erreur renvoyée par l'API, au format `Error` du Swagger : `{ "message": ... }`. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

export function toErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof TypeError) return "Impossible de joindre l'API. Le back est-il démarré ?";
  if (error instanceof Error) return error.message;
  return 'Erreur inattendue';
}
