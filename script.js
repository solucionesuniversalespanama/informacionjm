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

	function configurarCertificados() {
		const opciones = [...document.querySelectorAll('.opcion-estudio')];
		const titulo = document.getElementById('titulo-estudio');
		const descripcion = document.getElementById('descripcion-estudio');
		const enlaceCertificado = document.getElementById('enlace-certificado');
		const placeholder = document.getElementById('placeholder-certificado');
		const imagen = document.getElementById('imagen-certificado');

		if (!opciones.length) return;
		if (!titulo || !descripcion || !enlaceCertificado || !placeholder || !imagen) {
			console.error('Faltan elementos necesarios para mostrar los certificados.');
			return;
		}

		function mostrarCertificado(opcion) {
			const { titulo: nombre, descripcion: detalle, emisor, enlace, imagen: ruta } = opcion.dataset;
			if (!nombre || !detalle || !emisor || !enlace || !ruta) {
				console.error('La opción de educación no tiene todos sus datos.');
				return;
			}

			opciones.forEach((elemento) => {
				const activa = elemento === opcion;
				elemento.classList.toggle('activa', activa);
				elemento.setAttribute('aria-pressed', String(activa));
			});

			titulo.textContent = nombre;
			descripcion.textContent = detalle;
			enlaceCertificado.href = enlace;
			enlaceCertificado.textContent = `Ver certificado en ${emisor}`;
			imagen.alt = `Certificado de ${nombre}`;
			imagen.hidden = true;
			imagen.removeAttribute('src');
			placeholder.hidden = false;
			placeholder.textContent = 'Cargando imagen del certificado...';

			imagen.onload = () => {
				imagen.hidden = false;
				placeholder.hidden = true;
			};
			imagen.onerror = () => {
				imagen.hidden = true;
				placeholder.hidden = false;
				placeholder.textContent = 'La imagen aún no está disponible. Agrégala en la ruta indicada.';
			};
			imagen.src = ruta;
		}

		opciones.forEach((opcion) => {
			opcion.addEventListener('click', () => mostrarCertificado(opcion));
		});

		mostrarCertificado(opciones.find((opcion) => opcion.classList.contains('activa')) || opciones[0]);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', configurarSecciones);
		document.addEventListener('DOMContentLoaded', configurarCertificados);
	} else {
		configurarSecciones();
		configurarCertificados();
	}

	const anioActual = document.querySelector('[data-current-year]');
	if (anioActual) {
		anioActual.textContent = new Date().getFullYear();
	}
})();
