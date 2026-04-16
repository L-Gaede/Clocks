const zones = [
    {id: 'nyc',   tz: 'America/New_York'},
    {id: 'berlin',tz: 'Europe/Berlin'}
];

function drawClock(ctx, radius, date) {
    ctx.clearRect(0, 0, radius * 2, radius * 2);
    ctx.translate(radius, radius);
    ctx.rotate(-Math.PI / 2); // start at 12 o’clock

    // Ziffern
    ctx.strokeStyle = '#333';
    ctx.lineWidth = radius * 0.02;
    for (let i = 0; i < 12; i++) {
        const angle = i * Math.PI / 6;
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(radius * 0.85, 0);
        ctx.lineTo(radius * 0.95, 0);
        ctx.stroke();
        ctx.rotate(-angle);
    }

    // Stunden-, Minuten- und Sekundenzeiger
    const hour = date.getHours() % 12;
    const minute = date.getMinutes();
    const second = date.getSeconds();

    // Stunde
    drawHand(ctx, ((hour + minute / 60) * Math.PI / 6), radius * 0.5, radius * 0.07);
    // Minute
    drawHand(ctx, ((minute + second / 60) * Math.PI / 30), radius * 0.75, radius * 0.07);
    // Sekunde
    drawHand(ctx, (second * Math.PI / 30), radius * 0.85, radius * 0.02, '#d00');

    ctx.rotate(Math.PI / 2);
    ctx.translate(-radius, -radius);
}

function drawHand(ctx, angle, length, width, color = '#333') {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    ctx.rotate(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(length, 0);
    ctx.stroke();
    ctx.rotate(-angle);
}

function updateClocks() {
    zones.forEach(zone => {
        const canvas = document.getElementById(zone.id);
        const ctx = canvas.getContext('2d');
        const radius = canvas.width / 2;
        const now = new Date();

        // Zeit in der jeweiligen Zeitzone ermitteln
        const localeString = now.toLocaleString('en-US', { timeZone: zone.tz });
        const zonedDate = new Date(localeString);

        drawClock(ctx, radius, zonedDate);
    });
}

// Initial zeichnen & jede Sekunde aktualisieren
updateClocks();
setInterval(updateClocks, 1000);