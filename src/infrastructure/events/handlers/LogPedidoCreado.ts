// infrastructure/events/handlers/LogPedidoCreado.ts

export const logPedidoCreado = (event: any) => {
  console.log(
    `[LOG] Pedido creado para usuario ${event.payload.idUsuario}`
  );
};