/**
 * Password gate for the static GitHub Pages demo.
 * Keeps the accepted password in session storage and offers a Salir button.
 */
(function () {
	'use strict';

	var KEY = 'arbolfamiliar_gate_access';
	var PASSWORD = 'demo';

	function stored() {
		try {
			return window.sessionStorage.getItem(KEY) === 'ok';
		} catch (error) {
			return false;
		}
	}

	function remember() {
		try {
			window.sessionStorage.setItem(KEY, 'ok');
		} catch (error) {
			/* Storage can be unavailable; the gate still works for this page. */
		}
	}

	function forget() {
		try {
			window.sessionStorage.removeItem(KEY);
		} catch (error) {
			/* Nothing to clear when storage is unavailable. */
		}
	}

	function build() {
		var overlay = document.createElement('div');
		overlay.className = 'gate-overlay';
		overlay.setAttribute('role', 'dialog');
		overlay.setAttribute('aria-modal', 'true');
		overlay.setAttribute('aria-labelledby', 'gate-title');
		overlay.innerHTML = '<section class="gate-card">' +
			'<p class="gate-kicker">Árbol genealógico de la familia</p>' +
			'<h1 class="gate-title" id="gate-title">Arbol Familia</h1>' +
			'<p class="gate-intro">Introduce la contraseña para acceder a la web.</p>' +
			'<p class="gate-error" hidden>Contraseña incorrecta. Inténtalo de nuevo.</p>' +
			'<form class="gate-form">' +
			'<label class="gate-label" for="gate-password">Contraseña</label>' +
			'<input class="gate-input" id="gate-password" type="password" autocomplete="current-password" required autofocus>' +
			'<button class="gate-submit" type="submit">Entrar</button>' +
			'</form>' +
			'</section>';

		var exit = document.createElement('form');
		exit.className = 'gate-exit';
		exit.hidden = true;
		exit.innerHTML = '<button class="gate-exit-button" type="submit">Salir</button>';

		document.body.appendChild(overlay);
		document.body.appendChild(exit);

		var form = overlay.querySelector('.gate-form');
		var input = overlay.querySelector('.gate-input');
		var error = overlay.querySelector('.gate-error');

		function lock() {
			forget();
			document.documentElement.classList.add('gate-locked');
			document.body.classList.add('gate-no-scroll');
			overlay.hidden = false;
			exit.hidden = true;
			error.hidden = true;
			input.value = '';
			input.focus();
		}

		function unlock() {
			remember();
			document.documentElement.classList.remove('gate-locked');
			document.body.classList.remove('gate-no-scroll');
			overlay.hidden = true;
			exit.hidden = false;
		}

		form.addEventListener('submit', function (event) {
			event.preventDefault();
			if (input.value === PASSWORD) {
				unlock();
				return;
			}
			error.hidden = false;
			input.focus();
			input.select();
		});

		exit.addEventListener('submit', function (event) {
			event.preventDefault();
			lock();
		});

		if (stored()) {
			unlock();
		} else {
			lock();
		}
	}

	if (document.body) {
		build();
	} else {
		document.addEventListener('DOMContentLoaded', build);
	}
})();
