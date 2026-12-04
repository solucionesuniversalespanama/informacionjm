(() => {
	function configurarSecciones() {
		const enlacesMenu = [...document.querySelectorAll('nav a[href^="#"]')];
		const secciones = [...document.querySelectorAll('main section, main [data-seccion], .seccion')];

		if (!secciones.length) return;

		function actualizarEnlaces(id) {
			enlacesMenu.forEach((enlace) => {
				const activa = enlace.getAttribute('href') === `#${id}`;
				enlace.classList.toggle('activo', activa);
				if (activa) {
					enlace.setAttribute('aria-current', 'page');
				} else {
					enlace.removeAttribute('aria-current');
				}
			});
		}

		function mostrarSeccion(id) {
			const seccionActiva = secciones.find((seccion) => seccion.id === id);
			if (!seccionActiva) return false;

			secciones.forEach((seccion) => {
				seccion.hidden = seccion !== seccionActiva;
			});
			actualizarEnlaces(id);
			window.scrollTo({ top: 0, behavior: 'auto' });
			return true;
		}

		enlacesMenu.forEach((enlace) => {
			enlace.addEventListener('click', (evento) => {
				const id = enlace.getAttribute('href').slice(1);
				if (mostrarSeccion(id)) {
					evento.preventDefault();
					history.pushState(null, '', `#${id}`);
				}
			});
		});

		function aplicarRuta() {
			const id = location.hash.slice(1);
			if (!mostrarSeccion(id)) {
				const inicio = secciones.find((seccion) => seccion.id.toLowerCase() === 'inicio') || secciones[0];
				mostrarSeccion(inicio.id);
				actualizarEnlaces(document.getElementById(id) ? id : inicio.id);
			}
		}

		window.addEventListener('hashchange', aplicarRuta);
		window.addEventListener('popstate', aplicarRuta);
		aplicarRuta();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', configurarSecciones);
	} else {
		configurarSecciones();
	}
})();
