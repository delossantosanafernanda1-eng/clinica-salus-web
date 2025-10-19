document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Simulación de Formulario de Contacto
    const contactoForm = document.getElementById('contactoForm');
    if (contactoForm) {
        contactoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validaciones básicas (Bootstrap ya maneja el 'required')
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;

            if (nombre && email) {
                alert('✅ Mensaje recibido de ' + nombre + '. Le responderemos a su correo ' + email + ' lo antes posible.');
                contactoForm.reset();
            }
        });
    }

    // 2. Simulación de Formulario de Reserva Rápida (Modal)
    const reservaForm = document.getElementById('reservaForm');
    if (reservaForm) {
        reservaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('reservaNombre').value;
            const especialidad = document.getElementById('reservaEspecialidad').value;

            if (nombre && especialidad) {
                alert(`📞 ¡Solicitud de cita para ${especialidad} recibida! Estimado(a) ${nombre}, le llamaremos en breve para confirmar los detalles.`);
                
                // Cierra el modal después del envío
                const modalElement = document.getElementById('reservaModal');
                const modal = bootstrap.Modal.getInstance(modalElement);
                if (modal) {
                    modal.hide();
                }
                reservaForm.reset();
            }
        });
    }
    
    // 3. Smooth Scroll (Manejado en gran parte por Bootstrap 5)
    // Se deja vacío ya que Bootstrap 5 maneja el smooth scroll en los enlaces nav-link.
});