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

	function configurarProyectos() {
		const opciones = [...document.querySelectorAll('.opcion-proyecto')];
		const tipo = document.getElementById('tipo-detalle-proyecto');
		const nombre = document.getElementById('nombre-proyecto');
		const descripcion = document.getElementById('descripcion-proyecto');
		const marcoLogo = document.getElementById('marco-logo-proyecto');
		const logo = document.getElementById('logo-proyecto');
		const logoFallback = document.getElementById('logo-proyecto-fallback');
		const estadistica = document.getElementById('estadistica-proyecto');
		const cantidadSuscriptores = document.getElementById('cantidad-suscriptores');
		const enlace = document.getElementById('enlace-proyecto');
		const textoEnlace = document.getElementById('texto-enlace-proyecto');

		if (!opciones.length) return;
		if (!tipo || !nombre || !descripcion || !marcoLogo || !logo || !logoFallback || !estadistica
			|| !cantidadSuscriptores || !enlace || !textoEnlace) {
			console.error('Faltan elementos necesarios para mostrar los proyectos.');
			return;
		}

		function mostrarProyecto(opcion) {
			const {
				tipo: categoria,
				nombre: titulo,
				descripcion: detalle,
				enlace: url,
				logo: imagenLogo,
				fondoLogo,
				suscriptores,
				accion
			} = opcion.dataset;

			if (!categoria || !titulo || !detalle || !url || !imagenLogo) {
				console.error('La opción de proyecto no tiene todos sus datos.');
				return;
			}

			opciones.forEach((elemento) => {
				const activa = elemento === opcion;
				elemento.classList.toggle('activa', activa);
				elemento.setAttribute('aria-pressed', String(activa));
			});

			tipo.textContent = categoria;
			nombre.textContent = titulo;
			descripcion.textContent = detalle;
			marcoLogo.classList.toggle('logo-proyecto-oscuro', fondoLogo === 'oscuro');
			enlace.href = url;
			textoEnlace.textContent = accion || 'Visitar canal';
			estadistica.hidden = !suscriptores;
			if (suscriptores) cantidadSuscriptores.textContent = suscriptores;

			logo.hidden = false;
			logoFallback.hidden = true;
			logo.alt = `Logo de ${titulo}`;
			logo.onerror = () => {
				logo.hidden = true;
				logoFallback.textContent = titulo.slice(0, 2).toUpperCase();
				logoFallback.hidden = false;
			};
			logo.src = imagenLogo;
		}

		opciones.forEach((opcion) => {
			opcion.addEventListener('click', () => mostrarProyecto(opcion));
		});

		mostrarProyecto(opciones.find((opcion) => opcion.classList.contains('activa')) || opciones[0]);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', configurarSecciones);
		document.addEventListener('DOMContentLoaded', configurarCertificados);
		document.addEventListener('DOMContentLoaded', configurarProyectos);
	} else {
		configurarSecciones();
		configurarCertificados();
		configurarProyectos();
	}

	const anioActual = document.querySelector('[data-current-year]');
	if (anioActual) {
		anioActual.textContent = new Date().getFullYear();
	}
})();
