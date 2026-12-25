    // Sayap & Lambung Pesawat berdasarkan shapeStyle
    const shape = this.shipConfig.shapeStyle ?? 0;
    const hullCol = this.shipConfig.hullColor || '#64748B';
    const accentCol = this.shipConfig.accentColor || '#38BDF8';

    if (shape === 0) {
      // Delta Interceptor
      ctx.fillStyle = hullCol;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(22, 12);
      ctx.lineTo(8, 16);
      ctx.lineTo(0, 10);
      ctx.lineTo(-8, 16);
      ctx.lineTo(-22, 12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(6, 6);
      ctx.lineTo(-6, 6);
      ctx.closePath();
      ctx.fill();
    } else if (shape === 1) {
      // Heavy Cruiser / Dreadnought
      ctx.fillStyle = hullCol;
      ctx.beginPath();
      ctx.moveTo(-14, -20);
      ctx.lineTo(-8, -20);
      ctx.lineTo(-6, -10);
      ctx.lineTo(6, -10);
      ctx.lineTo(8, -20);
      ctx.lineTo(14, -20);
      ctx.lineTo(25, 10);
      ctx.lineTo(14, 17);
      ctx.lineTo(-14, 17);
      ctx.lineTo(-25, 10);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accentCol;
      ctx.fillRect(-5, -11, 10, 16);
    } else if (shape === 2) {
      // Sleek Needle / Viper
      ctx.fillStyle = hullCol;
      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.lineTo(12, 14);
      ctx.lineTo(0, 18);
      ctx.lineTo(-12, 14);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accentCol;
      ctx.fillRect(-3, -10, 6, 20);
    } else if (shape === 3) {
      // Swept-back Phoenix / Dragon
      ctx.fillStyle = hullCol;
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(26, 4);
      ctx.lineTo(14, 18);
      ctx.lineTo(4, 14);
      ctx.lineTo(-4, 14);
      ctx.lineTo(-14, 18);
      ctx.lineTo(-26, 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(5, 8);
      ctx.lineTo(-5, 8);
      ctx.closePath();
      ctx.fill();
    } else if (shape === 4) {
      // Twin-Boom Pulsar / Nova
      ctx.fillStyle = hullCol;
      ctx.beginPath();
      ctx.moveTo(-16, -18);
      ctx.lineTo(-10, -18);
      ctx.lineTo(-4, -8);
      ctx.lineTo(4, -8);
      ctx.lineTo(10, -18);
      ctx.lineTo(16, -18);
      ctx.lineTo(18, 16);
      ctx.lineTo(10, 16);
      ctx.lineTo(6, 6);
      ctx.lineTo(-6, 6);
      ctx.lineTo(-10, 16);
      ctx.lineTo(-18, 16);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accentCol;
      ctx.fillRect(-4, -6, 8, 14);
    } else {
      // Angular Hexagon / Zenith / Celestial
      ctx.fillStyle = hullCol;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(18, -6);
      ctx.lineTo(14, 16);
      ctx.lineTo(-14, 16);
      ctx.lineTo(-18, -6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(8, 0);
      ctx.lineTo(-8, 0);
      ctx.closePath();
      ctx.fill();
    }

    // Kokpit
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.ellipse(0, -4, 3.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();