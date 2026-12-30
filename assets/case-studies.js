/* The topic buttons show one kind of case study, or all. Without this file they are links that jump to the card. */
(function () {
	'use strict';
	var chips = Array.prototype.slice.call(document.querySelectorAll('.is-chip'));
	var cards = ['healthcare', 'organizations', 'hospitality'].map(function (id) { return document.getElementById(id); });
	if (chips.length !== 4 || cards.indexOf(null) > -1) { return; }
	var on = chips[0].className, off = chips[1].className;
	chips.forEach(function (chip) {
		var id = chip.getAttribute('href').slice(1);
		chip.setAttribute('role', 'button');
		chip.setAttribute('aria-pressed', String(id === 'top'));
		function choose(e) {
			e.preventDefault();
			chips.forEach(function (c) { c.className = c === chip ? on : off; c.setAttribute('aria-pressed', String(c === chip)); });
			cards.forEach(function (card) { card.hidden = id !== 'top' && card.id !== id; });
		}
		chip.addEventListener('click', choose);
		chip.addEventListener('keydown', function (e) { if (e.key === ' ') { choose(e); } });
	});
})();
