// Moonlit Stacks · Living World Animations, StoryFX Pop-Ups, SoundFX & Lantern Catch Mini-Game

const SoundFX = (() => {
  let ctx = null;
  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  function tone(freq, dur = 0.28, type = 'sine', gainVal = 0.06, delay = 0) {
    if (typeof state === 'undefined' || !state.sound) return;
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }
  // Pentatonic guzheng-inspired scale (C5, D5, E5, G5, A5, C6, D6, E6)
  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
  return {
    play(kind) {
      if (typeof state === 'undefined' || !state.sound) return;
      try {
        if (kind === 'page') {
          const n = scale[Math.floor(Math.random() * 5)];
          tone(n, 0.22, 'triangle', 0.045, 0);
          tone(n * 1.5, 0.25, 'sine', 0.025, 0.05);
        } else if (kind === 'enter') {
          [0, 2, 3, 5].forEach((idx, i) => tone(scale[idx], 0.42, 'triangle', 0.05, i * 0.075));
        } else if (kind === 'star') {
          tone(880, 0.22, 'sine', 0.06, 0);
          tone(1318.5, 0.34, 'triangle', 0.055, 0.09);
        } else if (kind === 'popup') {
          tone(scale[4 + Math.floor(Math.random() * 3)], 0.28, 'sine', 0.032, 0);
        } else if (kind === 'bell') {
          tone(1046.5, 0.55, 'sine', 0.05, 0);
          tone(1567.98, 0.45, 'sine', 0.025, 0.03);
        } else if (kind === 'tea') {
          tone(587.33, 0.16, 'sine', 0.045, 0);
          tone(783.99, 0.24, 'sine', 0.04, 0.08);
        } else if (kind === 'thunder') {
          tone(95, 0.5, 'sawtooth', 0.03, 0);
          tone(68, 0.65, 'triangle', 0.035, 0.08);
        } else if (kind === 'win') {
          [0, 2, 3, 5, 7].forEach((idx, i) => tone(scale[idx], 0.38, 'triangle', 0.06, i * 0.08));
        } else if (kind === 'bonk') {
          tone(220, 0.18, 'sawtooth', 0.04, 0);
          tone(165, 0.2, 'triangle', 0.04, 0.06);
        } else if (kind === 'tap') {
          tone(scale[Math.floor(Math.random() * scale.length)], 0.26, 'sine', 0.04, 0);
        }
      } catch {}
    },
    toggle() {
      state.sound = !state.sound;
      save();
      if (state.sound) this.play('star');
      return state.sound;
    }
  };
})();

// ==================== BILINGUAL STORY-FX DETECTOR ====================
const StoryFX = (() => {
  const cues = [
    {
      id: 'system',
      re: /\b(system|mission|instance|points|host|alert|rank|quest|kpi|notification)\b|系统|任务|副本|宿主|提示|攻略/i,
      icon: '💠',
      label: 'SYSTEM NOTICE',
      badgeClass: 'fx-system',
      chibiMood: 'system',
      thought: 'Ding! System alert!',
      effect: 'spark'
    },
    {
      id: 'thunder',
      re: /\b(thunder|lightning|storm|tribulation|tempest|bolt)\b|雷|电|天劫|风暴|霹雳/i,
      icon: '⚡',
      label: 'Sky Rumbling',
      badgeClass: 'fx-thunder',
      chibiMood: 'awe',
      thought: 'Whoa, lightning!',
      effect: 'lightning'
    },
    {
      id: 'sword',
      re: /\b(sword|blade|dragon|immortal|qi|meridian|sect|cultivat\w*|martial|staff|duel|phoenix)\b|剑|刀|龙|仙|修|武|气|宗|侠|凤|棒/i,
      icon: '⚔️',
      label: 'Spirit Qi Surge',
      badgeClass: 'fx-sword',
      chibiMood: 'awe',
      thought: 'So cool!!',
      effect: 'slash'
    },
    {
      id: 'ghost',
      re: /\b(ghost|spirit|bell|midnight|haunt\w*|shadow|lantern|fox|cemetery|specter)\b|鬼|魂|妖|狐|铃|灯|灵|夜半/i,
      icon: '🏮',
      label: 'Lantern Spirit',
      badgeClass: 'fx-ghost',
      chibiMood: 'spooked',
      thought: 'Ooh, mysterious…',
      effect: 'lantern'
    },
    {
      id: 'snow',
      re: /\b(snow\w*|frost\w*|winter|ice|avalanche|blizzard|cold)\b|雪|霜|冬|寒|冰/i,
      icon: '❄️',
      label: 'Soft Snowfall',
      badgeClass: 'fx-snow',
      chibiMood: 'cozy',
      thought: 'Brr, snowy!',
      effect: 'snow'
    },
    {
      id: 'tea',
      re: /\b(tea|soup|bun|dumpling|cake|pancake|noodle|wine|cocoa|broth|kitchen|pastry|pudding|porridge|steamed|hotpot)\b|茶|汤|包|饺|糕|酒|面|厨|粥|火锅/i,
      icon: '🍵',
      label: 'Warm Aroma',
      badgeClass: 'fx-tea',
      chibiMood: 'tea',
      thought: 'Smells delicious~',
      effect: 'steam'
    },
    {
      id: 'blossom',
      re: /\b(blossom\w*|peach|petal\w*|flower\w*|plum|lotus|blush|scarlet|umbrella|heart|smile|kiss|hug|love|loved)\b|花|桃|梅|莲|爱|心|笑|伞|红耳/i,
      icon: '🌸',
      label: 'Drifting Petals',
      badgeClass: 'fx-blossom',
      chibiMood: 'blush',
      thought: 'My heart… ♡',
      effect: 'petals'
    },
    {
      id: 'rain',
      re: /\b(rain\w*|drizzle|puddle|river|waterfall|mist|cloud\w*|ocean|sea)\b|雨|河|雾|云|瀑|海/i,
      icon: '🌧️',
      label: 'Misty Rain',
      badgeClass: 'fx-rain',
      chibiMood: 'cozy',
      thought: 'Listening to rain…',
      effect: 'rain'
    },
    {
      id: 'stars',
      re: /\b(star\w*|moon\w*|galaxy|constellation|observatory|whale|comet|sky|heaven\w*)\b|星|月|银河|天宫|鲸|空/i,
      icon: '✨',
      label: 'Starlight Shimmer',
      badgeClass: 'fx-stars',
      chibiMood: 'sparkle',
      thought: 'Look at the stars!',
      effect: 'meteor'
    },
    {
      id: 'cute',
      re: /\b(tiger|cat|cub|paw|bear|bunny|duck|goose|geese|baby|toddler|chick|purr\w*)\b|虎|猫|崽|兔|熊|鸭|鹅|团子/i,
      icon: '🐾',
      label: 'Fluffy Moment',
      badgeClass: 'fx-cute',
      chibiMood: 'sparkle',
      thought: 'Too adorable!',
      effect: 'paws'
    }
  ];

  function analyze(text, worldTheme = 'cozy') {
    const matched = [];
    for (const c of cues) {
      if (c.re.test(text)) matched.push(c);
      if (matched.length >= 3) break;
    }
    if (!matched.length) {
      const defaults = {
        horror: cues[3], palace: cues[6], transmigration: cues[0],
        romance: cues[6], fantasy: cues[8], xianxia: cues[2], wuxia: cues[5], cozy: cues[9]
      };
      matched.push(defaults[worldTheme] || cues[8]);
    }
    return {
      cues: matched,
      primary: matched[0],
      effects: matched.map(m => m.effect)
    };
  }

  function spawnPopups(container, analysis) {
    if (!container) return;
    container.innerHTML = '';
    if (typeof state !== 'undefined' && state.calm) return;
    analysis.cues.forEach((cue, idx) => {
      const el = document.createElement('div');
      el.className = 'story-popup ' + cue.badgeClass;
      el.style.animationDelay = (idx * 0.45 + 0.15) + 's';
      el.innerHTML = `<span class="sp-icon">${cue.icon}</span><span class="sp-label">${cue.label}</span>`;
      el.title = 'Tap to replay magic';
      el.onclick = () => {
        WorldStage.triggerBurst(cue.effect);
        SoundFX.play(cue.effect === 'lightning' ? 'thunder' : cue.effect === 'tea' ? 'tea' : 'popup');
      };
      container.appendChild(el);
    });
  }

  return { analyze, spawnPopups };
})();

// ==================== LIVING BOOK WORLD CANVAS STAGE ====================
const WorldStage = (() => {
  let raf = null, canvas = null, ctx = null, particles = [], bursts = [];
  let theme = 'cozy', effects = [], lightningAlpha = 0, slashProgress = -1, t = 0;
  let drinkBuff = null, calm = false;

  const palettes = {
    cozy:           { top: '#241b3d', mid: '#442b52', bot: '#6e3f4e', accent: '#ffe194', pType: 'snow_ember' },
    horror:         { top: '#0c1022', mid: '#1a1e38', bot: '#29172f', accent: '#7ff3ff', pType: 'ghost_lantern' },
    palace:         { top: '#351733', mid: '#6e2845', bot: '#a84755', accent: '#ffd399', pType: 'petal_gold' },
    transmigration: { top: '#0c1330', mid: '#1b285c', bot: '#2e2258', accent: '#80f4ff', pType: 'cosmos' },
    romance:        { top: '#25193d', mid: '#562958', bot: '#85436a', accent: '#ffc4df', pType: 'rain_petal' },
    fantasy:        { top: '#102736', mid: '#1b4a52', bot: '#2d5c4d', accent: '#a8ffda', pType: 'firefly' },
    xianxia:        { top: '#11253c', mid: '#204c66', bot: '#396d78', accent: '#a3fff3', pType: 'qi_cloud' },
    wuxia:          { top: '#1c2329', mid: '#383d38', bot: '#5c3c32', accent: '#ffd685', pType: 'bamboo_ember' }
  };

  function makeParticle(w, h, pType, randomY = true) {
    const p = {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : (pType === 'qi_cloud' || pType === 'ghost_lantern' ? h + 15 : -12),
      r: 1.5 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 0.5,
      vy: 0.3 + Math.random() * 0.8,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.65,
      kind: 'dot'
    };
    if (pType === 'petal_gold' || (pType === 'rain_petal' && Math.random() < 0.45)) {
      p.kind = 'petal'; p.vx = -0.5 - Math.random() * 0.7; p.vy = 0.5 + Math.random() * 0.7; p.r = 4 + Math.random() * 3.5;
    } else if (pType === 'rain_petal') {
      p.kind = 'rain'; p.vx = -1.6; p.vy = 5.5 + Math.random() * 2.5; p.r = 10 + Math.random() * 8;
    } else if (pType === 'ghost_lantern') {
      p.kind = Math.random() < 0.25 ? 'lantern' : 'wisp';
      p.vy = -0.25 - Math.random() * 0.45; p.vx = (Math.random() - 0.5) * 0.35;
    } else if (pType === 'cosmos') {
      p.kind = 'star'; p.vx = 0; p.vy = 0; p.r = 1 + Math.random() * 2.2;
    } else if (pType === 'qi_cloud') {
      p.kind = Math.random() < 0.3 ? 'petal' : 'qi';
      p.vy = -0.35 - Math.random() * 0.65;
    } else if (pType === 'bamboo_ember') {
      p.kind = Math.random() < 0.55 ? 'leaf' : 'ember';
      if (p.kind === 'leaf') { p.vx = -1.2 - Math.random() * 0.8; p.vy = 0.6 + Math.random() * 0.6; p.r = 6 + Math.random() * 4; }
      else { p.vy = -0.5 - Math.random() * 0.6; p.vx = (Math.random() - 0.5) * 0.4; }
    } else if (pType === 'firefly') {
      p.kind = 'firefly'; p.vx = (Math.random() - 0.5) * 0.6; p.vy = (Math.random() - 0.5) * 0.4;
    } else {
      p.kind = Math.random() < 0.65 ? 'snow' : 'ember';
      if (p.kind === 'ember') p.vy = -0.4 - Math.random() * 0.5;
    }
    return p;
  }

  function triggerBurst(effect, bx, by) {
    if (!canvas) return;
    const w = canvas.width, h = canvas.height;
    const x = bx ?? (w * (0.2 + Math.random() * 0.6));
    const y = by ?? (h * (0.25 + Math.random() * 0.5));
    if (effect === 'lightning') {
      lightningAlpha = 0.85;
      SoundFX.play('thunder');
    }
    if (effect === 'slash') {
      slashProgress = 0;
    }
    const emojiMap = {
      spark: ['✨', '💠', '⭐'],
      lightning: ['⚡', '✨', '🌩️'],
      slash: ['⚔️', '✨', '🌟'],
      lantern: ['🏮', '👻', '✨'],
      snow: ['❄️', '❅', '✨'],
      steam: ['🍵', '☁️', '✨'],
      petals: ['🌸', '🌺', '💖'],
      rain: ['💧', '🌊', '✨'],
      meteor: ['🌠', '⭐', '🌙'],
      paws: ['🐾', '✨', '💛']
    };
    const glyphs = emojiMap[effect] || ['✨', '🌙', '🌸'];
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const spd = 1 + Math.random() * 2.2;
      bursts.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        life: 1,
        decay: 0.015 + Math.random() * 0.012,
        glyph: glyphs[i % glyphs.length],
        size: 14 + Math.random() * 10
      });
    }
  }

  function draw() {
    if (!canvas || !ctx) return;
    const w = canvas.width, h = canvas.height;
    const pal = palettes[theme] || palettes.cozy;
    t += 0.016;

    // Sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.top);
    grad.addColorStop(0.55, pal.mid);
    grad.addColorStop(1, pal.bot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle moon / astrolabe / mountains silhouette
    ctx.save();
    if (theme === 'transmigration') {
      ctx.strokeStyle = 'rgba(130, 240, 255, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.translate(w * 0.5, h * 0.52);
      ctx.rotate(t * 0.15);
      ctx.beginPath(); ctx.arc(0, 0, h * 0.42, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.arc(0, 0, h * 0.31, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Soft glowing moon
      const mx = w * 0.78, my = h * 0.28, mr = Math.min(w, h) * 0.16;
      const mg = ctx.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 2.2);
      mg.addColorStop(0, 'rgba(255, 244, 200, 0.42)');
      mg.addColorStop(1, 'rgba(255, 244, 200, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(mx, my, mr * 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 220, 0.85)';
      ctx.beginPath(); ctx.arc(mx, my, mr * 0.72, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Distant layered misty hills / clouds
    ctx.fillStyle = 'rgba(15, 10, 28, 0.28)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 24) {
      const y = h * 0.74 + Math.sin(x * 0.012 + t * 0.2) * 10 + Math.cos(x * 0.025) * 6;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();

    // Café drink cozy steam overlay
    if (drinkBuff && !calm) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 245, 220, 0.18)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const bx = w * 0.14 + i * 16;
        for (let y = h; y > h * 0.45; y -= 6) {
          const sx = bx + Math.sin(y * 0.06 + t * 2.2 + i) * 7;
          if (y === h) ctx.moveTo(sx, y); else ctx.lineTo(sx, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Update & render particles
    if (!calm) {
      for (const p of particles) {
        p.x += p.vx + (p.kind === 'snow' || p.kind === 'wisp' ? Math.sin(t * 1.5 + p.phase) * 0.35 : 0);
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 18) { p.y = -12; p.x = Math.random() * w; }
        if (p.y < -20) { p.y = h + 14; p.x = Math.random() * w; }
        if (p.x < -20) p.x = w + 14;
        if (p.x > w + 20) p.x = -14;

        ctx.save();
        if (p.kind === 'petal') {
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = `rgba(255, 195, 218, ${p.alpha})`;
          ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'leaf') {
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = `rgba(125, 215, 155, ${p.alpha * 0.85})`;
          ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.32, 0, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'rain') {
          ctx.strokeStyle = `rgba(190, 230, 255, ${p.alpha * 0.55})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 1.5, p.y + p.r); ctx.stroke();
        } else if (p.kind === 'lantern') {
          const glow = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, 14);
          glow.addColorStop(0, 'rgba(255, 190, 95, 0.9)');
          glow.addColorStop(1, 'rgba(255, 90, 60, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ff6b4a';
          ctx.fillRect(p.x - 4, p.y - 5, 8, 10);
        } else if (p.kind === 'star') {
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + p.phase));
          ctx.fillStyle = `rgba(255, 248, 210, ${tw})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'qi' || p.kind === 'firefly' || p.kind === 'wisp') {
          const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.4 + p.phase));
          const col = p.kind === 'wisp' ? '130, 240, 255' : p.kind === 'qi' ? '155, 255, 235' : '255, 240, 140';
          const g = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r * 3.2);
          g.addColorStop(0, `rgba(${col}, ${tw})`);
          g.addColorStop(1, `rgba(${col}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'ember') {
          ctx.fillStyle = `rgba(255, 200, 110, ${p.alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.75, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = `rgba(245, 252, 255, ${p.alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    // Sword-Qi luminous arc effect
    if (slashProgress >= 0 && slashProgress <= 1) {
      ctx.save();
      ctx.strokeStyle = `rgba(180, 255, 245, ${1 - slashProgress})`;
      ctx.lineWidth = 4 * (1 - slashProgress) + 1;
      ctx.shadowColor = '#8ef9ff';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      const sx = w * 0.15 + w * 0.7 * slashProgress;
      const sy = h * 0.8 - h * 0.6 * slashProgress;
      ctx.moveTo(sx - 65, sy + 35);
      ctx.quadraticCurveTo(sx, sy - 18, sx + 45, sy - 25);
      ctx.stroke();
      ctx.restore();
      slashProgress += 0.04;
      if (slashProgress > 1) slashProgress = -1;
    }

    // Lightning flash overlay
    if (lightningAlpha > 0.01) {
      ctx.fillStyle = `rgba(220, 240, 255, ${lightningAlpha * 0.45})`;
      ctx.fillRect(0, 0, w, h);
      lightningAlpha *= 0.86;
    }

    // Interactive burst emojis
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.vy += 0.03; b.life -= b.decay;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.font = `${Math.round(b.size)}px system-ui`;
      ctx.fillText(b.glyph, b.x, b.y);
      ctx.restore();
    }

    raf = requestAnimationFrame(draw);
  }

  function start(el, worldTheme, pageEffects = [], drink = null) {
    stop();
    if (!el) return;
    canvas = el;
    ctx = canvas.getContext('2d');
    theme = worldTheme || 'cozy';
    effects = pageEffects;
    drinkBuff = drink;
    calm = !!(typeof state !== 'undefined' && state.calm);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, Math.round(rect.width || 580));
    canvas.height = Math.max(150, Math.round(rect.height || 175));
    const pal = palettes[theme] || palettes.cozy;
    const count = calm ? 12 : 42;
    particles = Array.from({ length: count }, () => makeParticle(canvas.width, canvas.height, pal.pType, true));
    // Extra mood particles when page triggers rain or snow
    if (!calm && effects.includes('rain')) {
      for (let i = 0; i < 22; i++) particles.push(makeParticle(canvas.width, canvas.height, 'rain_petal', true));
    }
    if (!calm && effects.includes('snow')) {
      for (let i = 0; i < 18; i++) particles.push(makeParticle(canvas.width, canvas.height, 'snow_ember', true));
    }
    bursts = [];
    if (!calm && effects[0]) {
      setTimeout(() => triggerBurst(effects[0]), 220);
    }
    canvas.onclick = e => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) * (canvas.width / r.width);
      const y = (e.clientY - r.top) * (canvas.height / r.height);
      triggerBurst(effects[Math.floor(Math.random() * effects.length)] || 'spark', x, y);
      SoundFX.play('tap');
    };
    draw();
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null; canvas = null; ctx = null; bursts = [];
  }

  return { start, stop, triggerBurst };
})();

// ==================== AMBIENT ROOM PARTICLES ====================
const RoomAmbience = (() => {
  const configs = {
    atrium:  { color: '#ffe787', glow: 'gold', shape: 'dot', count: 34 },
    f0:      { color: '#fff3c4', glow: '#ffd670', shape: 'dot', count: 30 },
    f1:      { color: '#8af0ff', glow: '#40c9ff', shape: 'wisp', count: 32 },
    f2:      { color: '#ffc2d8', glow: '#ff96be', shape: 'petal', count: 34 },
    f3:      { color: '#9bf2ff', glow: '#66d9ff', shape: 'star', count: 36 },
    f4:      { color: '#ffd0e6', glow: '#ff9ec9', shape: 'petal', count: 36 },
    f5:      { color: '#b4ffca', glow: '#5eff9c', shape: 'wisp', count: 36 },
    f6:      { color: '#a8fff5', glow: '#4ef5e2', shape: 'qi', count: 38 },
    f7:      { color: '#9ee8a6', glow: '#ffd27a', shape: 'leaf', count: 34 },
    cafe:    { color: '#ffdfad', glow: '#ffb870', shape: 'petal', count: 24 },
    play:    { color: '#ffe580', glow: '#ff9de2', shape: 'star', count: 30 }
  };
  function set(key) {
    const dust = document.getElementById('dust');
    if (!dust) return;
    const cfg = configs[key] || configs.atrium;
    dust.innerHTML = Array.from({ length: cfg.count }, () => {
      const left = (Math.random() * 100).toFixed(2);
      const top = (Math.random() * 100).toFixed(2);
      const delay = -(Math.random() * 8).toFixed(2);
      const dur = (5.5 + Math.random() * 4.5).toFixed(2);
      return `<i class="p-${cfg.shape}" style="left:${left}%;top:${top}%;--pc:${cfg.color};--pg:${cfg.glow};animation-delay:${delay}s;animation-duration:${dur}s"></i>`;
    }).join('');
  }
  return { set };
})();

// ==================== PLAYROOM MINI-GAME: LANTERN CATCH ====================
const LanternCatch = (() => {
  let raf = null, timer = null, active = false;
  function stop() {
    active = false;
    if (raf) cancelAnimationFrame(raf);
    if (timer) clearInterval(timer);
    raf = null; timer = null;
  }
  function launch(canvasEl, hudEl, onFinish) {
    stop();
    const ctx = canvasEl.getContext('2d');
    const W = canvasEl.width = 520, H = canvasEl.height = 300;
    let playerX = W / 2, targetX = W / 2;
    let score = 0, timeLeft = 30, items = [], popups = [], spawnTick = 0, keysHeld = {};
    active = true;

    const catalog = [
      { icon: '🏮', pts: 10, spd: 2.3, bad: false },
      { icon: '🪷', pts: 20, spd: 2.8, bad: false },
      { icon: '⭐', pts: 30, spd: 3.4, bad: false },
      { icon: '👻', pts: -15, spd: 2.9, bad: true }
    ];

    function movePointer(clientX) {
      const r = canvasEl.getBoundingClientRect();
      targetX = Math.max(28, Math.min(W - 28, (clientX - r.left) * (W / r.width)));
    }
    canvasEl.onpointermove = e => { if (e.buttons || e.pointerType !== 'mouse') movePointer(e.clientX); };
    canvasEl.onpointerdown = e => movePointer(e.clientX);
    const onKeyDown = e => { if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(e.key)) keysHeld[e.key] = true; };
    const onKeyUp = e => { delete keysHeld[e.key]; };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    function cleanup() {
      stop();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }

    timer = setInterval(() => {
      if (!active) return;
      timeLeft--;
      if (hudEl) hudEl.textContent = `Score: ${score}  •  Time: ${timeLeft}s`;
      if (timeLeft <= 0) {
        cleanup();
        const stars = Math.max(2, Math.floor(score / 25));
        onFinish(score, stars);
      }
    }, 1000);

    function loop() {
      if (!active) return;
      if (keysHeld.ArrowLeft || keysHeld.a) targetX = Math.max(28, targetX - 7);
      if (keysHeld.ArrowRight || keysHeld.d) targetX = Math.min(W - 28, targetX + 7);
      playerX += (targetX - playerX) * 0.22;

      spawnTick++;
      if (spawnTick % 26 === 0) {
        const pick = catalog[Math.random() < 0.22 ? 3 : Math.random() < 0.18 ? 2 : Math.random() < 0.45 ? 1 : 0];
        items.push({ ...pick, x: 26 + Math.random() * (W - 52), y: -20, wobble: Math.random() * 6 });
      }

      // Ancient mountain twilight background
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0c152b'); g.addColorStop(0.65, '#1b3547'); g.addColorStop(1, '#2d1c26');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Crescent moon & misty Xianxia peaks + pagoda silhouette
      ctx.fillStyle = 'rgba(255,246,205,0.9)';
      ctx.beginPath(); ctx.arc(W - 62, 46, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f1c33';
      ctx.beginPath(); ctx.arc(W - 55, 42, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(18,38,48,0.65)';
      ctx.beginPath();
      ctx.moveTo(0, H - 34); ctx.lineTo(80, 155); ctx.lineTo(170, H - 34);
      ctx.lineTo(310, 140); ctx.lineTo(430, H - 34); ctx.lineTo(W, 170); ctx.lineTo(W, H - 34);
      ctx.closePath(); ctx.fill();
      // Timber terrace floor
      ctx.fillStyle = '#381b19'; ctx.fillRect(0, H - 34, W, 34);
      ctx.strokeStyle = '#d9a857'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, H - 34); ctx.lineTo(W, H - 34); ctx.stroke();

      // Robed ancient Chinese scholar catcher
      const coat = (typeof state !== 'undefined' && state.color) || '#1e6b6b';
      const hair = (typeof state !== 'undefined' && state.hairColor) || '#171622';
      ctx.save();
      ctx.translate(playerX, H - 52);
      // Flowing robe skirt & sleeves
      ctx.fillStyle = '#f4f8fa';
      ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-22, 22); ctx.lineTo(22, 22); ctx.lineTo(14, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = coat;
      ctx.beginPath(); ctx.moveTo(-15, -6); ctx.lineTo(-24, 16); ctx.lineTo(-6, 18); ctx.lineTo(0, 0); ctx.lineTo(6, 18); ctx.lineTo(24, 16); ctx.lineTo(15, -6); ctx.closePath(); ctx.fill();
      // Back hair & head + jade crown
      ctx.fillStyle = hair;
      ctx.beginPath(); ctx.arc(0, -18, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde4ce';
      ctx.beginPath(); ctx.arc(0, -16, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = hair;
      ctx.beginPath(); ctx.arc(0, -19, 10, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f5ce74';
      ctx.fillRect(-4, -31, 8, 5);
      // Golden catching sash arc
      ctx.strokeStyle = '#f2c872'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 4, 22, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
      ctx.restore();

      // Items
      ctx.font = '26px system-ui'; ctx.textAlign = 'center';
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.spd;
        it.x += Math.sin(it.y * 0.04 + it.wobble) * 0.7;
        ctx.fillText(it.icon, it.x, it.y);
        if (Math.abs(it.x - playerX) < 34 && it.y > H - 72 && it.y < H - 22) {
          score = Math.max(0, score + it.pts);
          popups.push({ x: it.x, y: it.y - 10, text: (it.pts > 0 ? '+' : '') + it.pts, bad: it.bad, life: 1 });
          SoundFX.play(it.bad ? 'bonk' : 'star');
          if (hudEl) hudEl.textContent = `Score: ${score}  •  Time: ${timeLeft}s`;
          items.splice(i, 1);
        } else if (it.y > H + 20) {
          items.splice(i, 1);
        }
      }

      // Score popups
      ctx.font = 'bold 16px system-ui';
      for (let i = popups.length - 1; i >= 0; i--) {
        const p = popups[i];
        p.y -= 1.2; p.life -= 0.03;
        if (p.life <= 0) { popups.splice(i, 1); continue; }
        ctx.fillStyle = p.bad ? `rgba(255,120,120,${p.life})` : `rgba(255,235,140,${p.life})`;
        ctx.fillText(p.text, p.x, p.y);
      }

      raf = requestAnimationFrame(loop);
    }
    if (hudEl) hudEl.textContent = `Score: 0  •  Time: 30s`;
    loop();
    return cleanup;
  }
  return { launch, stop };
})();
