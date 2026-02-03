const app = Vue.createApp({
    data() {
        return {
            inventario: [
                { nombre: 'Manzana', cantidad: 4, precio: 5 }
            ],
            nuevaFruta: {
                nombre: '',
                cantidad: 0,
                precio: 0
            }
        }
    },
    computed: {
        totalFrutas() {
            return this.inventario.length;
        },
        subtotal() {
            return this.inventario.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
        },
        iva() {
            return this.subtotal * 0.16;
        },
        total() {
            return this.subtotal + this.iva;
        }
    },
    methods: {
        agregarFruta() {
            if (this.nuevaFruta.nombre && this.nuevaFruta.cantidad > 0) {
                this.inventario.push({ ...this.nuevaFruta });
                // Limpiar formulario
                this.nuevaFruta.nombre = '';
                this.nuevaFruta.cantidad = 0;
                this.nuevaFruta.precio = 0;
            }
        },
        eliminarFruta(index) {
            this.inventario.splice(index, 1);
        },
        cambiarCantidad(index, valor) {
            if (this.inventario[index].cantidad + valor >= 0) {
                this.inventario[index].cantidad += valor;
            }
        }
    }
});

app.mount('#componente');