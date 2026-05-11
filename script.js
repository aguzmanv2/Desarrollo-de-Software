const formulario = document.getElementById('formularioRegistro');
const mensajeConfirmacion = document.getElementById('mensajeConfirmacion');
const textoConfirmacion = document.getElementById('textoConfirmacion');
const toggleBtn = document.getElementById('toggleInfoBtn');
const infoDetalle = document.getElementById('infoDetalle');

const camposFormulario = {
    nombre: document.getElementById('nombre'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    terminos: document.getElementById('terminos'),
    plan: document.querySelectorAll('input[name="plan"]')
};

const mensajesError = {
    nombre: document.getElementById('error-nombre'),
    email: document.getElementById('error-email'),
    password: document.getElementById('error-password'),
    confirmPassword: document.getElementById('error-confirmPassword'),
    terminos: document.getElementById('error-terminos')
};

toggleBtn.addEventListener('click', function() {
    toggleBtn.classList.toggle('activo');
    infoDetalle.classList.toggle('visible');
    
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
});

function validarNombre(nombre) {
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/;
    return regex.test(nombre.trim());
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
}

function validarPassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
}

function mostrarError(campo, mensaje) {
    const inputElement = camposFormulario[campo];
    const errorElement = mensajesError[campo];
    
    inputElement.classList.add('error');
    errorElement.textContent = mensaje;
    errorElement.classList.add('visible');
}

function limpiarError(campo) {
    const inputElement = camposFormulario[campo];
    const errorElement = mensajesError[campo];
    
    inputElement.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('visible');
}

function validarCampoEnTiempoReal(nombreCampo, valor) {
    let esValido = true;
    let mensaje = '';

    switch(nombreCampo) {
        case 'nombre':
            if (!valor.trim()) {
                esValido = false;
                mensaje = 'El nombre es requerido';
            } else if (valor.trim().length < 3) {
                esValido = false;
                mensaje = 'El nombre debe tener al menos 3 caracteres';
            } else if (!validarNombre(valor)) {
                esValido = false;
                mensaje = 'El nombre solo puede contener letras y espacios';
            }
            break;

        case 'email':
            if (!valor.trim()) {
                esValido = false;
                mensaje = 'El email es requerido';
            } else if (!validarEmail(valor)) {
                esValido = false;
                mensaje = 'Por favor ingresa un email válido';
            }
            break;

        case 'password':
            if (!valor) {
                esValido = false;
                mensaje = 'La contraseña es requerida';
            } else if (valor.length < 8) {
                esValido = false;
                mensaje = 'La contraseña debe tener mínimo 8 caracteres';
            } else if (!validarPassword(valor)) {
                esValido = false;
                mensaje = 'Debe contener mayúsculas, minúsculas y números';
            }
            break;

        case 'confirmPassword':
            if (!valor) {
                esValido = false;
                mensaje = 'Confirma tu contraseña';
            } else if (valor !== camposFormulario.password.value) {
                esValido = false;
                mensaje = 'Las contraseñas no coinciden';
            }
            break;
    }

    if (esValido) {
        limpiarError(nombreCampo);
    } else {
        mostrarError(nombreCampo, mensaje);
    }

    return esValido;
}

camposFormulario.nombre.addEventListener('blur', function() {
    validarCampoEnTiempoReal('nombre', this.value);
});

camposFormulario.nombre.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        validarCampoEnTiempoReal('nombre', this.value);
    }
});

camposFormulario.email.addEventListener('blur', function() {
    validarCampoEnTiempoReal('email', this.value);
});

camposFormulario.email.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        validarCampoEnTiempoReal('email', this.value);
    }
});

camposFormulario.password.addEventListener('blur', function() {
    validarCampoEnTiempoReal('password', this.value);
    if (camposFormulario.confirmPassword.value) {
        validarCampoEnTiempoReal('confirmPassword', camposFormulario.confirmPassword.value);
    }
});

camposFormulario.password.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        validarCampoEnTiempoReal('password', this.value);
    }
});

camposFormulario.confirmPassword.addEventListener('blur', function() {
    validarCampoEnTiempoReal('confirmPassword', this.value);
});

camposFormulario.confirmPassword.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        validarCampoEnTiempoReal('confirmPassword', this.value);
    }
});

function validarFormularioCompleto() {
    let esValido = true;

    esValido &= validarCampoEnTiempoReal('nombre', camposFormulario.nombre.value);
    esValido &= validarCampoEnTiempoReal('email', camposFormulario.email.value);
    esValido &= validarCampoEnTiempoReal('password', camposFormulario.password.value);
    esValido &= validarCampoEnTiempoReal('confirmPassword', camposFormulario.confirmPassword.value);

    if (!camposFormulario.terminos.checked) {
        mostrarError('terminos', 'Debes aceptar los términos y condiciones');
        esValido = false;
    } else {
        limpiarError('terminos');
    }

    const planSeleccionado = Array.from(camposFormulario.plan).some(radio => radio.checked);
    if (!planSeleccionado) {
        mostrarError('terminos', 'Por favor selecciona un plan');
        esValido = false;
    }

    return esValido;
}

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    if (!validarFormularioCompleto()) {
        console.warn('Validación fallida - Formulario incompleto');
        return;
    }

    const datosFormulario = recopilarDatos();

    mostrarConfirmacion(datosFormulario);

    console.log('Datos del formulario a enviar:', datosFormulario);
});

function recopilarDatos() {
    const planSeleccionado = Array.from(camposFormulario.plan)
        .find(radio => radio.checked)
        .value;

    const newsletter = document.getElementById('newsletter').checked;

    return {
        nombre: camposFormulario.nombre.value.trim(),
        email: camposFormulario.email.value.trim(),
        plan: planSeleccionado,
        newsletter: newsletter,
        timestamp: new Date().toLocaleString('es-ES')
    };
}

function mostrarConfirmacion(datos) {
    const { nombre, email, plan } = datos;
    const nombrePlan = plan === 'basico' ? 'Plan Básico (Gratuito)' : 'Plan Premium ($9.99/mes)';

    textoConfirmacion.innerHTML = `
        <strong>¡Bienvenido, ${nombre}!</strong><br><br>
        Tu cuenta ha sido creada exitosamente.<br><br>
        <div style="text-align: left; background: rgba(16, 185, 129, 0.1); padding: 12px; border-radius: 6px; margin: 12px 0;">
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Plan Seleccionado:</strong> ${nombrePlan}</p>
            <p><strong>Registro:</strong> ${datos.timestamp}</p>
        </div>
        Te enviaremos un email de confirmación en breve.
    `;

    mensajeConfirmacion.classList.remove('oculto');

    setTimeout(() => {
        formulario.reset();
    }, 500);

    setTimeout(() => {
        cerrarConfirmacion();
    }, 8000);
}

function cerrarConfirmacion() {
    mensajeConfirmacion.classList.add('oculto');
}

mensajeConfirmacion.addEventListener('click', function(evento) {
    if (evento.target === this) {
        cerrarConfirmacion();
    }
});

document.addEventListener('keydown', function(evento) {
    if (evento.key === 'Escape' && !mensajeConfirmacion.classList.contains('oculto')) {
        cerrarConfirmacion();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ AuthFlow - Plataforma de Registro Moderna');
    console.log('✓ Todas las funcionalidades de validación están activas');
    
    toggleBtn.setAttribute('aria-expanded', 'false');
    
    console.log('Ejemplo de datos a recopilar:', {
        nombre: 'Juan Pérez García',
        email: 'juan@example.com',
        plan: 'premium',
        newsletter: true,
        timestamp: new Date().toLocaleString('es-ES')
    });
});

function limpiarTodosLosErrores() {
    Object.keys(mensajesError).forEach(campo => {
        limpiarError(campo);
    });
}

Object.values(camposFormulario).forEach(campo => {
    if (campo && campo.addEventListener) {
        campo.addEventListener('focus', function() {
            this.parentElement?.classList?.add('focused');
        });

        campo.addEventListener('blur', function() {
            this.parentElement?.classList?.remove('focused');
        });
    }
});

camposFormulario.nombre.addEventListener('keypress', function(evento) {
    const char = String.fromCharCode(evento.which);
    if (!/[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(char)) {
        evento.preventDefault();
    }
});

camposFormulario.email.addEventListener('input', function() {
    this.value = this.value.toLowerCase();
});
