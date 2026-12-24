        const display = document.querySelector('#time');
		const toggle = document.querySelector('#toggle');
		const lapButton = document.querySelector('#lap');
		const resetButton = document.querySelector('#reset');
		const laps = document.querySelector('#laps');
		let elapsed = 0, startedAt = 0, ticker = null, lastLap = 0;

		function format(ms) {
			const cs = Math.floor(ms / 10);
			const hours = Math.floor(cs / 360000);
			const minutes = Math.floor(cs / 6000) % 60;
			const seconds = Math.floor(cs / 100) % 60;
			const fraction = cs % 100;
			return `${hours ? String(hours).padStart(2, '0') + ':' : ''}${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(fraction).padStart(2, '0')}`;
		}
		function currentTime() { return elapsed + (ticker ? performance.now() - startedAt : 0); }
		function render() { display.textContent = format(currentTime()); }

		toggle.addEventListener('click', () => {
			if (ticker) {
				elapsed = currentTime();
				clearInterval(ticker); ticker = null;
				toggle.textContent = 'Resume'; lapButton.disabled = true;
				render();
			} else {
				startedAt = performance.now();
				ticker = setInterval(render, 10);
				toggle.textContent = 'Pause'; lapButton.disabled = false;
			}
			resetButton.disabled = false;
		});
		lapButton.addEventListener('click', () => {
			const current = currentTime();
			const row = document.createElement('li');
			const name = document.createElement('span');
			const value = document.createElement('span');
			name.textContent = `Lap ${laps.children.length + 1}`;
			value.textContent = `${format(current - lastLap)}  (${format(current)})`;
			row.append(name, value);
			laps.prepend(row);
			lastLap = current;
		});
		resetButton.addEventListener('click', () => {
			clearInterval(ticker); ticker = null; elapsed = 0; lastLap = 0;
			display.textContent = '00:00.00'; toggle.textContent = 'Start';
			lapButton.disabled = true; resetButton.disabled = true; laps.replaceChildren();
		});
	