// --- INICIO BLOQUE LEGACY ---
// Funciones de navegación para Level-Up Gamer
function testJavaScript() {
    console.log('JavaScript está funcionando correctamente');
    alert('JavaScript funciona!');
}
function goToInfoBlog() {
    window.location.href = 'info_Blog.html';
}
function goToHome() {
    window.location.href = 'html/index.html';
}
function goToProducts() {
    window.location.href = 'Productos.html';
}
function goToLogin() {
    window.location.href = 'Inicio_Sesion.html';
}
function goToProduct(productId) {
    window.location.href = `producto.html?id=${productId}`;
}
function goToContact() {
    window.location.href = '#contacto';
}
function goToAbout() {
    window.location.href = '#nosotros';
}
function goToBlogs() {
    window.location.href = '#blogs';
}
function goToRegister() {
    window.location.href = 'Registro.html';
}
function goToCart() {
    window.location.href = 'carrito.html';
}
function navigateTo(url) {
    window.location.href = url;
}
function navigateWithParams(baseUrl, params) {
    const url = new URL(baseUrl, window.location.origin);
    Object.keys(params).forEach(key => {
        url.searchParams.append(key, params[key]);
    });
    window.location.href = url.toString();
}
function openInNewTab(url) {
    window.open(url, '_blank');
}
function goBack() {
    window.history.back();
}
function goForward() {
    window.history.forward();
}
function reloadPage() {
    window.location.reload();
}
function navigateWithConfirmation(url, message = '¿Estás seguro de que quieres salir?') {
    if (confirm(message)) {
        window.location.href = url;
    }
}
function goToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.location.href = `#${sectionId}`;
    }
}
function navigateWithAnimation(url, animationClass = 'fade-out') {
    const body = document.body;
    body.classList.add(animationClass);
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}
function canNavigate() {
    return true;
}
function navigateWithValidation(url, validator) {
    if (validator && !validator()) {
        alert('No se puede navegar en este momento');
        return false;
    }
    window.location.href = url;
    return true;
}
function goToProductsByCategory(category) {
    const categoryUrls = {
        'consolas': 'Productos.html?categoria=consolas',
        'accesorios': 'Productos.html?categoria=accesorios',
        'computadores': 'Productos.html?categoria=computadores',
        'juegos': 'Productos.html?categoria=juegos'
    };
    const url = categoryUrls[category] || 'Productos.html';
    window.location.href = url;
}
function navigateWithData(url, data) {
    if (data) {
        localStorage.setItem('navigationData', JSON.stringify(data));
    }
    window.location.href = url;
}
function getNavigationData() {
    const data = localStorage.getItem('navigationData');
    if (data) {
        localStorage.removeItem('navigationData');
        return JSON.parse(data);
    }
    return null;
}
function navigateWithDelay(url, delay = 1000, message = '') {
    if (message) {
        alert(message);
    }
    setTimeout(() => {
        window.location.href = url;
    }, delay);
}
window.LevelUpGamer = window.LevelUpGamer || {};
Object.assign(window.LevelUpGamer, {
    testJavaScript,
    goToHome,
    goToProducts,
    goToRegister,
    goToProduct,
    goToContact,
    goToAbout,
    goToBlogs,
    goToLogin,
    goToCart,
    navigateTo,
    navigateWithParams,
    openInNewTab,
    goBack,
    goForward,
    reloadPage,
    navigateWithConfirmation,
    goToSection,
    navigateWithAnimation,
    canNavigate,
    navigateWithValidation,
    goToProductsByCategory,
    navigateWithData,
    getNavigationData,
    navigateWithDelay
});
// --- FIN BLOQUE LEGACY ---
function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();
    if (typeof updateCartCountGlobal === 'function') updateCartCountGlobal();
    if (typeof updateCartCountGlobal === 'function') updateCartCountGlobal();
}
window.LevelUpGamer.removeFromCart = removeFromCart;
function clearCart() {
    localStorage.removeItem('cart');
    if (typeof updateCartCount === 'function') updateCartCount();
    if (typeof updateCartCountGlobal === 'function') updateCartCountGlobal();
    if (typeof updateCartCountGlobal === 'function') updateCartCountGlobal();
}
window.LevelUpGamer.clearCart = clearCart;
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}
window.LevelUpGamer.getCart = getCart;
function updateCartCount() {
    const cart = getCart();
    document.querySelectorAll('a[href="carrito.html"]').forEach(el => {
        el.textContent = `Carrito (${cart.reduce((acc, item) => acc + (item.quantity || 1), 0)})`;
    });
}
window.LevelUpGamer.updateCartCount = updateCartCount;
function updateCartCountGlobal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    });
}

document.addEventListener('DOMContentLoaded', updateCartCountGlobal);
window.addEventListener('storage', updateCartCountGlobal);
window.LevelUpGamer.updateCartCountGlobal = updateCartCountGlobal;
function updateCartCountGlobal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    });
}

document.addEventListener('DOMContentLoaded', updateCartCountGlobal);
window.addEventListener('storage', updateCartCountGlobal);
window.LevelUpGamer.updateCartCountGlobal = updateCartCountGlobal;
// Funciones de navegación para Level-Up Gamer

// Función de prueba para verificar que JavaScript funciona
function testJavaScript() {
    console.log('JavaScript está funcionando correctamente');
    alert('JavaScript funciona!');
}

// Función para ir a la página de productos
function goToInfoBlog() {
    window.location.href = 'info_Blog.html';
}


// Función para ir a la página principal
function goToHome() {
    window.location.href = 'html/index.html';
}

// Función para ir a la página de productos
function goToProducts() {
    window.location.href = 'Productos.html';
}

// Función para ir a la página de registro
function goToLogin() {
    window.location.href = 'Inicio_Sesion.html';
}

// Función para ir a la página de un producto específico
function goToProduct(productId) {
    window.location.href = `producto.html?id=${productId}`;
}

// Función para ir a la página de contacto
function goToContact() {
    window.location.href = '#contacto';
}

// Función para ir a la página de nosotros
function goToAbout() {
    window.location.href = '#nosotros';
}

// Función para ir a la página de blogs
function goToBlogs() {
    window.location.href = '#blogs';
}

// Función para ir a la página de login
function goToRegister() {
    window.location.href = 'Registro.html';
}

// Función para ir al carrito
function goToCart() {
    window.location.href = 'carrito.html';
}

// Función genérica para navegar a cualquier URL
function navigateTo(url) {
    window.location.href = url;
}

// Función para navegar con parámetros
function navigateWithParams(baseUrl, params) {
    const url = new URL(baseUrl, window.location.origin);
    Object.keys(params).forEach(key => {
        url.searchParams.append(key, params[key]);
    });
    window.location.href = url.toString();
}

// Función para abrir en nueva pestaña
function openInNewTab(url) {
    window.open(url, '_blank');
}

// Función para ir hacia atrás en el historial
function goBack() {
    window.history.back();
}

// Función para ir hacia adelante en el historial
function goForward() {
    window.history.forward();
}

// Función para recargar la página
function reloadPage() {
    window.location.reload();
}

// Función para navegar con confirmación
function navigateWithConfirmation(url, message = '¿Estás seguro de que quieres salir?') {
    if (confirm(message)) {
        window.location.href = url;
    }
}

// Función para navegar a una sección específica de la misma página
function goToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Si no existe el elemento, intentar navegar por hash
        window.location.href = `#${sectionId}`;
    }
}

// Función para navegar con animación
function navigateWithAnimation(url, animationClass = 'fade-out') {
    const body = document.body;
    body.classList.add(animationClass);
    
    setTimeout(() => {
        window.location.href = url;
    }, 300); // Esperar 300ms para la animación
}

// Función para verificar si el usuario puede navegar
function canNavigate() {
    // Aquí puedes agregar lógica como verificar si hay cambios sin guardar
    return true;
}

// Función para navegar con validación
function navigateWithValidation(url, validator) {
    if (validator && !validator()) {
        alert('No se puede navegar en este momento');
        return false;
    }
    window.location.href = url;
    return true;
}

// Función para navegar a productos por categoría
function goToProductsByCategory(category) {
    const categoryUrls = {
        'consolas': 'Productos.html?categoria=consolas',
        'accesorios': 'Productos.html?categoria=accesorios',
        'computadores': 'Productos.html?categoria=computadores',
        'juegos': 'Productos.html?categoria=juegos'
    };
    
    const url = categoryUrls[category] || 'Productos.html';
    window.location.href = url;
}

// Función para navegar con datos en localStorage
function navigateWithData(url, data) {
    if (data) {
        localStorage.setItem('navigationData', JSON.stringify(data));
    }
    window.location.href = url;
}

// Función para recuperar datos de navegación
function getNavigationData() {
    const data = localStorage.getItem('navigationData');
    if (data) {
        localStorage.removeItem('navigationData'); // Limpiar después de usar
        return JSON.parse(data);
    }
    return null;
}

// Función para navegar con delay (útil para mostrar mensajes)
function navigateWithDelay(url, delay = 1000, message = '') {
    if (message) {
        alert(message);
    }
    setTimeout(() => {
        window.location.href = url;
    }, delay);
}

// Exportar funciones para uso global
window.LevelUpGamer = {
    testJavaScript,
    goToHome,
    goToProducts,
    goToRegister,
    goToProduct,
    goToContact,
    goToAbout,
    goToBlogs,
    goToLogin,
    goToCart,
    navigateTo,
    navigateWithParams,
    openInNewTab,
    goBack,
    goForward,
    reloadPage,
    navigateWithConfirmation,
    goToSection,
    navigateWithAnimation,
    canNavigate,
    navigateWithValidation,
    goToProductsByCategory,
    navigateWithData,
    getNavigationData,
    navigateWithDelay
    ,redirectIfAdminLogin // Añadido para redirección admin
    // CRUD Usuarios
    ,usuarios: []
    ,createUsuario: function(usuario) {
        usuario.id = Date.now();
        this.usuarios.push(usuario);
        return usuario;
    }
    ,readUsuarios: function() {
        return this.usuarios;
    }
    ,updateUsuario: function(id, nuevoUsuario) {
        const idx = this.usuarios.findIndex(u => u.id === id);
        if (idx !== -1) {
            this.usuarios[idx] = { ...this.usuarios[idx], ...nuevoUsuario };
            return true;
        }
        return false;
    }
    ,deleteUsuario: function(id) {
        const idx = this.usuarios.findIndex(u => u.id === id);
        if (idx !== -1) {
            this.usuarios.splice(idx, 1);
            return true;
        }
        return false;
    }
    // CRUD Productos
    ,productos: []
    ,createProducto: function(producto) {
        producto.id = Date.now();
        this.productos.push(producto);
        return producto;
    }
    ,readProductos: function() {
        return this.productos;
    }
    ,updateProducto: function(id, nuevoProducto) {
        const idx = this.productos.findIndex(p => p.id === id);
        if (idx !== -1) {
            this.productos[idx] = { ...this.productos[idx], ...nuevoProducto };
            return true;
        }
        return false;
    }
    ,deleteProducto: function(id) {
        const idx = this.productos.findIndex(p => p.id === id);
        if (idx !== -1) {
            this.productos.splice(idx, 1);
            return true;
        }
        return false;
    }
    // Obtener productos disponibles (stock > 0)
    ,getProductosDisponibles: function() {
        return this.productos.filter(p => p.stock > 0);
    }
    // Validación RUN
    ,validarRun: function(run) {
        if (!run || run.length < 7 || run.length > 9) return false;
        return /^[0-9]{7,8}[0-9Kk]$/.test(run);
    }
    // Validación correo
    ,validarCorreo: function(correo) {
        return /@(duocuc\.cl|profesor\.duocuc\.cl|duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/.test(correo);
    }
    // Regiones y comunas oficiales de Chile
    ,regiones: [
        { nombre: 'Arica y Parinacota', comunas: ['Arica', 'Camarones', 'Putre', 'General Lagos'] },
        { nombre: 'Tarapacá', comunas: ['Iquique', 'Alto Hospicio', 'Pozo Almonte', 'Camiña', 'Colchane', 'Huara', 'Pica'] },
        { nombre: 'Antofagasta', comunas: ['Antofagasta', 'Mejillones', 'Sierra Gorda', 'Taltal', 'Calama', 'Ollagüe', 'San Pedro de Atacama', 'Tocopilla', 'María Elena'] },
        { nombre: 'Atacama', comunas: ['Copiapó', 'Caldera', 'Tierra Amarilla', 'Chañaral', 'Diego de Almagro', 'Vallenar', 'Huasco', 'Freirina', 'Alto del Carmen'] },
        { nombre: 'Coquimbo', comunas: ['La Serena', 'Coquimbo', 'Andacollo', 'La Higuera', 'Paiguano', 'Vicuña', 'Illapel', 'Canela', 'Los Vilos', 'Salamanca', 'Ovalle', 'Combarbalá', 'Monte Patria', 'Punitaqui', 'Río Hurtado'] },
        { nombre: 'Valparaíso', comunas: ['Valparaíso', 'Viña del Mar', 'Concón', 'Quintero', 'Puchuncaví', 'Quilpué', 'Villa Alemana', 'Limache', 'Olmué', 'Casablanca', 'San Antonio', 'Cartagena', 'El Tabo', 'El Quisco', 'Algarrobo', 'Santo Domingo', 'Isla de Pascua', 'Juan Fernández', 'San Felipe', 'Catemu', 'Llaillay', 'Panquehue', 'Putaendo', 'Santa María', 'Los Andes', 'Calle Larga', 'Rinconada', 'San Esteban', 'La Calera', 'La Cruz', 'Nogales', 'Hijuelas', 'Petorca', 'Cabildo', 'Papudo', 'Zapallar'] },
        { nombre: 'Metropolitana de Santiago', comunas: ['Santiago', 'Cerrillos', 'Cerro Navia', 'Conchalí', 'El Bosque', 'Estación Central', 'Huechuraba', 'Independencia', 'La Cisterna', 'La Florida', 'La Granja', 'La Pintana', 'La Reina', 'Las Condes', 'Lo Barnechea', 'Lo Espejo', 'Lo Prado', 'Macul', 'Maipú', 'Ñuñoa', 'Pedro Aguirre Cerda', 'Peñalolén', 'Providencia', 'Pudahuel', 'Quilicura', 'Quinta Normal', 'Recoleta', 'Renca', 'San Joaquín', 'San Miguel', 'San Ramón', 'Vitacura', 'Puente Alto', 'Pirque', 'San José de Maipo', 'Colina', 'Lampa', 'Tiltil', 'San Bernardo', 'Buin', 'Calera de Tango', 'Paine', 'Melipilla', 'Alhué', 'Curacaví', 'María Pinto', 'San Pedro', 'Talagante', 'El Monte', 'Isla de Maipo', 'Padre Hurtado', 'Peñaflor'] },
        { nombre: 'Libertador General Bernardo O’Higgins', comunas: ['Rancagua', 'Machalí', 'Graneros', 'Mostazal', 'Codegua', 'Rengo', 'Malloa', 'Requínoa', 'Olivar', 'Doñihue', 'Coltauco', 'Coinco', 'Quinta de Tilcoco', 'San Vicente', 'Pichidegua', 'Peumo', 'Las Cabras', 'Cachapoal', 'San Fernando', 'Chimbarongo', 'San Vicente', 'Placilla', 'Nancagua', 'Palmilla', 'Peralillo', 'Pumanque', 'Santa Cruz', 'Lolol', 'Paredones', 'Pichilemu', 'La Estrella', 'Marchigüe'] },
        { nombre: 'Maule', comunas: ['Talca', 'San Clemente', 'Pelarco', 'Pencahue', 'Maule', 'San Rafael', 'Curepto', 'Constitución', 'Empedrado', 'Río Claro', 'Colbún', 'Linares', 'San Javier', 'Villa Alegre', 'Yerbas Buenas', 'Longaví', 'Retiro', 'Parral', 'Cauquenes', 'Chanco', 'Pelluhue'] },
        { nombre: 'Ñuble', comunas: ['Chillán', 'Chillán Viejo', 'Bulnes', 'Cobquecura', 'Coelemu', 'Coihueco', 'El Carmen', 'Ninhue', 'Ñiquén', 'Pemuco', 'Pinto', 'Quillón', 'Quirihue', 'Ránquil', 'San Carlos', 'San Fabián', 'San Ignacio', 'San Nicolás', 'Treguaco', 'Yungay'] },
        { nombre: 'Biobío', comunas: ['Concepción', 'Coronel', 'Chiguayante', 'Florida', 'Hualqui', 'Lota', 'Penco', 'San Pedro de la Paz', 'Santa Juana', 'Talcahuano', 'Tomé', 'Hualpén', 'Lebu', 'Arauco', 'Cañete', 'Contulmo', 'Curanilahue', 'Los Álamos', 'Tirúa', 'Los Ángeles', 'Antuco', 'Cabrero', 'Laja', 'Mulchén', 'Nacimiento', 'Negrete', 'Quilaco', 'Quilleco', 'San Rosendo', 'Santa Bárbara', 'Tucapel', 'Yumbel', 'Alto Biobío'] },
        { nombre: 'La Araucanía', comunas: ['Temuco', 'Carahue', 'Cunco', 'Curarrehue', 'Freire', 'Galvarino', 'Gorbea', 'Lautaro', 'Loncoche', 'Melipeuco', 'Nueva Imperial', 'Padre Las Casas', 'Perquenco', 'Pitrufquén', 'Pucón', 'Saavedra', 'Teodoro Schmidt', 'Toltén', 'Vilcún', 'Villarrica', 'Angol', 'Collipulli', 'Ercilla', 'Lonquimay', 'Los Sauces', 'Purén', 'Renaico', 'Traiguén', 'Victoria'] },
        { nombre: 'Los Ríos', comunas: ['Valdivia', 'Corral', 'Lanco', 'Los Lagos', 'Máfil', 'Mariquina', 'Paillaco', 'Panguipulli', 'La Unión', 'Futrono', 'Lago Ranco', 'Río Bueno'] },
        { nombre: 'Los Lagos', comunas: ['Puerto Montt', 'Calbuco', 'Cochamó', 'Fresia', 'Los Muermos', 'Maullín', 'Puerto Varas', 'Castro', 'Chonchi', 'Curaco de Vélez', 'Dalcahue', 'Puqueldón', 'Queilén', 'Quellón', 'Quemchi', 'Quinchao', 'Osorno', 'Puerto Octay', 'Purranque', 'Puyehue', 'Río Negro', 'San Juan de la Costa', 'San Pablo'] },
        { nombre: 'Aysén del General Carlos Ibáñez del Campo', comunas: ['Coyhaique', 'Lago Verde', 'Aysén', 'Cisnes', 'Guaitecas', 'Río Ibáñez', 'Chile Chico', 'Cochrane', 'O’Higgins', 'Tortel'] },
        { nombre: 'Magallanes y de la Antártica Chilena', comunas: ['Punta Arenas', 'Laguna Blanca', 'Río Verde', 'San Gregorio', 'Cabo de Hornos', 'Antártica', 'Porvenir', 'Primavera', 'Timaukel', 'Natales', 'Torres del Paine'] }
    ]
    ,cargarRegiones: function() {
        const regionSelect = document.getElementById('region');
        regionSelect.innerHTML = '<option value="">Seleccione...</option>';
        this.regiones.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r.nombre;
            opt.textContent = r.nombre;
            regionSelect.appendChild(opt);
        });
    }
    ,cargarComunas: function() {
        const regionSelect = document.getElementById('region');
        const comunaSelect = document.getElementById('comuna');
        comunaSelect.innerHTML = '<option value="">Seleccione...</option>';
        const region = this.regiones.find(r => r.nombre === regionSelect.value);
        if (region) {
            region.comunas.forEach(c => {
                const opt = document.createElement('option');
                opt.value = c;
                opt.textContent = c;
                comunaSelect.appendChild(opt);
            });
        }
    }
};

// Ejemplo de uso en HTML:
// Función para redireccionar a admin.html si las credenciales son de admin
function redirectIfAdminLogin(email, password) {
    // Credenciales de admin (puedes ajustar según tu lógica)
    const adminEmail = 'admin@levelup.com';
    const adminPassword = 'admin123';
    if (email === adminEmail && password === adminPassword) {
        window.location.href = 'admin.html';
        return true;
    }
    return false;
}

// Función para añadir producto al carrito
function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Buscar si el producto ya existe (por nombre y precio)
    const idx = cart.findIndex(p => p.name === product.name && p.price === product.price);
    if (idx !== -1) {
        // Si existe, incrementar cantidad
        cart[idx].quantity = (cart[idx].quantity || 1) + 1;
    } else {
        // Si no existe, agregar con cantidad 1
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();
    if (typeof updateCartCountGlobal === 'function') updateCartCountGlobal();
    alert(`Producto añadido: ${product.name}`);
}
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}
function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();
}
function clearCart() {
    localStorage.removeItem('cart');
    if (typeof updateCartCount === 'function') updateCartCount();
}
function updateCartCount() {
    const cart = getCart();
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    });
}

window.LevelUpGamer.addToCart = addToCart;
window.LevelUpGamer.getCart = getCart;
window.LevelUpGamer.removeFromCart = removeFromCart;
window.LevelUpGamer.clearCart = clearCart;
window.LevelUpGamer.updateCartCount = updateCartCount;
/*
<button onclick="LevelUpGamer.goToHome()">Ir a Inicio</button>
<button onclick="LevelUpGamer.goToProduct('juego-catan')">Ver Juego Catan</button>
<button onclick="LevelUpGamer.goToProductsByCategory('consolas')">Ver Consolas</button>
<button onclick="LevelUpGamer.navigateWithConfirmation('otra-pagina.html')">Salir con confirmación</button>
*/
