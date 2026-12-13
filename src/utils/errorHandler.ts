export class APIError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "APIError";
    this.status = status;
  }
}

export function handleError(error: any): void {
  if (error instanceof APIError) {
    console.error(`API error ${error.status}: ${error.message}`);
  } else {
    console.error("Unknown error: ", error);
  }
}
