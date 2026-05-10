export class HttpClient {
  async get<T>(url: string): Promise<T> {
    const response = await fetch(url, { next: { revalidate: 300 } });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText} for ${url}`);
    }
    return response.json() as Promise<T>;
  }
}
