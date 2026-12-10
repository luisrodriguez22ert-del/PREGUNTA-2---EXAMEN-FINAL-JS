const IGV = 0.18;
const DESCUENTO = 0.10;
const MONTO_MINIMO_DESCUENTO = 200;

const form = document.getElementById('registro');
const mensaje = document.getElementById('mensaje');

function mostrarMensaje(texto, esError = false) {
    mensaje.textContent = texto;
    mensaje.className = esError ? 'mensaje error' : 'mensaje ok';
}

function registrarPedido() {
    const nombre = document.getElementById('nombre').value.trim();
    const producto = document.getElementById('producto').value.trim();
    const cantidadTxt = document.getElementById('cantidad').value.trim();
    const precioTxt = document.getElementById('PrecioUnitario').value.trim();

    if (nombre === '') throw new Error('Ingrese un nombre.');
    if (producto === '') throw new Error('Ingrese un producto.');
    if (cantidadTxt === '' || precioTxt === '') {
        throw new Error('Ingrese la cantidad y el precio unitario.');
    }

    const cantidad = Number(cantidadTxt);
    const precioU = Number(precioTxt);

    if (!Number.isFinite(cantidad) || !Number.isFinite(precioU)) {
        throw new Error('La cantidad y el precio unitario deben ser valores numéricos.');
    }
    if (cantidad <= 0 || precioU <= 0) {
        throw new Error('La cantidad y el precio unitario deben ser mayores que cero.');
    }
    if (!Number.isInteger(cantidad)) {
        throw new Error('La cantidad de productos debe ser un número entero.');
    }

    const costo = cantidad * precioU;
    const costoIGV = costo * (1 + IGV);
    const aplicaDescuento = costoIGV >= MONTO_MINIMO_DESCUENTO;
    const total = aplicaDescuento ? costoIGV * (1 - DESCUENTO) : costoIGV;

    return { nombre, producto, cantidad, precioU, costo, costoIGV, aplicaDescuento, total };
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
        const p = registrarPedido();
        mostrarMensaje(
            `Pedido registrado para ${p.nombre}: ${p.cantidad} x ${p.producto}. ` +
            `Subtotal S/ ${p.costo.toFixed(2)}, con IGV S/ ${p.costoIGV.toFixed(2)}. ` +
            `${p.aplicaDescuento ? 'Descuento del 10% aplicado.' : 'No aplica descuento.'} ` +
            `Total a pagar: S/ ${p.total.toFixed(2)}`
        );
        form.reset();
    } catch (err) {
        mostrarMensaje(err.message, true);
    }
});
