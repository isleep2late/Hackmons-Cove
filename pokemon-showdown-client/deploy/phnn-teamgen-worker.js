'use strict';

const phnnTeamgen = require('./phnn-teamgen');

process.on('message', message => {
	let out;
	try {
		out = phnnTeamgen.generateTeam(String(message.format));
	} catch (e) {
		out = { error: 'Internal team generator error.' };
	}
	process.send({ id: message.id, out });
});
