export interface ConfiguracionRepository {
  obtener(clave: string): Promise<string | null>;
  actualizar(clave: string, valor: string): Promise<void>;
}