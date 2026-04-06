import { MenuSemanal } from '../entities/MenuSemanal';

export interface MenuRepository {
  crear(menu: MenuSemanal): Promise<void>;
  actualizar(menu: MenuSemanal): Promise<void>;
  eliminar(id: number): Promise<void>;
  obtenerPorId(id: number): Promise<MenuSemanal | null>;
  obtenerActual(): Promise<MenuSemanal | null>;
}